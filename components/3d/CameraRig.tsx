"use client";

import { useCallback, useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import { fitView } from "@/lib/framing";
import { useWorldStore } from "@/lib/store";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { getView, HOME_VIEW, type ViewId } from "@/lib/views";

const { ACTION } = CameraControlsImpl;

/** Limits for the gentle orbit allowed in the home view. */
const HOME_LIMITS = {
  azimuth: MathUtils.degToRad(25),
  polar: MathUtils.degToRad(12),
  distance: 0.15, // fraction of the fitted distance
};

/** Mouse-parallax strength in the home view (world units of focal offset). */
const PARALLAX = { x: 0.12, y: 0.06 };

/** Before entering, the camera waits this many times farther out (then flies in). */
const INTRO_DISTANCE = 2.6;

function unlock(controls: CameraControlsImpl) {
  controls.minAzimuthAngle = -Infinity;
  controls.maxAzimuthAngle = Infinity;
  controls.minPolarAngle = 0;
  controls.maxPolarAngle = Math.PI;
  controls.minDistance = 0;
  controls.maxDistance = Infinity;
}

function lockAroundCurrent(controls: CameraControlsImpl) {
  const { azimuthAngle, polarAngle, distance } = controls;
  controls.minAzimuthAngle = azimuthAngle - HOME_LIMITS.azimuth;
  controls.maxAzimuthAngle = azimuthAngle + HOME_LIMITS.azimuth;
  controls.minPolarAngle = Math.max(0.05, polarAngle - HOME_LIMITS.polar);
  controls.maxPolarAngle = Math.min(Math.PI / 2 - 0.05, polarAngle + HOME_LIMITS.polar);
  controls.minDistance = distance * (1 - HOME_LIMITS.distance);
  controls.maxDistance = distance * (1 + HOME_LIMITS.distance);
}

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

export default function CameraRig() {
  const controlsRef = useRef<CameraControlsImpl>(null);
  const camera = useThree((state) => state.camera);
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  const currentView = useWorldStore((state) => state.currentView);
  const hasEntered = useWorldStore((state) => state.hasEntered);
  const isTransitioning = useWorldStore((state) => state.isTransitioning);
  const setTransitioning = useWorldStore((state) => state.setTransitioning);
  const reducedMotion = usePrefersReducedMotion();

  /** The responsive camera pose for a view at the current canvas size. */
  const computeFit = useCallback(
    (viewId: ViewId) => {
      const view = getView(viewId);
      const viewport = { width, height };
      return fitView({
        points: view.points,
        azimuth: view.azimuth,
        polar: view.polar,
        fov: camera instanceof PerspectiveCamera ? camera.fov : 45,
        viewport,
        insets: view.insets(viewport),
      });
    },
    [camera, width, height],
  );
  // Always read the latest fit, so only view changes (not resizes) re-trigger flights.
  const fitRef = useRef(computeFit);
  useEffect(() => {
    fitRef.current = computeFit;
  }, [computeFit]);

  /** Park the camera far out along the home direction (before entering). */
  const park = useCallback(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const { position, target } = fitRef.current(HOME_VIEW);
    const far = target
      .clone()
      .add(position.clone().sub(target).multiplyScalar(INTRO_DISTANCE))
      .add(new Vector3(0, 3, 0));
    unlock(controls);
    controls.enabled = false;
    controls.setLookAt(...far.toArray(), ...target.toArray(), false);
  }, []);

  /** Move to the view's fitted pose, then apply the orbit rules for that view. */
  const moveTo = useCallback(
    async (viewId: ViewId, animate: boolean, isCancelled: () => boolean) => {
      const controls = controlsRef.current;
      if (!controls) return;
      const { position, target } = fitRef.current(viewId);
      // camera-controls clamps programmatic moves too, so lift the limits first.
      unlock(controls);
      controls.enabled = false;
      controls.setFocalOffset(0, 0, 0, animate);
      setTransitioning(animate);
      await controls.setLookAt(...position.toArray(), ...target.toArray(), animate);
      if (isCancelled()) return;
      setTransitioning(false);
      if (viewId === HOME_VIEW) {
        lockAroundCurrent(controls);
        controls.enabled = true;
      }
    },
    [setTransitioning],
  );

  // Before entering: park the camera far out along the home direction.
  // On enter / view change: fly (or cut, with reduced motion) to the active view.
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    let cancelled = false;

    if (!hasEntered) {
      park();
      return;
    }

    moveTo(currentView, !reducedMotion, () => cancelled);
    return () => {
      cancelled = true;
    };
  }, [currentView, hasEntered, reducedMotion, moveTo, park]);

  // Re-fit instantly when the canvas size changes (debounced).
  const firstSize = useRef(true);
  useEffect(() => {
    if (firstSize.current) {
      firstSize.current = false;
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      const state = useWorldStore.getState();
      if (state.hasEntered) moveTo(state.currentView, false, () => cancelled);
      else park();
    }, 150);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [width, height, moveTo, park]);

  // Subtle mouse parallax while idle in the home view.
  useFrame(({ pointer }) => {
    const controls = controlsRef.current;
    if (
      !controls ||
      !hasEntered ||
      currentView !== HOME_VIEW ||
      isTransitioning ||
      reducedMotion
    ) {
      return;
    }
    controls.setFocalOffset(pointer.x * PARALLAX.x, pointer.y * PARALLAX.y, 0, true);
  });

  // Dev helper: press "C" to log the camera, for tuning lib/views.ts.
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "c" || event.metaKey || event.ctrlKey) return;
      if (isTyping(event.target)) return;
      const controls = controlsRef.current;
      if (!controls) return;
      const fmt = (v: Vector3) =>
        `[${v.toArray().map((n) => Number(n.toFixed(2))).join(", ")}]`;
      const deg = (rad: number) => Number(MathUtils.radToDeg(rad).toFixed(1));
      console.info(
        `[camera] view "${useWorldStore.getState().currentView}"\n` +
          `    azimuth: ${deg(controls.azimuthAngle)},\n` +
          `    polar: ${deg(controls.polarAngle)},\n` +
          `    // position: ${fmt(controls.getPosition(new Vector3()))}\n` +
          `    // target: ${fmt(controls.getTarget(new Vector3()))}\n` +
          `    // distance: ${controls.distance.toFixed(2)}`,
      );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      smoothTime={0.3}
      draggingSmoothTime={0.15}
      mouseButtons={{
        left: ACTION.ROTATE,
        middle: ACTION.NONE,
        right: ACTION.NONE,
        wheel: ACTION.DOLLY,
      }}
      touches={{
        one: ACTION.TOUCH_ROTATE,
        two: ACTION.TOUCH_DOLLY,
        three: ACTION.NONE,
      }}
    />
  );
}

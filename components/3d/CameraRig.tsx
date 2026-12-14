"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import { MathUtils, Vector3 } from "three";
import { useWorldStore } from "@/lib/store";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { getView, HOME_VIEW } from "@/lib/views";

const { ACTION } = CameraControlsImpl;

/** Limits for the gentle orbit allowed in the home view. */
const HOME_LIMITS = {
  azimuth: MathUtils.degToRad(25),
  polar: MathUtils.degToRad(12),
  distance: 1.2,
};

/** Mouse-parallax strength in the home view (world units of focal offset). */
const PARALLAX = { x: 0.12, y: 0.06 };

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
  controls.minDistance = Math.max(0.5, distance - HOME_LIMITS.distance);
  controls.maxDistance = distance + HOME_LIMITS.distance;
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
  const firstMove = useRef(true);
  const currentView = useWorldStore((state) => state.currentView);
  const isTransitioning = useWorldStore((state) => state.isTransitioning);
  const setTransitioning = useWorldStore((state) => state.setTransitioning);
  const reducedMotion = usePrefersReducedMotion();

  // Fly (or cut) to the active view whenever it changes.
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    let cancelled = false;

    const { position, target } = getView(currentView);
    const animate = !firstMove.current && !reducedMotion;
    firstMove.current = false;

    // camera-controls clamps programmatic moves too, so lift the limits first.
    unlock(controls);
    controls.enabled = false;
    controls.setFocalOffset(0, 0, 0, animate);
    setTransitioning(animate);

    controls
      .setLookAt(...position, ...target, animate)
      .then(() => {
        if (cancelled) return;
        setTransitioning(false);
        if (currentView === HOME_VIEW) {
          lockAroundCurrent(controls);
          controls.enabled = true;
        }
      });

    return () => {
      cancelled = true;
    };
  }, [currentView, reducedMotion, setTransitioning]);

  // Subtle mouse parallax while idle in the home view.
  useFrame(({ pointer }) => {
    const controls = controlsRef.current;
    if (!controls || currentView !== HOME_VIEW || isTransitioning || reducedMotion) {
      return;
    }
    controls.setFocalOffset(pointer.x * PARALLAX.x, pointer.y * PARALLAX.y, 0, true);
  });

  // Dev helper: press "C" to log the camera, ready to paste into lib/views.ts.
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "c" || event.metaKey || event.ctrlKey) return;
      if (isTyping(event.target)) return;
      const controls = controlsRef.current;
      if (!controls) return;
      const round = (v: Vector3) =>
        `[${v.toArray().map((n) => Number(n.toFixed(2))).join(", ")}]`;
      const position = controls.getPosition(new Vector3());
      const target = controls.getTarget(new Vector3());
      console.info(
        `[camera] view "${useWorldStore.getState().currentView}"\n` +
          `    position: ${round(position)},\n    target: ${round(target)},`,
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

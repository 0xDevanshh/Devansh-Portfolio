"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Html, useCursor } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { Color, Mesh, MeshStandardMaterial, type Group, type Object3D } from "three";
import { useWorldStore } from "@/lib/store";
import { getView, HOME_VIEW, type Vec3, type ViewId } from "@/lib/views";

const HOVER_TINT = new Color("#ffb36b");
const HOVER_INTENSITY = 0.35;
const BLACK = new Color(0x000000);

/** Visit meshes under `root`, skipping nested <Interactive> groups (they highlight themselves). */
function forEachOwnMesh(root: Object3D, visit: (mesh: Mesh) => void) {
  for (const child of root.children) {
    if (child.userData.interactive) continue;
    if (child instanceof Mesh) visit(child);
    forEachOwnMesh(child, visit);
  }
}

interface SavedEmissive {
  material: MeshStandardMaterial;
  color: Color;
  intensity: number;
}

/**
 * Makes a room object a navigation target: hover highlight, pointer cursor,
 * a floating label, and click-to-navigate. Active only in the home view.
 */
export default function Interactive({
  viewId,
  labelPosition,
  children,
}: {
  viewId: ViewId;
  /** Where the floating label sits, relative to this group. */
  labelPosition: Vec3;
  children: ReactNode;
}) {
  const group = useRef<Group>(null);
  const saved = useRef<SavedEmissive[]>([]);
  const isHome = useWorldStore((state) => state.currentView === HOME_VIEW);
  const hovered = useWorldStore((state) => state.hoveredObject === viewId);
  const setHovered = useWorldStore((state) => state.setHovered);
  const setView = useWorldStore((state) => state.setView);
  const active = isHome && hovered;

  useCursor(active);

  // Brighten every standard material in the group while hovered; restore after.
  useEffect(() => {
    if (!active || !group.current) return;
    const entries: SavedEmissive[] = [];
    forEachOwnMesh(group.current, (object) => {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        if (!(material instanceof MeshStandardMaterial)) continue;
        if (entries.some((entry) => entry.material === material)) continue;
        // Leave already-glowing parts (screens, LEDs) alone.
        if (material.emissiveIntensity > 0 && !material.emissive.equals(BLACK)) continue;
        entries.push({
          material,
          color: material.emissive.clone(),
          intensity: material.emissiveIntensity,
        });
        material.emissive.copy(HOVER_TINT);
        material.emissiveIntensity = HOVER_INTENSITY;
      }
    });
    saved.current = entries;
    return () => {
      for (const entry of saved.current) {
        entry.material.emissive.copy(entry.color);
        entry.material.emissiveIntensity = entry.intensity;
      }
      saved.current = [];
    };
  }, [active]);

  const onOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    if (isHome) setHovered(viewId);
  };
  const onOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    if (useWorldStore.getState().hoveredObject === viewId) setHovered(null);
  };
  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (isHome) setView(viewId);
  };

  return (
    <group
      ref={group}
      userData={{ interactive: viewId }}
      onPointerOver={onOver}
      onPointerOut={onOut}
      onClick={onClick}
    >
      {children}
      {active && (
        <Html position={labelPosition as [number, number, number]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none rounded-md bg-foreground px-3 py-1.5 text-xs font-medium whitespace-nowrap text-background shadow-md">
            {getView(viewId).label}
          </div>
        </Html>
      )}
    </group>
  );
}

import type { ReactNode } from "react";
import { RoundedBox } from "@react-three/drei";
import { PALETTE } from "./palette";

/** The phone's glass, in world units. */
export const PHONE_SCREEN_WIDTH = 0.074;
export const PHONE_SCREEN_HEIGHT = 0.155;

/**
 * Smartphone standing on a small dock, screen facing +z. Local origin: bottom of dock.
 * `screen` is drawn on the glass, centred (facing +z).
 */
export default function Phone({
  screen,
  ...props
}: {
  screen?: ReactNode;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group {...props}>
      {/* Dock */}
      <RoundedBox
        args={[0.11, 0.03, 0.09]}
        radius={0.01}
        smoothness={2}
        position={[0, 0.015, 0]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.woodLight} roughness={0.6} />
      </RoundedBox>
      {/* Phone, leaning back slightly */}
      <group position={[0, 0.03, -0.01]} rotation={[-0.22, 0, 0]}>
        <RoundedBox
          args={[0.085, 0.17, 0.012]}
          radius={0.006}
          smoothness={3}
          position={[0, 0.085, 0]}
          castShadow
        >
          <meshStandardMaterial color={PALETTE.black} roughness={0.3} metalness={0.4} />
        </RoundedBox>
        {/* Screen */}
        <group position={[0, 0.085, 0.0065]}>{screen}</group>
      </group>
    </group>
  );
}

import { PALETTE } from "./palette";

/**
 * Desk lamp with the room's only shadow-casting light.
 * Local origin: bottom of the base. The head points toward +x (over the desk).
 */
export default function DeskLamp(props: { position?: [number, number, number] }) {
  return (
    <group {...props}>
      {/* Base */}
      <mesh position={[0, 0.012, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.024, 20]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.4} roughness={0.4} />
      </mesh>
      {/* Lower arm */}
      <mesh position={[0.04, 0.2, 0]} rotation={[0, 0, -0.25]}>
        <cylinderGeometry args={[0.012, 0.012, 0.38, 8]} />
        <meshStandardMaterial color={PALETTE.amber} metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Upper arm */}
      <mesh position={[0.18, 0.43, 0]} rotation={[0, 0, -1.05]}>
        <cylinderGeometry args={[0.012, 0.012, 0.3, 8]} />
        <meshStandardMaterial color={PALETTE.amber} metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Shade, tilted down toward the desk */}
      {/* Cone apex points up-left, so the open end faces down toward the desk. */}
      <group position={[0.31, 0.5, 0]} rotation={[0, 0, 0.8]}>
        <mesh>
          <coneGeometry args={[0.09, 0.14, 20, 1, true]} />
          <meshStandardMaterial color={PALETTE.amber} side={2} metalness={0.3} roughness={0.5} />
        </mesh>
        {/* Glowing bulb */}
        <mesh position={[0, -0.03, 0]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#ffe1b0" toneMapped={false} />
        </mesh>
      </group>
      {/* The warm lamp light: the only shadow caster in the scene */}
      <pointLight
        position={[0.36, 0.42, 0.02]}
        color={PALETTE.amber}
        intensity={6}
        distance={7}
        decay={2}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.002}
        shadow-radius={4}
        shadow-camera-near={0.05}
        shadow-camera-far={7}
      />
    </group>
  );
}

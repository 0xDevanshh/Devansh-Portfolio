import { PALETTE } from "./palette";

/** Warm floor lamp with a fabric shade. Its light casts no shadows. Local origin: floor. */
export default function FloorLamp(props: { position?: [number, number, number] }) {
  return (
    <group {...props}>
      {/* Base */}
      <mesh position={[0, 0.015, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.16, 0.03, 24]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.4} roughness={0.5} />
      </mesh>
      {/* Pole */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.014, 0.014, 1.4, 8]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.4} roughness={0.5} />
      </mesh>
      {/* Fabric shade, lit from inside */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.15, 0.22, 0.3, 24, 1, true]} />
        <meshStandardMaterial
          color="#f3e2c2"
          emissive="#ffb36b"
          emissiveIntensity={0.75}
          side={2}
          roughness={0.9}
        />
      </mesh>
      {/* Bulb glow peeking out of the bottom */}
      <mesh position={[0, 1.42, 0]}>
        <sphereGeometry args={[0.05, 12, 10]} />
        <meshBasicMaterial color="#ffe1b0" toneMapped={false} />
      </mesh>
      <pointLight
        position={[0.12, 1.35, 0]}
        color="#ffb36b"
        intensity={4.2}
        distance={4.5}
        decay={2}
      />
    </group>
  );
}

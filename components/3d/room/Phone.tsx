import { RoundedBox } from "@react-three/drei";
import { PALETTE } from "./palette";

/** Smartphone standing on a small dock, screen facing +z. Local origin: bottom of dock. */
export default function Phone(props: {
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
        <mesh position={[0, 0.085, 0.0065]}>
          <planeGeometry args={[0.074, 0.155]} />
          <meshStandardMaterial
            color="#0a1626"
            emissive="#8fd3ff"
            emissiveIntensity={0.8}
            toneMapped={false}
          />
        </mesh>
        {/* Notification bubbles */}
        {[0.12, 0.095].map((y, i) => (
          <mesh key={y} position={[-0.006 + i * 0.008, y, 0.0068]}>
            <planeGeometry args={[0.05, 0.016]} />
            <meshBasicMaterial color="#e9f6ff" toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

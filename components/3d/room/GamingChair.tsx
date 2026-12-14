import { RoundedBox } from "@react-three/drei";
import { PALETTE } from "./palette";

const ACCENT = "#b33a3a";

/** Gaming chair facing -z (toward the desk). Local origin: floor, centre. */
export default function GamingChair(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group {...props}>
      {/* Star base */}
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation={[0, (i / 5) * Math.PI * 2, 0]}>
          <mesh position={[0, 0.06, 0.15]}>
            <boxGeometry args={[0.04, 0.03, 0.3]} />
            <meshStandardMaterial color={PALETTE.charcoal} />
          </mesh>
          <mesh position={[0, 0.03, 0.29]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color={PALETTE.black} />
          </mesh>
        </group>
      ))}
      {/* Gas lift */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 0.36, 12]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Seat */}
      <RoundedBox
        args={[0.52, 0.09, 0.5]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.47, 0]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.black} roughness={0.7} />
      </RoundedBox>
      {/* Backrest */}
      <group position={[0, 0.5, 0.24]} rotation={[0.12, 0, 0]}>
        <RoundedBox
          args={[0.5, 0.78, 0.09]}
          radius={0.04}
          smoothness={3}
          position={[0, 0.42, 0]}
          castShadow
        >
          <meshStandardMaterial color={PALETTE.black} roughness={0.7} />
        </RoundedBox>
        {/* Accent stripes */}
        {[-0.16, 0.16].map((x) => (
          <mesh key={x} position={[x, 0.42, -0.047]}>
            <planeGeometry args={[0.06, 0.66]} />
            <meshStandardMaterial color={ACCENT} roughness={0.7} side={2} />
          </mesh>
        ))}
        {/* Headrest pillow */}
        <RoundedBox
          args={[0.26, 0.12, 0.06]}
          radius={0.03}
          smoothness={3}
          position={[0, 0.72, -0.07]}
        >
          <meshStandardMaterial color={ACCENT} roughness={0.8} />
        </RoundedBox>
      </group>
      {/* Armrests */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.28, 0.6, 0.02]}>
          <mesh position={[0, -0.06, 0]}>
            <boxGeometry args={[0.03, 0.14, 0.03]} />
            <meshStandardMaterial color={PALETTE.charcoal} />
          </mesh>
          <RoundedBox args={[0.07, 0.03, 0.28]} radius={0.012} smoothness={2}>
            <meshStandardMaterial color={PALETTE.charcoal} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

import { RoundedBox } from "@react-three/drei";
import { PALETTE } from "./palette";

/** Near-black faux leather and the accent stripe colour. */
const LEATHER = "#121216";
const ACCENT = "#c0263a";

function Leather(props: { args: [number, number, number]; position?: [number, number, number]; rotation?: [number, number, number]; radius?: number }) {
  const { radius = 0.035, ...rest } = props;
  return (
    <RoundedBox {...rest} radius={radius} smoothness={3} castShadow>
      <meshStandardMaterial color={LEATHER} roughness={0.55} />
    </RoundedBox>
  );
}

/**
 * Racing-style gaming chair facing -z (toward the desk): high backrest with side
 * bolsters, headrest and lumbar pillows, an accent stripe, armrests and a 5-star base.
 * Local origin: floor, centre.
 */
export default function GamingChair(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group {...props}>
      {/* Star base with casters */}
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation={[0, (i / 5) * Math.PI * 2, 0]}>
          <mesh position={[0, 0.07, 0.16]} rotation={[0.12, 0, 0]}>
            <boxGeometry args={[0.05, 0.035, 0.32]} />
            <meshStandardMaterial color={PALETTE.black} metalness={0.4} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.03, 0.31]}>
            <sphereGeometry args={[0.03, 10, 8]} />
            <meshStandardMaterial color={PALETTE.black} />
          </mesh>
        </group>
      ))}
      {/* Gas lift */}
      <mesh position={[0, 0.27, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.034, 0.36, 12]} />
        <meshStandardMaterial color="#2c2d33" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Seat: cushion between two raised side bolsters */}
      <Leather args={[0.4, 0.09, 0.5]} position={[0, 0.49, 0]} />
      {[-1, 1].map((side) => (
        <Leather
          key={side}
          args={[0.09, 0.13, 0.52]}
          position={[side * 0.235, 0.51, 0]}
          rotation={[0, 0, side * -0.12]}
          radius={0.04}
        />
      ))}
      {/* Accent stripe down the seat */}
      <mesh position={[0, 0.536, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.07, 0.46]} />
        <meshStandardMaterial color={ACCENT} roughness={0.6} />
      </mesh>

      {/* Backrest: high, slightly reclined, with wing bolsters */}
      <group position={[0, 0.53, 0.24]} rotation={[0.16, 0, 0]}>
        <Leather args={[0.44, 0.92, 0.1]} position={[0, 0.48, 0]} />
        {[-1, 1].map((side) => (
          <Leather
            key={side}
            args={[0.09, 0.78, 0.14]}
            position={[side * 0.245, 0.42, -0.03]}
            rotation={[0, side * 0.35, 0]}
            radius={0.04}
          />
        ))}
        {/* Shoulder wings narrowing toward the headrest */}
        {[-1, 1].map((side) => (
          <Leather
            key={`wing-${side}`}
            args={[0.1, 0.14, 0.12]}
            position={[side * 0.2, 0.88, -0.02]}
            rotation={[0, side * 0.25, side * 0.35]}
            radius={0.04}
          />
        ))}
        {/* Accent stripes down the centre of the backrest, front and back */}
        <mesh position={[0, 0.46, -0.051]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.08, 0.84]} />
          <meshStandardMaterial color={ACCENT} roughness={0.6} />
        </mesh>
        {[-0.07, 0.07].map((x) => (
          <mesh key={x} position={[x, 0.48, 0.051]}>
            <planeGeometry args={[0.035, 0.86]} />
            <meshStandardMaterial color={ACCENT} roughness={0.6} />
          </mesh>
        ))}
        {/* Headrest pillow and lumbar pillow */}
        <Leather args={[0.24, 0.11, 0.07]} position={[0, 0.82, -0.08]} radius={0.03} />
        <Leather args={[0.28, 0.12, 0.08]} position={[0, 0.2, -0.08]} radius={0.035} />
      </group>

      {/* Armrests */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.31, 0.66, 0.02]}>
          <mesh position={[0, -0.08, 0]}>
            <boxGeometry args={[0.035, 0.16, 0.04]} />
            <meshStandardMaterial color={PALETTE.black} />
          </mesh>
          <RoundedBox args={[0.08, 0.035, 0.28]} radius={0.014} smoothness={2} castShadow>
            <meshStandardMaterial color="#1b1c22" roughness={0.7} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

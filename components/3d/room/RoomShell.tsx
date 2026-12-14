import { PALETTE } from "./palette";

const SIZE = 6;
const HEIGHT = 3;
const THICKNESS = 0.1;
const HALF = SIZE / 2;

/** Floor plus the back and left walls of the open corner room. */
export default function RoomShell() {
  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -THICKNESS / 2, 0]} receiveShadow>
        <boxGeometry args={[SIZE, THICKNESS, SIZE]} />
        <meshStandardMaterial color={PALETTE.floor} roughness={0.85} />
      </mesh>
      {/* Floor plank lines */}
      {Array.from({ length: 11 }, (_, i) => (
        <mesh
          key={i}
          position={[-HALF + 0.5 * (i + 1), 0.002, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.015, SIZE]} />
          <meshStandardMaterial color={PALETTE.woodDark} roughness={1} />
        </mesh>
      ))}

      {/* Back wall */}
      <mesh position={[0, HEIGHT / 2, -HALF - THICKNESS / 2]} receiveShadow>
        <boxGeometry args={[SIZE + THICKNESS * 2, HEIGHT, THICKNESS]} />
        <meshStandardMaterial color={PALETTE.wall} roughness={0.95} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-HALF - THICKNESS / 2, HEIGHT / 2, 0]} receiveShadow>
        <boxGeometry args={[THICKNESS, HEIGHT, SIZE]} />
        <meshStandardMaterial color={PALETTE.wall} roughness={0.95} />
      </mesh>

      {/* Baseboards */}
      <mesh position={[0, 0.06, -HALF + 0.015]}>
        <boxGeometry args={[SIZE, 0.12, 0.03]} />
        <meshStandardMaterial color={PALETTE.wallTrim} />
      </mesh>
      <mesh position={[-HALF + 0.015, 0.06, 0]}>
        <boxGeometry args={[0.03, 0.12, SIZE]} />
        <meshStandardMaterial color={PALETTE.wallTrim} />
      </mesh>
    </group>
  );
}

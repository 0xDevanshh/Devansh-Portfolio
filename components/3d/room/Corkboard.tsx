import { RoundedBox } from "@react-three/drei";
import { PALETTE } from "./palette";

const WIDTH = 1.3;
const HEIGHT = 0.9;

const NOTES: {
  position: [number, number];
  size: [number, number];
  rotation: number;
  color: string;
  pin: string;
}[] = [
  { position: [-0.4, 0.2], size: [0.26, 0.26], rotation: -0.08, color: "#f4d35e", pin: "#d1495b" },
  { position: [-0.05, 0.24], size: [0.3, 0.2], rotation: 0.05, color: "#efe3c8", pin: "#00798c" },
  { position: [0.38, 0.17], size: [0.24, 0.3], rotation: 0.1, color: "#9ad0c2", pin: "#edae49" },
  { position: [-0.35, -0.19], size: [0.3, 0.22], rotation: 0.06, color: "#f7a072", pin: "#30638e" },
  { position: [0.05, -0.17], size: [0.22, 0.24], rotation: -0.12, color: "#c3b1e1", pin: "#d1495b" },
  { position: [0.4, -0.22], size: [0.26, 0.18], rotation: -0.04, color: "#f4d35e", pin: "#00798c" },
];

/** Wall corkboard with pinned notes, facing +z in local space. Local origin: board centre. */
export default function Corkboard(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group {...props}>
      {/* Frame */}
      <RoundedBox args={[WIDTH + 0.08, HEIGHT + 0.08, 0.04]} radius={0.015} smoothness={2} castShadow>
        <meshStandardMaterial color={PALETTE.woodLight} roughness={0.7} />
      </RoundedBox>
      {/* Cork */}
      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[WIDTH, HEIGHT]} />
        <meshStandardMaterial color="#b98a5a" roughness={1} />
      </mesh>
      {/* Notes + pins */}
      {NOTES.map((note, i) => (
        <group
          key={i}
          position={[note.position[0], note.position[1], 0.024 + i * 0.0005]}
          rotation={[0, 0, note.rotation]}
        >
          <mesh>
            <planeGeometry args={note.size} />
            <meshStandardMaterial color={note.color} roughness={0.9} />
          </mesh>
          {/* Scribbled "lines" */}
          {[0.25, 0, -0.25].map((y) => (
            <mesh key={y} position={[0, y * note.size[1], 0.001]}>
              <planeGeometry args={[note.size[0] * 0.65, 0.008]} />
              <meshStandardMaterial color="#5b5145" roughness={1} />
            </mesh>
          ))}
          <mesh position={[0, note.size[1] / 2 - 0.03, 0.012]}>
            <sphereGeometry args={[0.014, 10, 8]} />
            <meshStandardMaterial color={note.pin} roughness={0.4} />
          </mesh>
        </group>
      ))}
      {/* A red string connecting two notes, detective-board style */}
      <mesh position={[0, 0.03, 0.04]} rotation={[0, 0, -0.55]}>
        <boxGeometry args={[0.78, 0.005, 0.002]} />
        <meshStandardMaterial color="#d1495b" />
      </mesh>
    </group>
  );
}

import { RoundedBox } from "@react-three/drei";
import { PALETTE } from "./palette";

const WIDTH = 1.8;
const DEPTH = 0.8;
export const DESK_HEIGHT = 0.75;
const TOP = 0.05;

/**
 * Gaming desk with a wide monitor, keyboard, mouse and headset.
 * Local origin: floor level, centre of the desk.
 */
export default function Desk(props: { position?: [number, number, number] }) {
  const legX = WIDTH / 2 - 0.08;
  const legZ = DEPTH / 2 - 0.08;

  return (
    <group {...props}>
      {/* Top */}
      <RoundedBox
        args={[WIDTH, TOP, DEPTH]}
        radius={0.02}
        smoothness={3}
        position={[0, DESK_HEIGHT - TOP / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={PALETTE.wood} roughness={0.7} />
      </RoundedBox>
      {/* Legs */}
      {[
        [-legX, -legZ],
        [legX, -legZ],
        [-legX, legZ],
        [legX, legZ],
      ].map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, (DESK_HEIGHT - TOP) / 2, z]} castShadow>
          <boxGeometry args={[0.06, DESK_HEIGHT - TOP, 0.06]} />
          <meshStandardMaterial color={PALETTE.charcoal} roughness={0.6} />
        </mesh>
      ))}
      {/* Desk mat */}
      <RoundedBox
        args={[1.15, 0.006, 0.36]}
        radius={0.003}
        smoothness={2}
        position={[0.05, DESK_HEIGHT + 0.003, 0.17]}
        receiveShadow
      >
        <meshStandardMaterial color="#1c2030" roughness={1} />
      </RoundedBox>

      <Monitor position={[0, DESK_HEIGHT, -0.18]} />
      <Keyboard position={[-0.05, DESK_HEIGHT + 0.012, 0.18]} />
      <Mouse position={[0.48, DESK_HEIGHT + 0.012, 0.2]} />
      <Headset position={[-0.68, DESK_HEIGHT, 0.12]} />
    </group>
  );
}

function Monitor(props: { position: [number, number, number] }) {
  return (
    <group {...props}>
      {/* Stand */}
      <mesh position={[0, 0.01, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.16, 0.02, 24]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.2, -0.03]} castShadow>
        <boxGeometry args={[0.05, 0.38, 0.03]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Bezel */}
      <RoundedBox
        args={[1.34, 0.56, 0.04]}
        radius={0.015}
        smoothness={3}
        position={[0, 0.45, 0]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.black} roughness={0.4} />
      </RoundedBox>
      {/* Screen (emissive) */}
      <mesh position={[0, 0.45, 0.021]}>
        <planeGeometry args={[1.28, 0.5]} />
        <meshStandardMaterial
          color="#05121a"
          emissive={PALETTE.cyan}
          emissiveIntensity={0.9}
          toneMapped={false}
        />
      </mesh>
      {/* A few faint "code lines" so the screen doesn't read as a flat slab */}
      {[0.12, 0.06, 0, -0.06, -0.12].map((y, i) => (
        <mesh key={y} position={[-0.3 + (i % 2) * 0.08, 0.45 + y, 0.022]}>
          <planeGeometry args={[0.5 - i * 0.05, 0.018]} />
          <meshBasicMaterial color="#c9f6ff" transparent opacity={0.55} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Keyboard(props: { position: [number, number, number] }) {
  return (
    <group {...props}>
      <RoundedBox args={[0.62, 0.025, 0.2]} radius={0.008} smoothness={2} castShadow>
        <meshStandardMaterial color={PALETTE.charcoal} roughness={0.6} />
      </RoundedBox>
      {/* Key area */}
      <mesh position={[0, 0.0135, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.58, 0.17]} />
        <meshStandardMaterial color="#2f3240" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Mouse(props: { position: [number, number, number] }) {
  return (
    <mesh {...props} scale={[0.035, 0.02, 0.055]} castShadow>
      <sphereGeometry args={[1, 16, 12]} />
      <meshStandardMaterial color={PALETTE.charcoal} roughness={0.5} />
    </mesh>
  );
}

function Headset(props: { position: [number, number, number] }) {
  return (
    <group {...props}>
      {/* Stand */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.06, 0.07, 0.02, 16]} />
        <meshStandardMaterial color={PALETTE.charcoal} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.28, 8]} />
        <meshStandardMaterial color={PALETTE.charcoal} />
      </mesh>
      {/* Headband */}
      <mesh position={[0, 0.29, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[0.085, 0.014, 8, 24, Math.PI]} />
        <meshStandardMaterial color={PALETTE.black} roughness={0.5} />
      </mesh>
      {/* Ear cups */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[0, 0.29, side * 0.085]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.045, 0.045, 0.035, 16]} />
          <meshStandardMaterial color="#b33a3a" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

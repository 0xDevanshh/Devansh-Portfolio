import { RoundedBox } from "@react-three/drei";

/** Warm layered rug. (No pale centre panel: it caught the moonlight as a hard blue block.) */
export default function Rug(props: { position?: [number, number, number] }) {
  return (
    <group {...props}>
      <RoundedBox args={[2.8, 0.02, 1.9]} radius={0.01} smoothness={2} receiveShadow>
        <meshStandardMaterial color="#7a3b35" roughness={1} />
      </RoundedBox>
      {/* Thin border stripe */}
      <RoundedBox
        args={[2.55, 0.021, 1.65]}
        radius={0.01}
        smoothness={2}
        position={[0, 0.001, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#c08a5a" roughness={1} />
      </RoundedBox>
      <RoundedBox
        args={[2.47, 0.022, 1.57]}
        radius={0.01}
        smoothness={2}
        position={[0, 0.002, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#8e4a3c" roughness={1} />
      </RoundedBox>
    </group>
  );
}

import { RoundedBox } from "@react-three/drei";
import { PALETTE } from "./palette";

export default function Rug(props: { position?: [number, number, number] }) {
  return (
    <group {...props}>
      <RoundedBox args={[2.8, 0.02, 1.9]} radius={0.01} smoothness={2} receiveShadow>
        <meshStandardMaterial color="#7a3b35" roughness={1} />
      </RoundedBox>
      <RoundedBox
        args={[2.4, 0.022, 1.5]}
        radius={0.01}
        smoothness={2}
        position={[0, 0.002, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#9c5a43" roughness={1} />
      </RoundedBox>
      <RoundedBox
        args={[1.6, 0.024, 0.8]}
        radius={0.01}
        smoothness={2}
        position={[0, 0.004, 0]}
        receiveShadow
      >
        <meshStandardMaterial color={PALETTE.cream} roughness={1} />
      </RoundedBox>
    </group>
  );
}

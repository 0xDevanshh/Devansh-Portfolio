"use client";

import { useMemo, useRef, type ReactNode } from "react";
import { Instance, Instances, RoundedBox } from "@react-three/drei";
import type { MeshStandardMaterial, PointLight } from "three";
import GlowPatch from "./GlowPatch";
import { useRgbCycle } from "./useRgbCycle";
import { PALETTE } from "./palette";

const WIDTH = 1.8;
const DEPTH = 0.8;
export const DESK_HEIGHT = 0.75;
const TOP = 0.05;

/** Emissive material that follows the RGB accent cycle. */
function RgbMaterial({ offset = 0, intensity = 1 }: { offset?: number; intensity?: number }) {
  const material = useRef<MeshStandardMaterial>(null);
  useRgbCycle((color) => material.current?.emissive.copy(color), offset);
  return (
    <meshStandardMaterial
      ref={material}
      color="#0b0b10"
      emissive="#8b5cf6"
      emissiveIntensity={intensity}
      toneMapped={false}
    />
  );
}

/** The monitor's 16:9 screen, in world units. */
export const SCREEN_WIDTH = 1.28;
export const SCREEN_HEIGHT = 0.72;

/**
 * Gaming desk with a 16:9 monitor, keyboard, mouse and headset.
 * `screen` is drawn on the monitor, centred on its glass (facing +z).
 * Local origin: floor level, centre of the desk.
 */
export default function Desk({
  screen,
  ...props
}: {
  position?: [number, number, number];
  screen?: ReactNode;
}) {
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
      {/* Desk mat with a subtle RGB edge */}
      <mesh position={[0.05, DESK_HEIGHT + 0.002, 0.17]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.17, 0.38]} />
        <RgbMaterial offset={0.25} intensity={0.9} />
      </mesh>
      <RoundedBox
        args={[1.15, 0.006, 0.36]}
        radius={0.003}
        smoothness={2}
        position={[0.05, DESK_HEIGHT + 0.004, 0.17]}
        receiveShadow
      >
        <meshStandardMaterial color="#14161f" roughness={1} />
      </RoundedBox>

      <BiasLight />

      <Monitor position={[0, DESK_HEIGHT, -0.18]} screen={screen} />
      <Keyboard position={[-0.05, DESK_HEIGHT + 0.012, 0.18]} />
      <Mouse position={[0.48, DESK_HEIGHT + 0.012, 0.2]} />
      {/* Kept left of the sight lines to the monitor's corner. */}
      <Headset position={[-0.82, DESK_HEIGHT, 0]} />
    </group>
  );
}

function Monitor({ screen, position }: { position: [number, number, number]; screen?: ReactNode }) {
  const centerY = 0.5;
  return (
    <group position={position}>
      {/* Stand */}
      <mesh position={[0, 0.01, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.16, 0.02, 24]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.22, -0.03]} castShadow>
        <boxGeometry args={[0.05, 0.42, 0.03]} />
        <meshStandardMaterial color={PALETTE.charcoal} metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Bezel */}
      <RoundedBox
        args={[SCREEN_WIDTH + 0.06, SCREEN_HEIGHT + 0.06, 0.04]}
        radius={0.015}
        smoothness={3}
        position={[0, centerY, 0]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.black} roughness={0.4} />
      </RoundedBox>
      <group position={[0, centerY, 0.021]}>{screen}</group>
    </group>
  );
}

/** Mechanical keyboard: case, instanced keycaps and a faint RGB backlight. */
function Keyboard(props: { position: [number, number, number] }) {
  const keys = useMemo(() => {
    const result: { position: [number, number, number]; width: number }[] = [];
    const rows = 5;
    const pitch = 0.036;
    for (let row = 0; row < rows; row++) {
      const z = -0.068 + row * pitch;
      if (row === rows - 1) {
        // Bottom row: modifiers and a long space bar
        result.push({ position: [-0.24, 0, z], width: 0.07 });
        result.push({ position: [-0.17, 0, z], width: 0.05 });
        result.push({ position: [0, 0, z], width: 0.26 });
        result.push({ position: [0.17, 0, z], width: 0.05 });
        result.push({ position: [0.24, 0, z], width: 0.07 });
        continue;
      }
      for (let column = 0; column < 15; column++) {
        result.push({ position: [-0.27 + column * pitch + (row % 2) * 0.008, 0, z], width: 0.031 });
      }
    }
    return result;
  }, []);

  return (
    <group {...props}>
      <RoundedBox args={[0.6, 0.022, 0.2]} radius={0.008} smoothness={2} castShadow>
        <meshStandardMaterial color="#17181f" roughness={0.5} metalness={0.3} />
      </RoundedBox>
      {/* Backlight glowing between the keys */}
      <mesh position={[0, 0.0115, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.57, 0.18]} />
        <RgbMaterial offset={0.5} intensity={0.45} />
      </mesh>
      <Instances limit={keys.length} castShadow>
        <boxGeometry />
        <meshStandardMaterial color="#2a2c36" roughness={0.6} />
        {keys.map((key, i) => (
          <Instance key={i} position={[key.position[0], 0.019, key.position[2]]} scale={[key.width, 0.013, 0.03]} />
        ))}
      </Instances>
    </group>
  );
}

/** RGB bias lighting behind the monitor: an LED strip, a soft glow on the wall and a dim light. */
function BiasLight() {
  const light = useRef<PointLight>(null);
  useRgbCycle((color) => light.current?.color.copy(color), 0.4);
  // The monitor stands at z = -0.18; the back wall is ~0.45 behind the desk centre.
  const y = DESK_HEIGHT + 0.5;
  return (
    <group>
      <mesh position={[0, y, -0.205]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[SCREEN_WIDTH - 0.06, SCREEN_HEIGHT - 0.06]} />
        <RgbMaterial offset={0.4} intensity={1.4} />
      </mesh>
      <GlowPatch rgb size={[2.4, 1.5]} opacity={0.32} position={[0, y, -0.44]} />
      <pointLight ref={light} position={[0, y, -0.32]} intensity={0.9} distance={1.8} decay={2} />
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

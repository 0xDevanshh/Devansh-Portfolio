"use client";

import { useMemo } from "react";
import { Instance, Instances, RoundedBox } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { useWorldStore } from "@/lib/store";
import BrassPlaque from "./BrassPlaque";
import PottedPlant from "./plants/PottedPlant";
import { PALETTE } from "./palette";
import { seededRandom } from "./useSway";

const WIDTH = 1.3;
const HEIGHT = 2.0;
const DEPTH = 0.36;
const SIDE = 0.04;
const BOARD = 0.035;
const DIVIDER = 0.03;
/** Boards from the bottom up: 3 shelves, each split in 2 columns = 6 compartments. */
const BOARD_Y = [0.06, 0.7, 1.34, 1.98];
const INNER_WIDTH = (WIDTH - SIDE * 2 - DIVIDER) / 2;
const BOOK_COLORS = ["#7a3b35", "#355c7d", "#c9a227", "#4f7a5a", "#8c5a8c", "#d9cbb0", "#2f3a4f", "#b5653f"];
const GLOW = "#ffb36b";

interface Compartment {
  /** Centre x of the compartment. */
  x: number;
  /** Top surface of the board it stands on. */
  floorY: number;
  /** Clear height up to the board above. */
  height: number;
}

/** Compartment i in reading order: top-left, top-right, middle-left, … */
function compartmentAt(index: number): Compartment {
  const row = Math.floor(index / 2); // 0 = top shelf
  const column = index % 2;
  const boardIndex = BOARD_Y.length - 2 - row;
  const floorY = BOARD_Y[boardIndex] + BOARD / 2;
  const height = BOARD_Y[boardIndex + 1] - BOARD / 2 - floorY;
  const x = (column === 0 ? -1 : 1) * (DIVIDER / 2 + INNER_WIDTH / 2);
  return { x, floorY, height };
}

interface Book {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
}

/** One book per skill, sized so they all fit the compartment. */
function layoutBooks(count: number, compartment: Compartment, seed: number): Book[] {
  const random = seededRandom(seed);
  const usable = INNER_WIDTH - 0.06;
  const gap = 0.004;
  const thickness = Math.min(0.065, usable / Math.max(count, 1) - gap);
  const rowWidth = count * (thickness + gap);
  let x = compartment.x - rowWidth / 2;
  const books: Book[] = [];
  for (let i = 0; i < count; i++) {
    const height = Math.min(compartment.height - 0.08, 0.3 + random() * 0.16);
    books.push({
      position: [x + thickness / 2, compartment.floorY + height / 2, 0.01],
      scale: [thickness, height, 0.22 + random() * 0.06],
      color: BOOK_COLORS[Math.floor(random() * BOOK_COLORS.length)],
    });
    x += thickness + gap;
  }
  return books;
}

/** A compartment's books + plaque; glows when its skill group is highlighted. */
function ShelfCompartment({
  name,
  count,
  index,
}: {
  name: string;
  count: number;
  index: number;
}) {
  const compartment = compartmentAt(index);
  const books = useMemo(() => layoutBooks(count, compartmentAt(index), 42 + index * 7), [count, index]);
  const highlighted = useWorldStore((state) => state.highlightedSkillGroup === name);

  // Hovering a compartment (skills view only) highlights its row in the panel.
  const onOver = (event: ThreeEvent<PointerEvent>) => {
    const { currentView, setHighlightedSkillGroup } = useWorldStore.getState();
    if (currentView !== "skills") return;
    event.stopPropagation();
    setHighlightedSkillGroup(name);
  };
  const onOut = () => {
    const { highlightedSkillGroup, setHighlightedSkillGroup } = useWorldStore.getState();
    if (highlightedSkillGroup === name) setHighlightedSkillGroup(null);
  };

  return (
    <group>
      <Instances limit={books.length} castShadow>
        <boxGeometry />
        <meshStandardMaterial
          roughness={0.8}
          emissive={GLOW}
          emissiveIntensity={highlighted ? 0.4 : 0}
        />
        {books.map((book, i) => (
          <Instance key={i} position={book.position} scale={book.scale} color={book.color} />
        ))}
      </Instances>
      {/* Brass plaque on the front edge of the board below */}
      <BrassPlaque
        label={name}
        width={INNER_WIDTH * 0.72}
        highlighted={highlighted}
        position={[compartment.x, compartment.floorY - BOARD / 2 + 0.008, DEPTH / 2 + 0.006]}
      />
      {/* Invisible hit area covering the whole compartment */}
      <mesh
        visible={false}
        position={[compartment.x, compartment.floorY + compartment.height / 2, 0.02]}
        onPointerOver={onOver}
        onPointerOut={onOut}
      >
        <boxGeometry args={[INNER_WIDTH, compartment.height, DEPTH - 0.04]} />
      </mesh>
    </group>
  );
}

/**
 * Bookshelf with 6 compartments (3 shelves × 2 columns), one per skill group, each
 * with a brass name plaque. Facing +z in local space. Local origin: floor, centre.
 */
export default function Bookshelf({
  groups,
  ...props
}: {
  groups: readonly { name: string; skills: readonly string[] }[];
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group {...props}>
      {/* Back panel */}
      <mesh position={[0, HEIGHT / 2, -DEPTH / 2 + 0.01]} receiveShadow>
        <boxGeometry args={[WIDTH, HEIGHT, 0.02]} />
        <meshStandardMaterial color={PALETTE.woodDark} roughness={0.8} />
      </mesh>
      {/* Sides */}
      {[-1, 1].map((side) => (
        <RoundedBox
          key={side}
          args={[SIDE, HEIGHT, DEPTH]}
          radius={0.012}
          smoothness={2}
          position={[side * (WIDTH / 2 - SIDE / 2), HEIGHT / 2, 0]}
          castShadow
        >
          <meshStandardMaterial color={PALETTE.wood} roughness={0.7} />
        </RoundedBox>
      ))}
      {/* Boards */}
      {BOARD_Y.map((y) => (
        <RoundedBox
          key={y}
          args={[WIDTH - SIDE * 2, BOARD, DEPTH - 0.02]}
          radius={0.01}
          smoothness={2}
          position={[0, y, 0.01]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={PALETTE.wood} roughness={0.7} />
        </RoundedBox>
      ))}
      {/* Centre divider */}
      <mesh position={[0, (BOARD_Y[0] + BOARD_Y[3]) / 2, 0.01]} castShadow>
        <boxGeometry args={[DIVIDER, BOARD_Y[3] - BOARD_Y[0], DEPTH - 0.02]} />
        <meshStandardMaterial color={PALETTE.wood} roughness={0.7} />
      </mesh>

      {/* Warm LED strips under each upper board, so the book colours read at night */}
      {BOARD_Y.slice(1).map((y) => (
        <mesh key={y} position={[0, y - 0.024, DEPTH / 2 - 0.04]}>
          <boxGeometry args={[WIDTH - SIDE * 2 - 0.06, 0.008, 0.012]} />
          <meshStandardMaterial color="#2a1a0c" emissive={GLOW} emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
      ))}
      {/* One small light for all strips (extra point lights cost on every material) */}
      <pointLight position={[0, 1.0, 0.45]} color="#ffc684" intensity={1.2} distance={2.2} decay={2} />

      {groups.slice(0, 6).map((group, index) => (
        <ShelfCompartment key={group.name} name={group.name} count={group.skills.length} index={index} />
      ))}

      {/* Plants on top */}
      <PottedPlant position={[-0.4, BOARD_Y[3] + BOARD / 2, 0.02]} />
      <PottedPlant position={[0.42, BOARD_Y[3] + BOARD / 2, 0.02]} variant="round" />
    </group>
  );
}

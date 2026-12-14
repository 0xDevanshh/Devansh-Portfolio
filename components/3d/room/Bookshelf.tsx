"use client";

import { useMemo } from "react";
import { Instance, Instances, RoundedBox } from "@react-three/drei";
import PottedPlant from "./plants/PottedPlant";
import { PALETTE } from "./palette";
import { seededRandom } from "./useSway";

const WIDTH = 1.3;
const HEIGHT = 2.0;
const DEPTH = 0.36;
const SIDE = 0.04;
const SHELF_Y = [0.06, 0.52, 0.98, 1.44, 1.94];
const BOOK_COLORS = ["#7a3b35", "#355c7d", "#c9a227", "#4f7a5a", "#8c5a8c", "#d9cbb0", "#2f3a4f", "#b5653f"];

interface Book {
  position: [number, number, number];
  scale: [number, number, number];
  rotation: [number, number, number];
  color: string;
}

/** Books for the lower three shelves, laid out deterministically. */
function useBooks(): Book[] {
  return useMemo(() => {
    const random = seededRandom(42);
    const books: Book[] = [];
    for (const shelfY of SHELF_Y.slice(0, 3)) {
      let x = -WIDTH / 2 + SIDE + 0.03;
      const end = WIDTH / 2 - SIDE - 0.05;
      while (x < end) {
        const thickness = 0.035 + random() * 0.035;
        const height = 0.24 + random() * 0.14;
        // Occasionally leave a gap or lean a book.
        if (random() < 0.08) {
          x += 0.08;
          continue;
        }
        const lean = random() < 0.1 ? 0.18 : 0;
        books.push({
          position: [x + thickness / 2, shelfY + 0.02 + height / 2, 0.01],
          scale: [thickness, height, 0.22 + random() * 0.06],
          rotation: [0, 0, lean],
          color: BOOK_COLORS[Math.floor(random() * BOOK_COLORS.length)],
        });
        x += thickness + 0.004 + lean * 0.1;
      }
    }
    return books;
  }, []);
}

/** Bookshelf facing +z in local space. Local origin: floor, centre. */
export default function Bookshelf(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const books = useBooks();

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
      {/* Shelves */}
      {SHELF_Y.map((y) => (
        <RoundedBox
          key={y}
          args={[WIDTH - SIDE * 2, 0.035, DEPTH - 0.02]}
          radius={0.01}
          smoothness={2}
          position={[0, y, 0.01]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={PALETTE.wood} roughness={0.7} />
        </RoundedBox>
      ))}

      {/* Warm LED strips under each upper shelf, so the book colors read at night */}
      {SHELF_Y.slice(1).map((y) => (
        <mesh key={y} position={[0, y - 0.024, DEPTH / 2 - 0.04]}>
          <boxGeometry args={[WIDTH - SIDE * 2 - 0.06, 0.008, 0.012]} />
          <meshStandardMaterial
            color="#2a1a0c"
            emissive="#ffb36b"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* One small light for all strips (extra point lights cost on every material) */}
      <pointLight position={[0, 1.0, 0.45]} color="#ffc684" intensity={1.2} distance={2.2} decay={2} />

      {/* All books in one draw call */}
      <Instances limit={books.length} castShadow>
        <boxGeometry />
        <meshStandardMaterial roughness={0.8} />
        {books.map((book, i) => (
          <Instance
            key={i}
            position={book.position}
            scale={book.scale}
            rotation={book.rotation}
            color={book.color}
          />
        ))}
      </Instances>

      {/* Small plants on the fourth shelf */}
      <PottedPlant position={[-0.32, SHELF_Y[3] + 0.018, 0.02]} />
      <PottedPlant position={[0.3, SHELF_Y[3] + 0.018, 0.02]} variant="round" />
      {/* A couple of stacked books beside the plants */}
      <mesh position={[0, SHELF_Y[3] + 0.05, 0.02]} castShadow>
        <boxGeometry args={[0.24, 0.05, 0.18]} />
        <meshStandardMaterial color="#355c7d" roughness={0.8} />
      </mesh>
      <mesh position={[0.01, SHELF_Y[3] + 0.095, 0.02]} rotation={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.2, 0.04, 0.15]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.8} />
      </mesh>
    </group>
  );
}

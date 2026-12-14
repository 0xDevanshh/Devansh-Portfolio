const W = 1.28;
const H = 0.5;
const Z = 0.0005;

/** Dim, muted syntax colours (a dark code-editor theme). */
const SYNTAX = ["#8b7fd6", "#4fb3c8", "#c9a25a", "#6fa86f", "#9aa4b8"];

// [indent, width, colour index] per code line.
const LINES: [number, number, number][] = [
  [0, 0.22, 0],
  [1, 0.34, 4],
  [1, 0.18, 1],
  [2, 0.4, 2],
  [2, 0.26, 3],
  [1, 0.12, 4],
  [0, 0.08, 0],
  [0, 0.3, 1],
  [1, 0.36, 2],
];

/**
 * A dark screen with a subtle code-editor preview (sidebar, tabs, code lines).
 * Low emissive so it reads as a lit display, not a blown-out block.
 * Local origin: screen centre, facing +z.
 */
export default function MonitorScreen(props: { position?: [number, number, number] }) {
  const left = -W / 2;
  const top = H / 2;

  return (
    <group {...props}>
      {/* Screen base */}
      <mesh>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial
          color="#0b1220"
          emissive="#38e1ff"
          emissiveIntensity={0.12}
          roughness={0.3}
        />
      </mesh>
      {/* Sidebar */}
      <mesh position={[left + 0.09, -0.02, Z]}>
        <planeGeometry args={[0.18, H - 0.04]} />
        <meshBasicMaterial color="#111a2c" />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[left + 0.08, top - 0.08 - i * 0.045, Z * 2]}>
          <planeGeometry args={[0.11 - (i % 3) * 0.02, 0.012]} />
          <meshBasicMaterial color="#3d4a63" />
        </mesh>
      ))}
      {/* Tab strip */}
      <mesh position={[0.09, top - 0.02, Z]}>
        <planeGeometry args={[W - 0.18, 0.04]} />
        <meshBasicMaterial color="#0f1828" />
      </mesh>
      {[0, 1].map((i) => (
        <mesh key={i} position={[left + 0.25 + i * 0.16, top - 0.02, Z * 2]}>
          <planeGeometry args={[0.14, 0.03]} />
          <meshBasicMaterial color={i === 0 ? "#1b2840" : "#131d30"} />
        </mesh>
      ))}
      {/* Code lines */}
      {LINES.map(([indent, width, color], i) => (
        <mesh
          key={i}
          position={[left + 0.24 + indent * 0.04 + width / 2, top - 0.085 - i * 0.04, Z * 2]}
        >
          <planeGeometry args={[width, 0.014]} />
          <meshBasicMaterial color={SYNTAX[color]} transparent opacity={0.45} />
        </mesh>
      ))}
      {/* Cursor */}
      <mesh position={[left + 0.24 + 0.36 + 0.06, top - 0.085 - 8 * 0.04, Z * 2]}>
        <planeGeometry args={[0.006, 0.022]} />
        <meshBasicMaterial color="#c9f6ff" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

import { MathUtils, Vector3 } from "three";

export type Vec3 = readonly [number, number, number];

export interface Viewport {
  width: number;
  height: number;
}

/** Screen space (in px) that must stay free of the framed content. */
export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface FitInput {
  /** World-space points that must all be visible (e.g. box corners). */
  points: readonly Vec3[];
  /** Horizontal viewing angle in degrees (camera-controls azimuth: 0 = looking toward -z). */
  azimuth: number;
  /** Vertical viewing angle in degrees from straight up (90 = level). */
  polar: number;
  /** Vertical field of view in degrees. */
  fov: number;
  viewport: Viewport;
  insets: Insets;
}

export interface FitResult {
  position: Vector3;
  target: Vector3;
  /** Camera distance from the target. */
  distance: number;
}

const UP = new Vector3(0, 1, 0);

/**
 * Frames `points` from a fixed direction so they all land inside the free part of the
 * screen (viewport minus insets), as large as possible, and centred in that area.
 *
 * Like camera-controls' fitToBox, but padding is in screen pixels and only the given
 * points count (so an open-sided room doesn't get framed with its empty air).
 */
export function fitView({ points, azimuth, polar, fov, viewport, insets }: FitInput): FitResult {
  const theta = MathUtils.degToRad(azimuth);
  const phi = MathUtils.degToRad(polar);
  // Unit vector from target toward camera (same convention as three's Spherical).
  const toCamera = new Vector3(
    Math.sin(phi) * Math.sin(theta),
    Math.cos(phi),
    Math.sin(phi) * Math.cos(theta),
  );
  const forward = toCamera.clone().negate();
  const right = new Vector3().crossVectors(forward, UP).normalize();
  const up = new Vector3().crossVectors(right, forward).normalize();

  const center = new Vector3();
  for (const p of points) center.add(new Vector3(...p));
  center.divideScalar(points.length);

  // Each point in the camera basis, relative to the centre.
  const local = points.map((p) => {
    const rel = new Vector3(...p).sub(center);
    return { x: rel.dot(right), y: rel.dot(up), z: rel.dot(toCamera) };
  });

  const width = Math.max(1, viewport.width);
  const height = Math.max(1, viewport.height);
  const tanV = Math.tan(MathUtils.degToRad(fov) / 2);
  const tanH = tanV * (width / height);
  // Free region in normalised device coordinates.
  const ndc = {
    left: -1 + (2 * insets.left) / width,
    right: 1 - (2 * insets.right) / width,
    bottom: -1 + (2 * insets.bottom) / height,
    top: 1 - (2 * insets.top) / height,
  };
  // Guard against insets that leave no room at all.
  if (ndc.right - ndc.left < 0.1) Object.assign(ndc, { left: -0.05, right: 0.05 });
  if (ndc.top - ndc.bottom < 0.1) Object.assign(ndc, { bottom: -0.05, top: 0.05 });

  /** For a distance, the feasible range of lateral shift on one axis, or null. */
  const shiftRange = (distance: number, axis: "x" | "y") => {
    const tan = axis === "x" ? tanH : tanV;
    const lo = axis === "x" ? ndc.left : ndc.bottom;
    const hi = axis === "x" ? ndc.right : ndc.top;
    let min = -Infinity;
    let max = Infinity;
    for (const point of local) {
      const k = (distance - point.z) * tan;
      min = Math.max(min, point[axis] - hi * k);
      max = Math.min(max, point[axis] - lo * k);
    }
    return min <= max ? (min + max) / 2 : null;
  };

  const nearest = Math.max(...local.map((point) => point.z)) + 0.05;
  let low = nearest;
  let high = Math.max(nearest * 2, 200);
  for (let i = 0; i < 48; i++) {
    const mid = (low + high) / 2;
    if (shiftRange(mid, "x") !== null && shiftRange(mid, "y") !== null) high = mid;
    else low = mid;
  }
  const distance = high;
  const shiftX = shiftRange(distance, "x") ?? 0;
  const shiftY = shiftRange(distance, "y") ?? 0;

  const target = center
    .clone()
    .addScaledVector(right, shiftX)
    .addScaledVector(up, shiftY);
  const position = target.clone().addScaledVector(toCamera, distance);
  return { position, target, distance };
}

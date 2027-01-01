// Numbers on a plate are source pixels. The viewing direction and light never
// rotate. Only the location of an already painted building on the lot changes.
// Marks: nearest corner, western corner, eastern corner. The fourth corner is
// the parallel closure unless an individual footprint is supplied.
export function part(id, plate, cut, scale, [fx, fy, lx, ly, rx, ry], options = {}) {
  const center = [(lx + rx) / 2, (ly + ry) / 2];
  return {
    id,
    plate,
    cut,
    scale,
    center,
    corners: [
      [fx, fy],
      [lx, ly],
      [lx + rx - fx, ly + ry - fy],
      [rx, ry],
    ],
    ...options,
  };
}
export function plate(name, hash, areas = [], exposure = -0.097) {
  return {
    name,
    hash,
    light: {
      exposure,
      side: 0.67,
      occlusion: 0.68,
      areas: areas.map((a) => [a[0] === "d" ? "occlusion" : "side", a[1], a.slice(2), 0.004]),
    },
  };
}
// Vertical diamond, western corner at the back, eastern corner at the back.
// A reversed anchor never mirrors a painting nor the positions on a built lot.
export function at(id, from, to, diamond, left, right, options = {}) {
  return { id, from, to, loc: [left, diamond, right], ...options };
}

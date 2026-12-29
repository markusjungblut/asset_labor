export const oak = 0xa86538,
  pine = 0xc38a52,
  tar = 0x613720,
  stone = 0xb9a893,
  roof = 0xbe7331;
export function shop(m) {
  const { box, beam, face, rand } = m;
  const plank = (x, y, z, w, d) => {
    const count = Math.ceil(d / 4);
    for (let i = 0; i < count; i++)
      box(
        x,
        y - d / 2 + ((i + 0.5) * d) / count,
        z - 1.6,
        w,
        d / count - 0.06,
        1.6,
        0x96673f,
      );
  };
  function post(x, y, z, base = 4, width = 3) {
    box(x, y, 0, width + 3, width + 2, base, stone, "rock");
    box(x, y, base, width + 4, width + 3, 1.2, 0xd4c0a3, "rock");
    box(x, y, base + 1, width, width, z - base - 1, oak);
    for (const a of [base + 2, z - 3])
      box(x, y, a, width + 1, width + 1, 1.2, tar);
  }
  function tiles(bottom, top, width) {
    const len = Math.hypot(...bottom(0).map((a, i) => a - top(0)[i]));
    const n = Math.ceil(len / 5);
    for (let j = 0; j < n; j++) {
      const at = (u, t) => bottom(u).map((a, i) => a * (1 - t) + top(u)[i] * t);
      const t = j / n,
        b = (j + 1) / n;
      const span = Math.hypot(...at(0, t).map((v, i) => v - at(1, t)[i]));
      const cols = Math.max(2, Math.round(span / width));
      let a = 0;
      for (let k = 1; a < 1; k++) {
        const e = Math.min(1, (k - (j % 2) * 0.5) / cols);
        const p = at(a, t),
          q = at(e, t),
          r = at(e, b),
          s = at(a, b);
        const lift = 0.56 + rand() * 0.32;
        p[2] += lift;
        q[2] += lift;
        face([p, q, r, s], roof, "tile");
        face([at(a, t), at(e, t), q, p], 0x84401b);
        a = e;
      }
    }
  }
  function gable(x, y, z, w, d, h, side = false) {
    const p = (u, v, t) =>
      side ? [x - v, y + u, z + t] : [x + u, y + v, z + t];
    for (const sign of [-1, 1]) {
      const edge = (u) => p((sign * w) / 2, sign * d * (u - 0.5), 0);
      const peak = (u) => p(0, sign * d * (u - 0.5), h);
      tiles(edge, peak, 6);
      beam(edge(0), edge(1), 2.2, 2.4, tar);
      for (const k of [0, 1]) beam(edge(k), peak(k), 2, 2.5, oak);
    }
    beam(p(0, -d / 2 - 1, h + 0.7), p(0, d / 2 + 1, h + 0.7), 3, 2, pine);
  }
  function octagon(z, r, top, h) {
    const vertex = (i, r, z) => [
      Math.cos(((i - 0.5) * Math.PI) / 4) * r,
      Math.sin(((i - 0.5) * Math.PI) / 4) * r * 0.69,
      z,
    ];
    for (let i = 0; i < 8; i++) {
      const edge = (R, Z) => (u) =>
        vertex(i, R, Z).map((v, k) => (1 - u) * v + u * vertex(i + 1, R, Z)[k]);
      tiles(edge(r, z), edge(top, z + h), 5);
      beam(vertex(i, r, z), vertex(i, top, z + h), 1.6, 2, pine);
      beam(vertex(i, r, z), vertex(i + 1, r, z), 2, 2.5, tar);
    }
  }
  function arch(x, y, r, z) {
    const point = (i, r) => [
      x + Math.cos((i * Math.PI) / 13) * r,
      y,
      z + Math.sin((i * Math.PI) / 13) * r * 0.8,
    ];
    for (let i = 0; i < 13; i++) {
      const a = point(i, r),
        b = point(i + 1, r),
        c = point(i + 1, r + 5),
        d = point(i, r + 5);
      const back = (p) => [p[0], p[1] - 5, p[2]];
      face([a, b, c, d], stone, "rock");
      face([a, back(a), back(b), b], 0x685545, "rock");
      face([c, back(c), back(d), d], 0xdfc79e, "rock");
    }
  }
  return { plank, post, tiles, gable, octagon, arch };
}

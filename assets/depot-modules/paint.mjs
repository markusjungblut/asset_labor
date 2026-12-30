// Orthographic model baker. Coordinates are projected ground WE; z rises vertically.
// Rasterize faces with a depth buffer, directional wood grain and edge light.
const S = 3;
const mul = (a, k) => a.map((v) => v * k),
  sub = (a, b) => a.map((v, i) => v - b[i]),
  add = (a, b) => a.map((v, i) => v + b[i]);
const cross = ([x, y, z], [u, v, w]) => [
  y * w - z * v,
  z * u - x * w,
  x * v - y * u,
];
const norm = (a) => mul(a, 1 / (Math.hypot(...a) || 1));
const rgb = (c) => [c >> 16, (c >> 8) & 255, c & 255];
export function model() {
  let faces = [],
    seed = 43;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function face(p, c, material = "wood") {
    const n = norm(cross(sub(p[1], p[0]), sub(p[2], p[0])));
    const light = n[0] * 0.39 - n[1] * 0.19 + n[2] * 0.74;
    const k = (0.85 + light * 0.43) * (1 + rand() * 0.16 - 0.08);
    faces.push({ p, c: mul(rgb(c), k), material });
  }
  function beam(a, b, w, h, c, mat) {
    const u = norm(sub(b, a)),
      v = Math.abs(u[2]) > 0.999 ? [1, 0, 0] : norm(cross([0, 0, 1], u)),
      t = cross(u, v);
    const ends = [a, b].map((pt) =>
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([j, k]) => add(pt, add(mul(v, (j * w) / 2), mul(t, (k * h) / 2)))),
    );
    const [l, r] = ends;
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      face([l[i], l[j], r[j], r[i]], c, mat);
    }
    face(l.slice().reverse(), c, mat);
    face(r, c, mat);
  }
  function box(x, y, z, w, d, h, c, m) {
    beam([x - w / 2, y, z + h / 2], [x + w / 2, y, z + h / 2], d, h, c, m);
  }
  function bake(sharp) {
    const pts = faces.flatMap((f) => f.p);
    const boxOf = (project) => {
      const pp = pts.map(project);
      let lo = [Infinity, Infinity],
        hi = [-Infinity, -Infinity];
      for (const p of pp)
        for (let i = 0; i < 2; i++) {
          lo[i] = Math.min(lo[i], Math.floor(p[i]) - 2);
          hi[i] = Math.max(hi[i], Math.ceil(p[i]) + 2);
        }
      return {
        left: lo[0],
        top: lo[1],
        width: hi[0] - lo[0],
        height: hi[1] - lo[1],
      };
    };
    const sun = ([x, y, z]) => [x - 0.64 * z, y + 0.32 * z, z],
      eye = ([x, y, z]) => [x, y - z, y + z];
    function raster(project, shadow) {
      const rect = boxOf(project),
        w = rect.width * S,
        h = rect.height * S;
      const rgba = Buffer.alloc(w * h * 4),
        depth = new Float32Array(w * h).fill(-1e4),
        snow = Buffer.alloc(w * h * 4);
      for (const f of faces) {
        const points = f.p.map((p) => {
          const [x, y, z] = project(p);
          return [(x - rect.left) * S, (y - rect.top) * S, z];
        });
        for (let j = 2; j < points.length; j++) {
          const [a, b, c] = [points[0], points[j - 1], points[j]],
            [bx, by, bz] = sub(b, a),
            [cx, cy, cz] = sub(c, a);
          const det = bx * cy - cx * by;
          if (Math.abs(det) < 0.01) continue;
          const minX = Math.floor(Math.min(a[0], b[0], c[0])),
            maxX = Math.ceil(Math.max(a[0], b[0], c[0])),
            maxY = Math.ceil(Math.max(a[1], b[1], c[1]));
          for (let y = Math.floor(Math.min(a[1], b[1], c[1])); y <= maxY; y++)
            for (let x = minX; x <= maxX; x++) {
              const dx = x - a[0],
                dy = y - a[1],
                u = (dx * cy - dy * cx) / det,
                v = (dy * bx - dx * by) / det;
              if (Math.min(u, v, 1 - u - v) < -1e-6) continue;
              const i = y * w + x,
                z = a[2] + u * bz + v * cz;
              if (depth[i] > z) continue;
              depth[i] = z;
              if (!shadow) {
                rgba.fill(255, i * 4, i * 4 + 4);
                continue;
              }
              const worldY = (rect.top + y / S + z) / 2,
                high = z - worldY;
              const [sx, sy] = sun([rect.left + x / S, worldY, high]);
              const si =
                Math.round((sy - shadow.rect.top) * S) * shadow.w +
                Math.round((sx - shadow.rect.left) * S);
              const shaded = shadow.depth[si] > high + 1;
              let edge = Infinity;
              for (let p = 0; p < points.length; p++) {
                const from = points[p],
                  to = points[(p + 1) % points.length],
                  tx = to[0] - from[0],
                  ty = to[1] - from[1];
                edge = Math.min(
                  edge,
                  Math.abs((x - from[0]) * ty - (y - from[1]) * tx) /
                    (Math.hypot(tx, ty) || 1),
                );
              }
              const grain =
                f.material === "wood"
                  ? Math.sin(
                      (Math.abs(bx) > Math.abs(by)
                        ? dy - (dx * by) / bx
                        : dx - (dy * bx) / by) *
                        2 +
                        0.37 * Math.sin(x * 0.17 + y * 0.09),
                    ) * 0.068
                  : 0;
              const k =
                (0.91 + rand() * 0.18 + grain) *
                (edge < 0.87 ? 0.59 : edge < 1.6 ? 1.12 : 1) *
                (shaded ? 0.67 : 1) *
                (high < 1.2 ? 0.75 : 1);
              for (let t = 0; t < 3; t++) {
                rgba[i * 4 + t] = Math.min(255, Math.round(f.c[t] * k));
                snow[i * 4 + t] = [210, 226, 240][t] * Math.min(1, k);
              }
              rgba[i * 4 + 3] = 255;
              snow[i * 4 + 3] = f.material === "tile" && edge > 0.55 ? 237 : 0;
            }
        }
      }
      const image = (buf) =>
        sharp(buf, { raw: { width: w, height: h, channels: 4 } }).resize(
          rect.width * 2,
          rect.height * 2,
        );
      return { w, rect, depth, main: image(rgba), snow: image(snow) };
    }
    const cast = raster(sun),
      pic = raster(eye, cast);
    return { pic, cast };
  }
  return { beam, box, face, bake, rand };
}

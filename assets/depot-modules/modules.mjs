import { model } from "./paint.mjs";
import { shop, oak, pine, tar, stone } from "./joinery.mjs";
// All paths are relative to the centre of the octagon. Levels are image levels.
export function architecture(t, dense = false, tight = false) {
  const pieces = [],
    pads = [],
    sockets = [];
  let m, box, beam, face, post, plank, arch, gable, octagon;
  const late = t >= 4;
  function part(id, x, y, depth, draw, options = {}) {
    m = model();
    ({ box, beam, face } = m);
    ({ post, plank, arch, gable, octagon } = shop(m));
    draw();
    pieces.push({ id, x, y, depth, ...options, m });
  }
  const D = dense ? 12 : 0;
  const reach = 89 + t * 12 + D - (tight ? 9 : 0);
  const W = 86 + t * 12 + D - (tight ? (t === 5 ? 32 : 6) : 0);
  const R = 35 + t * 6;
  const H = 41 + t * 4;
  const grain = 58 + t * 14;
  const height = 36 + t * 4;
  const span = 62 + 20 * t;
  const bays = t === 3 ? 2 : Math.max(1, t - 2);
  const w = span / bays;
  const shed = 60 + t * 10;
  const rack = Math.max(1, t - 2);

  const ramp = 22;
  function support(x, y, h) {
    post(x, y, h, late ? 6 : 2, t === 5 ? 4 : 3);
  }
  function brace(x, y, z, sign) {
    beam([x, y, z - 8], [x + sign * 8, y, z], 2.4, 2.4, oak);
  }
  function boards(length, y, z) {
    for (let i = 0, n = Math.ceil(length / 4); i < n; i++)
      box(((i + 0.5 - n / 2) * length) / n, y, 0, length / n, 2, z, 0x855435);
  }
  function pad(name, x, y, width, depth, z) {
    pads.push({ name, x, y, width, depth, z });
  }
  const n = -reach - 17,
    s = reach + 26;
  pad("north", 0, n, grain, 52, 6);
  pad("south", 0, s, span, 43, 3);
  pad("west", -W, 0, shed, 47, 3);
  pad("east", W, 0, shed, 58, 2);
  pad("hall", 0, 0, R * 1.86, R * 1.28, 3);
  // Food store with a central unobstructed loading ramp.
  part("north", 0, n, 10, () => {
    boards(grain, -22, height);
    for (const sign of [-1, 1]) {
      const x = sign * (grain / 2 - 2);
      box(x, 0, 3, 3, 47, height - 4, tar);
      for (const y of [-20, 0, 20]) support(x, y, height);
    }
    plank(0, 0, 6, grain, 52);
    box(0, 23, 2, grain, 4, 3, tar);
    for (let i = 0; i < 8; i++)
      box(0, 27 + i * 3, 5 - i * 0.7, ramp, 3, 1.3, pine);
  });
  part("north-front", 0, n, 19, () => {
    for (const x of [1, -1, grain / 2 - 2, -grain / 2 + 2]) {
      const a = Math.abs(x) === 1 ? x * 14 : x;
      support(a, 23, height);
      brace(a, 23, height, -Math.sign(x));
      if (Math.abs(x) === 1) brace(a, 23, height, Math.sign(x));
    }
    box(0, 23, height - 2, grain, 4, 4, oak);
    const peak = height + grain * 0.25;
    face(
      [
        [-grain / 2, 22, height],
        [0, 22, peak],
        [grain / 2, 22, height],
      ],
      0xf8dca8,
      "plaster",
    );
    for (const k of [-2, -1, 0, 1, 2]) {
      const x = (grain * k) / 6;
      box(x, 23, height, 3, 3, (peak - height) * (1 - Math.abs(k) / 3), oak);
      if (k)
        beam(
          [x, 23, height],
          [
            x - (Math.sign(x) * grain) / 6,
            23,
            peak - (Math.abs(k) * grain) / 12,
          ],
          2,
          2,
          oak,
        );
    }
    gable(0, 0, height, grain + 10, 52, grain * 0.25 + 4);
    if (t === 5) {
      box(0, -6, peak - 7, 52, 4, 11, oak);
      gable(0, -15, peak + 5, 62, 42, 18);
      box(0, -1, peak - 5, 15, 2, 15, tar);
      for (let i = -1; i <= 1; i++) box(i * 4, -0.1, peak - 4, 3, 2, 12, pine);
    }
    if (t >= 3) {
      box(0, 25, height + 1, 14, 2, 10, tar);
      for (let i = -1; i <= 1; i++) box(i * 4, 26, height + 2, 3, 2, 8, pine);
    }
  });
  // Timber: independently occluding posts, shelf lips and diagonal brackets.
  const rh = 18 + rack * 19;
  part("west", -W, 0, 30, () => {
    for (let i = 0; i < rack; i++) plank(0, 0, 3 + i * 19, shed, 43);
    for (const x of [-1, 0, 1]) support(x * (shed / 2 - 2), -19, rh);
    if (t >= 2) boards(shed, -20, rh);
  });
  part("west-front", -W, 0, 39, () => {
    for (let i = 0; i < rack; i++) box(0, 21, 1 + i * 19, shed, 3, 2.5, tar);
    for (const x of [-1, 1, ...(t >= 3 ? [0] : [])]) {
      const at = x * (shed / 2 - 2);
      support(at, 20, rh);
      if (x <= 0) brace(at, 20, rh, 1);
      if (x >= 0) brace(at, 20, rh, -1);
    }
    box(0, 20, rh - 1, shed, 3, 3, oak);
    if (t > 1) gable(0, 0, rh + 2, 45, shed + 7, t === 2 ? 6 : 14, true);
    if (late) {
      support(-shed / 2 - 14, 13, 22);
      gable(-shed / 2 - 6, 0, 23, 39, 20, 7, true);
    }
  });
  // Stone yard and a covered gallery along the rear.
  part("east", W, 0, 30, () => {
    plank(0, 0, 2, shed, 55);
    for (let i = 0; i <= Math.min(3, t); i++) {
      const x = (i / Math.min(3, t) - 0.5) * (shed - 4);
      box(x, 3, 2, 3, 46, 3, oak);
      if (t >= 2) {
        post(x, -22, 27, late ? 12 : 3, 4);
        box(x, -10, 2, 4, 4, 8, stone);
      }
    }
    if (t >= 3) {
      gable(0, -18, 27, 24, shed + 7, 10, true);
      box(0, -10, 22, shed, 3, 4, oak);
    }
    if (late) {
      for (let i = 0; i < 6; i++)
        box(shed / 2 + 6, 10 - i * 5, i * 0.72, 12, 5, 1.2, pine);
    }
  });
  part("east-front", W, 0, 39, () => {
    for (let i = 0; i <= Math.min(t, 3); i++)
      box((i / Math.min(t, 3) - 0.5) * (shed - 4), 26, 0, 4, 4, 7, oak);
    box(0, 26, 2, shed, 3, 2, pine);
  });
  // Iron magazine.
  part("south", 0, s, 60, () => {
    boards(span, -17, 31);
    plank(0, 0, 3, span, 40);
    for (let i = 0; i <= bays; i++)
      box(-span / 2 + 2 + (i * (span - 4)) / bays, 0, 0, 5, 36, 32, tar);
  });
  part("south-front", 0, s, 69, () => {
    const height = 36;
    for (let i = 0; i <= bays; i++) {
      const x = -span / 2 + 3 + (i * (span - 6)) / bays;
      if (t < 3) support(x, 17, height);
      else
        for (let j = 0; j < 6; j++)
          box(
            x,
            18,
            j * 5,
            9 + (j === 0 || j === 3 ? 2 : 0),
            6,
            5,
            stone,
            "rock",
          );
    }
    if (t >= 3)
      for (let i = 0; i < bays; i++) {
        const center = (i + 0.5 - bays / 2) * w;
        const rad = w / 2 - 5;
        arch(center, 21, rad, 12);
        for (let j = 0; j < 12; j++) {
          const dx = ((j - 5.5) * w) / 12;
          const bottom =
            12 + Math.sqrt(Math.max(0, (rad + 3) ** 2 - dx ** 2)) * 0.8;
          if (bottom < 33)
            box(center + dx, 18, bottom, w / 12, 4, 33 - bottom, stone, "rock");
        }
      }
    else support(0, 17, height);
    box(0, 17, 29, span, 5, 7, t < 3 ? oak : stone);
    gable(0, 0, height, 40, span + 9, 13, true);
  });
  // The four passage roofs overlap only beneath the pavilion eaves.
  for (const sign of [-1, 1])
    for (const axis of ["x", "y"]) {
      const ew = axis === "x",
        end = ew ? W - shed / 2 + 4 : sign < 0 ? -n - 21 : s - 14,
        start = R * (ew ? 0.72 : 0.51) - 4,
        len = end - start;
      const width = t === 5 ? 31 : 24,
        covered = ew ? t >= 3 : late;
      const id = ew ? (sign === 1 ? "e" : "w") : sign === 1 ? "s" : "n",
        point = (v) => (ew ? [v * sign, 0] : [0, v * sign]);
      const [x, y] = point((start + end) / 2);
      sockets.push({
        id,
        from: point(start),
        to: point(end),
        width,
        foot: 0,
        eave: covered ? 23 : 0,
      });
      pad(id, x, y, ew ? len : width, ew ? width : len, t >= 2 ? 2 : 0);
      if (t === 1) {
        part(
          "track-" + id,
          x,
          y,
          4,
          () => {
            for (let k = 0; k < 200; k++) {
              const dx = (m.rand() - 0.5) * len,
                dy = (m.rand() - 0.5) * width;
              box(
                ew ? dx : dy,
                ew ? dy : dx,
                0,
                1.4 + m.rand() * 2,
                0.8 + m.rand(),
                0.4,
                k % 2 ? 0xa57b48 : 0xd9b477,
                "earth",
              );
            }
          },
          { track: true },
        );
        continue;
      }
      part("passage-" + id, x, y, ew ? 32 : sign < 0 ? 22 : 47, () => {
        plank(0, 0, 2, ew ? len : width, ew ? width : len);
        if (!covered) return;
        for (const j of [1, -1]) {
          const intervals = Math.ceil((len - 6) / 37);
          for (let i = 0; i <= intervals; i++) {
            const at = (i / intervals - 0.5) * (len - 6);
            support(ew ? at : j * width * 0.42, ew ? j * width * 0.42 : at, 24);
            if (ew) {
              if (i) brace(at, j * width * 0.42, 23, -1);
              if (i < intervals) brace(at, j * width * 0.42, 23, 1);
            }
          }
          box(
            ew ? 0 : j * width * 0.42,
            ew ? j * width * 0.42 : 0,
            21,
            ew ? len : 3,
            ew ? 3 : len,
            3,
            oak,
          );
        }
        gable(0, 0, 24, width + 4, len + 4, 10, ew);
      });
    }
  part("hall", 0, 0, 50, () => {
    const pt = (i, z) => [
      Math.cos(((i - 0.5) * Math.PI) / 4) * (R - 6),
      Math.sin(((i - 0.5) * Math.PI) / 4) * (R - 6) * 0.69,
      z,
    ];
    for (let i = 0; i < 8; i++) {
      const [x, y] = pt(i, 0);
      support(x, y, H);
      beam(pt(i, H), pt(i + 1, H), 4, 3, oak);
      for (let j of [-1, 1])
        beam(
          pt(i, H - 8),
          pt(i, H).map((a, k) => a * 0.72 + pt(i + j, H)[k] * 0.28),
          2,
          2,
          pine,
        );
    }
    for (const i of [-1, 1]) box(i * 7, 0, 0, 2, 6, 9, oak);
    plank(0, 0, 10, 21, 9);
    octagon(H, R, late ? 17 : 3, 20);
    if (late) {
      for (let i = 0; i < 8; i++)
        box(
          Math.cos(i * 0.785) * 14,
          Math.sin(i * 0.785) * 9,
          H + 19,
          2,
          2,
          10,
          oak,
        );
      octagon(H + 29, 20, 3, t === 5 ? 13 : 8);
    }
    const top = H + (late ? (t === 5 ? 42 : 37) : 20);
    box(0, 0, top, 2.4, 2.4, 25, tar);
    box(0, 0, top + 24, 3, 3, 3, 0xf6c84c);
  });
  const high = H + (late ? (t === 5 ? 42 : 37) : 20);
  part(
    "flag",
    0,
    -high - 22,
    53,
    () => {
      for (let i = 0; i < 20 + t * 3; i++) {
        let z = Math.sin(i / 3) * 1.3;
        box(-i - 0.5, 0, z - 11 - t, 1.1, 1, 11 + t, 0x68bcf9, "cloth");
      }
    },
    { cloth: true },
  );
  // Gates on opposing diagonals. Low railings deliberately follow the inset hull.
  const extent = tight ? 0.964 : late ? 1 : 0.88 + t * 0.035;
  const fence = [
    [0, -286],
    [110, -229],
    [115, -116],
    [234, -50],
    [234, 51],
    [115, 116],
    [110, 229],
    [0, 286],
    [-110, 229],
    [-115, 116],
    [-234, 51],
    [-234, -51],
    [-115, -116],
    [-110, -229],
  ].map(([x, y]) => [x * extent, y * extent]);
  const openings = [];
  for (const front of [false, true])
    part(
      front ? "forecourt" : "rear-fence",
      0,
      0,
      front ? 90 : 1,
      () => {
        for (let i = 0; i < 14; i++) {
          const a = fence[i],
            b = fence[(i + 1) % 14];
          if (a[1] + b[1] > 0 !== front) continue;
          const len = Math.hypot(a[0] - b[0], a[1] - b[1]),
            segments = Math.ceil(len / (t >= 4 ? 19 : 31));
          const at = (u, z) => [
            a[0] + u * (b[0] - a[0]),
            a[1] + u * (b[1] - a[1]),
            z,
          ];
          const gate = i === 2 || i === 9;
          if (gate) openings.push([at(0.27, 0), at(0.73, 0)]);
          for (let j = 0; j < segments; j++) {
            let l = j / segments,
              r = (j + 1) / segments;
            if (gate) {
              if (l < 0.27) r = Math.min(0.27, r);
              else if (r > 0.73) l = Math.max(0.73, l);
              else continue;
            }
            if (t < 4) {
              for (const h of [3, 8])
                beam(at(l, h), at(r, h), 1.6 + t * 0.36, 1 + t * 0.44, oak);
            } else {
              for (let k = 0; k < 2; k++)
                beam(at(l, 2 + k * 4), at(r, 2 + k * 4), 5, 3.8, stone, "rock");
              beam(at(l, 9), at(r, 9), 6, 1.8, 0xd4c29d, "rock");
            }
            if (j === 0 || t < 5 || gate) {
              const [x, y] = at(l, 0);
              if (t >= 3) {
                box(x, y, 0, 6, 6, t === 3 ? 5 : 12, stone);
                box(x, y, t === 3 ? 5 : 12, 7, 7, 1.7, 0xdbc69e);
              }
              if (t <= 3) box(x, y, 0, 3, 3, 12, oak);
            }
            if (gate && r === 0.27) {
              const [x, y] = at(r, 0);
              box(x, y, 0, 5, 5, 13, t >= 3 ? stone : oak);
            }
          }
        }
      },
      { fence: true },
    );
  const cargo = [];
  const slot = (wing, i, x, y, z, draw) => {
    const id = wing + "-" + i;
    const base = { north: 10, west: 30, east: 30, south: 60 }[wing];
    part(id, x, y, base + i, draw, { cargo: wing, rank: i });
    cargo.push({
      id,
      wing,
      i,
      x,
      y,
      z,
      behind: wing + "-front",
      receiver: wing,
      requires: i > 1 ? wing + "-" + (i - 1) : null,
    });
  };
  function sack(x, y, z) {
    const ring = (k, r, h) => [
      x + r * Math.cos((k * Math.PI) / 6),
      y + r * 0.78 * Math.sin((k * Math.PI) / 6),
      z + h,
    ];
    for (let k = 0; k < 12; k++)
      for (const [r, h, s, j] of [
        [3, 0, 5, 4],
        [5, 4, 4, 8],
        [4, 8, 1, 11],
        [1, 11, 2, 13],
      ])
        face(
          [ring(k, r, h), ring(k + 1, r, h), ring(k + 1, s, j), ring(k, s, j)],
          h === 8 ? 0xbc9454 : 0xdeb67d,
          "burlap",
        );
  }
  for (let i = 1; i <= 5; i++) {
    const side = i % 2 ? -1 : 1;
    const nx = side * (grain * 0.25 + 4),
      ny = n + 20 - 10 * Math.floor((i - 1) / 2);
    slot("north", i, nx, ny, 6, () => {
      sack(-5, 0, 6);
      sack(5, 0, 6);
      if (t >= 3 && i <= 2) sack(0, -3, 14);
    });
    const layer = Math.min(rack - 1, Math.floor((i - 1) / 2)),
      wy =
        rack === 1
          ? 15 - 12 * Math.floor((i - 1) / 2)
          : rack === 2 && i === 5
            ? -3
            : 13;
    const wz = 3 + layer * 19;
    slot("west", i, -W + side * shed * 0.25, wy, wz, () => {
      for (let k = 0; k < 3; k++)
        for (const j of [-1, 1])
          box(
            k % 2,
            3 * j,
            wz + k * 3.1,
            shed * 0.37,
            5.6,
            3,
            k === 1 ? pine : 0xe1a661,
          );
    });
    const columns = Math.min(3, t),
      col = (i - 1) % columns,
      row = Math.floor((i - 1) / columns);
    slot(
      "east",
      i,
      W + ((col - (columns - 1) / 2) * (shed - 4)) / columns,
      20 - row * (t === 1 ? 9 : 14),
      2,
      () => {
        for (const a of [-1, 1]) box(a * 6, 0, 2, 11.8, 8, 8, 0xdcd3c0, "rock");
        box(0, 0, 10, 15, 7, 4, stone, "rock");
      },
    );
    const b = (i - 1) % bays;
    const shift = bays === 1 ? side * 15 : (b + 0.5 - bays / 2) * w;
    const rowS =
      bays === 1 ? Math.floor((i - 1) / 2) : Math.floor((i - 1) / bays);
    slot("south", i, shift, s + 13 - rowS * 10, 3, () => {
      for (let k = 0; k < 3; k++)
        for (let j = 0; j < 3 - k; j++)
          box(
            (j - 1 + k * 0.5) * 7,
            0,
            3 + k * 3.6,
            6.8,
            10,
            3.4,
            0x7d91a3,
            "steel",
          );
    });
  }
  return {
    pieces,
    pads,
    sockets,
    cargo,
    openings,
    fence,
    R,
    W,
    n,
    s,
    grain,
    span,
    shed,
    rack,
    bays,
  };
}

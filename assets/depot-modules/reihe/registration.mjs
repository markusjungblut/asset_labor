// Speicherhof I–V. IV uses the unchanged 5j master, not a rescaled copy.
// Construction coordinates are in source pixels unless marked as world units.
import * as court from "../steinhof/registration.mjs";
import { earlyStage } from "./ausbau.mjs";
const home = new URL(".", import.meta.url);
const werkhof = {
  id: "werkhof",
  folder: home,
  hash: "6e3db7588feaae18efe2d4eab8df1acee550954d7e37c3cd8c11cbbc2fdb7710",
  light: {
    exposure: -0.106,
    side: 0.67,
    occlusion: 0.68,
    areas: [
      ["side", 0.77, [34, 352, 327, 462, 325, 644, 36, 535], 0.004],
      ["side", 0.64, [955, 287, 1078, 154, 1365, 252, 1227, 391, 1227, 735, 980, 641, 978, 321], 0.004],
      ["occlusion", 0.72, [42, 364, 319, 472, 758, 353, 751, 388, 319, 501, 44, 392], 0.005],
      ["occlusion", 0.81, [975, 291, 1231, 375, 1501, 316, 1492, 347, 1225, 411, 979, 321], 0.006],
      ["occlusion", 0.66, [982, 401, 1226, 476, 1494, 408, 1493, 443, 1224, 507, 981, 434], 0.006],
      ["occlusion", 0.74, [228, 795, 356, 832, 744, 743, 737, 771, 362, 861, 217, 808], 0.005],
    ],
  },
};
function fitting(id, cut, depth, [u, v, x, y, s], feet, props = {}) {
  return { id, sheet: werkhof, cut, depth, frame: [x - u * s, y - v * s, s], feet, ...props };
}
const crosswing = fitting(
  "crosswing",
  [0, 0, 782, 0, 782, 668, 0, 668],
  140,
  [324, 644, -42, 115, 0.242],
  [
    [39, 537],
    [324, 644],
    [748, 538],
    [465, 431],
  ],
  { foundation: true },
);
const wheelhouse = fitting(
  "wheelhouse",
  [784, 0, 1536, 0, 1536, 1024, 784, 1024],
  9,
  [1227, 733, 185, -10, 0.2],
  [
    [978, 641],
    [1227, 733],
    [1497, 670],
    [1497, 598],
    [1275, 525],
    [978, 578],
  ],
  {
    boom: { cut: [786, 272, 965, 260, 985, 302, 983, 484, 969, 482, 966, 605, 787, 610], base: 610, range: [784, 986] },
    foundation: true,
  },
);
const stoneBench = fitting(
  "workbench",
  [0, 671, 781, 671, 781, 1024, 0, 1024],
  38,
  [366, 949, 191, 74, 0.101],
  [
    [227, 904],
    [366, 949],
    [755, 854],
    [617, 803],
  ],
  { foundation: true },
);
const fifth = {
  ...court,
  pieces: [...court.pieces.filter((p) => p.id !== "crane"), crosswing, wheelhouse, stoneBench],
  deliveries: court.deliveries.map(([name, rank, depth, load]) => [
    name,
    rank,
    depth,
    { rock: ["rock", 76, 44, 35], stone: ["stone", 108, 60, 41], slabs: ["slabs", 151, 62, 42] }[load[0]] ?? load,
  ]),
};
export function stage(t) {
  if (t === 5) return fifth;
  if (t === 4) return court;
  if ([1, 2, 3].includes(t)) return earlyStage(t);
  throw new Error("Unbekannte Bildstufe " + t);
}

// The world-start mosaic and the building site of phase I are different
// states. Local drawings only. No inference of actual ownership or visibility.
import { part, plate, at } from "./register.mjs";
import { parts as beacon } from "./lighthouse.mjs";
import { shrub } from "./natur.mjs";

const offsets = {
  library: [0, 0],
  colossus: [768, 0],
  gardens: [0, 320],
  oracle: [768, 320],
  hall: [0, 640],
  forge: [768, 640],
};
const shape = ([x, y], points) => points.map((a, i) => a + (i % 2 ? y : x));
const stones = plate(
  "grundsteine",
  "71cc867215b69bd0543d5b74de4d4ee4cb6fd0e26abfd3981cdc2a748124a7ab",
  Object.values(offsets).flatMap((off) => [
    ["s", 0.91, ...shape(off, [65, 151, 108, 116, 112, 197, 261, 274, 238, 319, 66, 262])],
    ["d", 0.93, ...shape(off, [110, 189, 259, 248, 512, 248, 652, 195, 653, 216, 513, 270, 258, 270, 110, 211])],
    ["d", 0.81, ...shape(off, [89, 212, 246, 279, 525, 279, 678, 217, 677, 241, 524, 294, 243, 294, 89, 235])],
  ]),
  -0.112,
);
export function mosaic(id) {
  const origin = offsets[id];
  const shift = (points) => shape(origin, points);
  return part("mosaik", stones, shift([25, 25, 744, 345]), 0.35, shift([232, 319, 70, 257, 697, 255]), {
    density: 2,
    corners: [
      [232, 319],
      [70, 257],
      [70, 166],
      [244, 96],
      [518, 96],
      [697, 164],
      [697, 257],
      [532, 319],
    ].map(shift),
    center: shift([384, 207]),
    snow: [
      [-1, ...shift([109, 121, 285, 58, 306, 65, 136, 135, 133, 190, 258, 243, 292, 253, 257, 256, 108, 204])],
      [0, ...shift([608, 116, 652, 119, 650, 196, 517, 251, 459, 251, 522, 224, 617, 185])],
    ],
  });
}
const courses = plate(
  "fundamente",
  "426c50327b87b1f5d59695bcc4726951da657a486cc8bba039a657c8cfaf10bb",
  [
    ["s", 1, 74, 212, 331, 309, 332, 444, 78, 352],
    ["d", 0.79, 121, 286, 354, 380, 652, 389, 895, 328, 921, 348, 657, 418, 349, 408, 119, 316],
    ["s", 0.88, 66, 812, 445, 945, 447, 979, 68, 841],
    ["d", 0.84, 148, 785, 446, 903, 858, 777, 879, 791, 447, 927, 145, 804],
    ["s", 0.94, 108, 1243, 155, 1158, 359, 1274, 353, 1462, 108, 1371],
    ["d", 1, 153, 1199, 358, 1284, 643, 1299, 849, 1221, 853, 1255, 656, 1346, 354, 1331, 157, 1228],
  ],
  -0.119,
);
courses.light.size = [256, 384];
export const arc = part("sockel", courses, [0, 20, 1024, 503], 0.343, [330, 443, 77, 356, 948, 387], {
  center: [512, 296],
  corners: [
    [329, 442],
    [78, 353],
    [79, 231],
    [341, 159],
    [662, 167],
    [947, 269],
    [945, 385],
    [677, 460],
  ],
  snow: [
    [-1, 127, 231, 324, 290, 483, 303, 488, 355, 354, 373, 128, 291],
    [0, 519, 165, 626, 169, 656, 225, 554, 268, 489, 238],
    [0, 710, 217, 883, 262, 865, 322, 775, 344, 796, 290],
  ],
  density: 2,
});
export const beam = part("sockel", courses, [0, 530, 1024, 1024], 0.354, [448, 979, 69, 840, 954, 840], {
  snow: [
    [0, 184, 766, 539, 683, 617, 703, 393, 778, 255, 794],
    [0, 487, 845, 814, 738, 858, 777, 613, 836, 467, 891],
  ],
  density: 2,
});
export const dais = part("sockel", courses, [0, 1024, 1024, 1536], 0.291, [338, 1456, 107, 1370, 915, 1397], {
  center: [512, 1316],
  corners: [
    [336, 1454],
    [108, 1369],
    [108, 1247],
    [335, 1161],
    [652, 1170],
    [918, 1266],
    [918, 1396],
    [674, 1470],
  ],
  snow: [
    [-1, 161, 1115, 369, 1060, 436, 1061, 272, 1126, 210, 1190, 158, 1200],
    [0, 285, 1149, 386, 1106, 524, 1148, 411, 1183],
    [0, 453, 1231, 531, 1177, 638, 1198, 580, 1264],
    [0, 631, 1091, 791, 1136, 724, 1160],
  ],
  density: 2,
});
export const pick = (from, id) => {
  const found = from.find((p) => p.id === id);
  if (!found) throw new Error("Unbekanntes Bauteil " + id);
  return found;
};
export const ground = ["wege", "wege", "platz", "platz", "wege"];
export function core(id, a, b, x = 0, y = 0, options = {}) {
  const p = [x, y];
  return at(id, a, b, p, p, p, options);
}
export function works(wonder, slab, { crane = 3, scaffold = 3, offset = 0 } = {}) {
  const seal = mosaic(wonder);
  // A small mark on the builders' forecourt keeps early sites identifiable.
  const sign = { ...seal, id: "bauzeichen", scale: 0.119 };
  return {
    parts: [seal, sign, slab, ...["geruest", "flaschenzug", "quader", "korb"].map((id) => pick(beacon, id)), shrub],
    scene: [
      core("mosaik", 0, 0),
      core("sockel", 1, 1),
      at("bauzeichen", 1, 3, [4, 226], [165, 196], [-175, 189]),
      at("flaschenzug", 1, crane, [159, 94 + offset], [159, 94 + offset], [159, 94 + offset], { banner: true }),
      at("geruest", 1, scaffold, [-102, 80 + offset], [-102, 80 + offset], [-102, 80 + offset]),
      at("quader", 1, 2, [-155, 142 + offset], [-155, 142 + offset], [-130, 126 + offset]),
      at("quader", 1, 1, [128, 202], [296, 168], [-320, 175]),
      at("korb", 1, 3, [-46, 121 + offset], [-46, 121 + offset], [-42, 113 + offset]),
      at("busch", 0, 3, [25, -420], [-416, -110], [371, -146]),
      at("busch", 0, 3, [308, -22], [349, 29], [-350, 46]),
      at("busch", 0, 3, [-311, 36], [-328, -226], [335, -221]),
      at("busch", 0, 3, [-56, 414], [383, 244], [-346, 228]),
    ],
  };
}

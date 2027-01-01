import { plate, part } from "./register.mjs";
const plant = plate(
  "garten",
  "503ce0120e18dd394cef4586666fc1a60377e2fb49dd8e82a6ab1b817db85fd4",
  [
    ["s", 0.83, 39, 340, 267, 416, 262, 486, 30, 394],
    ["s", 0.7, 175, 870, 375, 924, 375, 989, 175, 920],
    ["s", 0.63, 899, 239, 1028, 251, 1033, 386, 896, 330],
    ["s", 0.7, 884, 468, 1250, 625, 1256, 695, 884, 548],
  ],
  -0.165,
);
export const fountain = part("becken", plant, [0, 0, 842, 486], 0.205, [409, 471, 41, 390, 781, 390], {
  water: [0.04, 0.22, 0.96, 0.83],
  corners: [
    [255, 470],
    [41, 394],
    [41, 296],
    [255, 207],
    [556, 207],
    [781, 296],
    [781, 394],
    [556, 470],
  ],
  single: true,
  halfDepth: 12,
});
export const cypress = part("hain", plant, [120, 487, 617, 1024], 0.155, [377, 983, 182, 908, 595, 915]);
export const westHedge = part("westbeet", plant, [848, 0, 1536, 406], 0.157, [1038, 388, 891, 333, 1481, 275]);
export const eastHedge = part("ostbeet", plant, [848, 411, 1469, 724], 0.166, [1253, 693, 884, 544, 1400, 655], {
  clip: [848, 411, 1469, 411, 1469, 724, 1066, 724, 848, 615],
});
export const flowers = part("blumen", plant, [1006, 738, 1510, 1011], 0.121, [1199, 968, 1065, 920, 1476, 901]);
export const bench = part("bank", plant, [620, 655, 999, 902], 0.099, [719, 882, 669, 859, 948, 826], {
  single: true,
  halfDepth: 1,
});

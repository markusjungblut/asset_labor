// Orthographic masters: the apron is flush with the sills. Positions on the
// sheets are not percentages of a bounding rectangle. A beam masks whatever
// lies behind it, not all the pixels in an entire rectangular loading bay.
import * as court from "../steinhof/registration.mjs";
const home = new URL(".", import.meta.url);
const box = (x, y, w, h) => [x, y, x + w, y, x + w, y + h, x, y + h];
const side = (points) => ["side", 0.79, points, 0.004];
const shade = (points) => ["occlusion", 0.78, points, 0.005];
const sheet = (id, hash, areas, exposure = -0.08, folder = home) => ({
  id,
  hash,
  folder,
  light: { exposure, side: 0.67, occlusion: 0.68, areas },
});
const fronts = (width, posts) => posts.map(([x, y, h]) => box(x - width / 2, y - h, width, h + 4));
const a = sheet("anbau-1", "0edc68819567817ae9dae14d9a75ed6a5f83dcf65f275f523bc83eef92300459", [
  side([52, 516, 273, 660, 277, 838, 49, 763]),
  side([481, 338, 676, 287, 847, 452, 839, 528, 686, 359, 493, 415]),
  shade([63, 527, 271, 666, 869, 519, 868, 556, 272, 716, 63, 562]),
  shade([866, 452, 1455, 307, 1455, 350, 869, 507]),
  side([1065, 959, 1219, 688, 1252, 727, 1103, 991]),
]);
const b = sheet("anbau-2", "660fcf9410464646c067848334fddf4a17ae543982496d80374ebb06397e70b8", [
  side([607, 243, 861, 53, 1199, 192, 942, 371, 946, 480, 621, 368]),
  side([90, 562, 414, 350, 631, 442, 334, 630, 332, 783, 100, 709]),
  shade([961, 345, 1472, 225, 1472, 255, 967, 403]),
  shade([967, 480, 1456, 360, 1456, 401, 968, 523]),
  shade([334, 625, 946, 456, 943, 502, 330, 678]),
  side([1273, 628, 1301, 634, 1302, 939, 1263, 918]),
]);
const c = sheet("anbau-3", "84023f307808f09902d81b732471e6bfd4d6d272fd5c81f26be0894acc6bd6e2", [
  side([447, 244, 684, 42, 1103, 199, 863, 400, 868, 496, 476, 395]),
  side([55, 573, 348, 380, 607, 472, 282, 658, 506, 803, 506, 893, 57, 717]),
  side([247, 699, 378, 582, 612, 684, 501, 798]),
  shade([866, 395, 1378, 261, 1372, 305, 870, 442]),
  shade([870, 501, 1360, 393, 1354, 432, 870, 552]),
  shade([411, 608, 876, 495, 874, 541, 467, 652]),
  shade([252, 698, 503, 795, 731, 741, 734, 776, 502, 832, 244, 734]),
  side([1248, 633, 1278, 641, 1276, 944, 1240, 928]),
  shade([1180, 861, 1432, 822, 1413, 911, 1194, 935]),
]);
const early = sheet(
  "eisen-12",
  "48c7c92ea18ed17ecd063126079d33341463bdb2f0cdbb002bc5e8f40bd1e1f9",
  [
    side([62, 155, 172, 46, 646, 218, 535, 331, 536, 457, 66, 280]),
    side([628, 623, 747, 512, 1335, 735, 1208, 851, 1208, 971, 641, 753]),
    shade([69, 156, 531, 325, 531, 376, 68, 205]),
    shade([634, 625, 1214, 842, 1212, 881, 628, 683]),
  ],
  -0.094,
);
const arcade = sheet(
  "eisen-3",
  "a4de3541a09852e090d41a4e158e7a982ba2931e1cf77c0502bd94f262ce895d",
  [
    side([133, 386, 302, 209, 1272, 569, 1091, 735, 1097, 896, 139, 560]),
    side([1080, 180, 1151, 43, 1301, 94, 1219, 222, 1215, 378, 1071, 319]),
    shade([143, 395, 1090, 722, 1093, 769, 146, 449]),
    shade([1076, 168, 1224, 215, 1389, 167, 1380, 196, 1224, 247, 1074, 202]),
  ],
  -0.05,
);

function mounted([u, v, x, y, s]) {
  return [x - s * u, y - s * v, s];
}
function where(frame, x, y) {
  return [frame[0] + x * frame[2], frame[1] + y * frame[2]];
}
function shed(source, ref, cut, front, grain, lumber) {
  return {
    id: "speicher",
    sheet: source,
    depth: -24,
    frame: mounted(ref),
    cut,
    front,
    pads: [
      { name: "north", points: grain[0], slots: grain[1] },
      { name: "west", points: lumber[0], slots: lumber[1] },
    ],
  };
}
function vault(source, ref, cut, front, points, slots) {
  return {
    id: "magazin",
    sheet: source,
    depth: 186,
    frame: mounted(ref),
    cut,
    front,
    pads: [{ name: "south", points, slots }],
  };
}
// Addresses are given in order of arrival. The second row of grain is
// raised by one real storey, not by an offset relative to the stock sprite.
const first = shed(
  a,
  [848, 695, 0, -88, 0.182],
  [0, 0, 1536, 0, 1536, 617, 1129, 665, 915, 782, 896, 1024, 0, 1024],
  [
    ...fronts(43, [
      [276, 834, 143],
      [467, 791, 147],
      [654, 744, 140],
      [849, 693, 210],
      [1027, 644, 191],
      [1218, 596, 202],
      [1432, 542, 192],
    ]),
    [269, 807, 1456, 511, 1458, 532, 268, 837],
  ],
  [
    [
      [656, 622],
      [1254, 468],
      [1460, 535],
      [850, 695],
    ],
    [
      ["sacks", 942, 647, 153],
      ["grain", 1126, 597, 151],
      ["harvest", 1322, 552, 157],
    ],
  ],
  [
    [
      [51, 761],
      [658, 610],
      [849, 695],
      [277, 838],
    ],
    [
      ["boards", 744, 694, 151],
      ["scantling", 365, 793, 149],
      ["batten", 565, 742, 146],
    ],
  ],
);
const second = shed(
  b,
  [944, 626, -2, -88, 0.208],
  [0, 0, 1536, 0, 1536, 580, 1199, 597, 939, 704, 928, 1024, 0, 1024],
  [
    ...fronts(40, [
      [328, 784, 138],
      [534, 728, 124],
      [736, 686, 136],
      [943, 626, 255],
      [1114, 582, 235],
      [1276, 538, 243],
      [1440, 501, 225],
    ]),
    [310, 759, 1468, 461, 1465, 485, 315, 787],
    [954, 469, 1454, 350, 1454, 372, 958, 495],
  ],
  [
    [
      [631, 505],
      [1146, 378],
      [1463, 491],
      [941, 627],
    ],
    [
      ["sacks", 1028, 584, 131],
      ["grain", 1358, 500, 130],
      ["harvest", 1198, 539, 126],
      ["grain", 1198, 421, 115, 118],
      ["flour", 1358, 384, 107, 116],
    ],
  ],
  [
    [
      [98, 701],
      [720, 542],
      [944, 626],
      [328, 785],
    ],
    [
      ["boards", 837, 629, 162],
      ["scantling", 428, 735, 171],
      ["batten", 635, 684, 163],
    ],
  ],
);
const third = shed(
  c,
  [859, 650, 0, -87, 0.234],
  [0, 0, 1536, 0, 1536, 583, 1127, 649, 789, 706, 774, 1024, 0, 1024],
  [
    ...fronts(38, [
      [855, 651, 241],
      [1017, 612, 225],
      [1175, 574, 243],
      [1345, 536, 222],
      [713, 690, 118],
      [571, 666, 76],
      [506, 892, 84],
      [717, 844, 93],
    ]),
    [858, 505, 1353, 383, 1357, 405, 864, 523],
    [1080, 305, 1238, 351, 1243, 379, 1232, 384, 1238, 481, 1204, 483, 1211, 378, 1077, 330],
    [848, 631, 1366, 496, 1367, 515, 848, 654],
    [591, 696, 637, 690, 722, 732, 716, 767, 591, 776],
    [499, 796, 727, 736, 727, 759, 503, 816],
    [246, 693, 516, 799, 517, 889, 475, 888, 243, 806],
  ],
  [
    [
      [473, 501],
      [972, 372],
      [1367, 526],
      [861, 651],
    ],
    [
      ["sacks", 939, 612, 124],
      ["grain", 1267, 525, 129],
      ["harvest", 1099, 564, 120],
      ["grain", 1096, 441, 119, 123],
      ["flour", 1293, 393, 87, 132],
    ],
  ],
  [
    [
      [61, 710],
      [669, 549],
      [860, 649],
      [609, 715],
      [732, 830],
      [508, 891],
    ],
    [
      ["boards", 784, 647, 124],
      ["boards", 605, 845, 161],
      ["batten", 642, 688, 118],
    ],
  ],
);
const depots = [
  vault(
    early,
    [535, 452, 36, 167, 0.245],
    box(0, 0, 802, 483),
    [
      ...fronts(35, [
        [89, 289, 115],
        [240, 344, 119],
        [391, 401, 113],
        [536, 456, 111],
      ]),
      [85, 271, 537, 435, 536, 452, 85, 294],
    ],
    [
      [66, 281],
      [281, 223],
      [758, 390],
      [534, 455],
    ],
    [
      ["ingots", 310, 356, 124],
      ["high", 164, 300, 116],
      ["ingots", 461, 412, 120],
    ],
  ),
  vault(
    early,
    [1207, 966, 40, 170, 0.251],
    box(581, 489, 955, 535),
    [
      ...fronts(35, [
        [657, 761, 104],
        [794, 813, 104],
        [932, 866, 108],
        [1073, 921, 110],
        [1207, 971, 103],
      ]),
      [648, 740, 1205, 951, 1204, 970, 645, 763],
    ],
    [
      [639, 749],
      [885, 681],
      [1459, 886],
      [1206, 971],
    ],
    [
      ["high", 863, 818, 107],
      ["ingots", 724, 764, 116],
      ["high", 1138, 916, 112],
      ["ingots", 1006, 869, 111],
    ],
  ),
  vault(
    arcade,
    [1093, 895, 42, 170, 0.196],
    [0, 0, 957, 0, 957, 403, 1536, 405, 1536, 1024, 0, 1024],
    [
      ...fronts(43, [
        [166, 562, 116],
        [340, 624, 120],
        [523, 694, 117],
        [705, 752, 111],
        [899, 827, 126],
        [1092, 896, 131],
      ]),
      [167, 545, 1092, 877, 1090, 896, 166, 567],
    ],
    [
      [140, 554],
      [496, 453],
      [1460, 799],
      [1090, 894],
    ],
    [
      ["ingots", 620, 702, 143],
      ["high", 259, 565, 133],
      ["high", 990, 827, 137],
      ["ingots", 441, 635, 139],
      ["ingots", 806, 771, 136],
    ],
  ),
];
const hoists = [
  {
    id: "tripod",
    sheet: a,
    frame: mounted([1240, 982, 143, -27, 0.172]),
    cut: box(1028, 665, 508, 359),
    feet: [
      [1055, 974],
      [1077, 987],
      [1392, 988],
      [1422, 969],
      [1233, 901],
    ],
    depth: 9,
    foundation: true,
    flat: true,
  },
  {
    id: "handcrank",
    sheet: b,
    frame: mounted([1317, 986, 181, -32, 0.186]),
    cut: [950, 706, 1180, 620, 1390, 585, 1536, 583, 1536, 1024, 939, 1024],
    feet: [
      [1152, 924],
      [1317, 986],
      [1459, 952],
      [1261, 900],
    ],
    depth: 9,
    foundation: true,
    boom: { cut: box(940, 609, 322, 387), base: 913, range: [942, 1263] },
  },
  {
    id: "capstan",
    sheet: c,
    frame: mounted([1287, 983, 191, -28, 0.195]),
    cut: [817, 729, 1208, 629, 1417, 599, 1536, 604, 1536, 1024, 802, 1024],
    feet: [
      [1132, 914],
      [1287, 984],
      [1485, 941],
      [1322, 878],
    ],
    depth: 9,
    foundation: true,
    boom: { cut: box(812, 650, 395, 327), base: 906, range: [844, 1211] },
  },
];
const gallery = {
  id: "gallery",
  sheet: arcade,
  cut: box(1018, 0, 518, 397),
  depth: -170,
  frame: mounted([1220, 373, -26, -178, 0.262]),
  feet: [
    [1074, 320],
    [1217, 375],
    [1381, 331],
    [1246, 280],
  ],
  foundation: true,
};
const tray = {
  id: "crib",
  depth: 10,
  flat: true,
  rise: 7,
  cut: box(0, 539, 765, 485),
  sheet: sheet(
    "1",
    "f7b64679ba0f579a5e4c9ee0871a23a18d6b8063a8ec593c6a4269ca72243c30",
    [side([42, 791, 284, 947, 276, 985, 37, 829])],
    -0.09,
    new URL("../ladehof/", import.meta.url),
  ),
  frame: mounted([291, 959, 101, 55, 0.207]),
  feet: [
    [53, 800],
    [467, 654],
    [725, 778],
    [290, 962],
  ],
};
const get = (id) => court.pieces.find((p) => p.id === id);
const east = [
  [
    [44, 19],
    [136, -17],
    [199, -11],
    [202, 20],
    [152, 56],
    [96, 67],
  ],
  [
    [37, 11],
    [133, -25],
    [198, -12],
    [211, 36],
    [152, 63],
    [91, 68],
  ],
  court.east,
];
const deliveries = [
  [
    ["east", 1, 14, ["sandstone", 115, 8, 31]],
    ["east", 2, 15, ["granite", 83, 21, 28]],
    ["east", 3, 16, ["limestone", 150, 11, 30]],
    ["east", 4, 17, ["blocks", 135, 25, 26]],
    ["east", 5, 18, ["rock", 106, 32, 28]],
    ["north", 4, -11, ["grain", 39, -77, 28]],
    ["north", 5, -11, ["flour", 76, -87, 27]],
    ["south", 4, 200, ["billet", -53, 173, 35]],
    ["south", 5, 201, ["ingots", -13, 190, 33]],
  ],
  [
    ["east", 1, 16, ["sandstone", 112, 11, 40]],
    ["east", 2, 15, ["granite", 154, 18, 37]],
    ["east", 3, 17, ["limestone", 74, 21, 39]],
    ["east", 4, 18, ["blocks", 123, 37, 39]],
    ["east", 5, 19, ["rock", 85, 48, 38]],
    ["south", 5, 200, ["billet", -49, 189, 39]],
  ],
  court.deliveries
    .filter(([name, rank]) => name === "east" && rank <= 4)
    .concat([["east", 5, 28, ["slabs", 147, 60, 44]]]),
];
// Stack out on the wood trestles only after the open racks are occupied.
// The yard is packed earth first. Flag and feet never depend on stock.
export function earlyStage(t) {
  const i = t - 1;
  const north = [first, second, third][i];
  const pieces = [hoists[i]];
  if (t === 1) pieces.push(tray);
  if (t === 2) pieces.push({ ...get("back"), frame: [-36, -51, 0.159], foundation: true });
  if (t === 3) pieces.push(gallery, ...["back", "left", "partition", "right", "tools"].map(get));
  return {
    stock: court.stock,
    outline: { ...court.outline, planks: [159, court.stock.planks[4][0]] },
    count: t === 3 ? 21 : 20,
    wings: [north, depots[i]],
    pieces,
    east: east[i],
    beam: t === 3 ? court.beam : null,
    flag: [where(first.frame, 1280, 135), where(second.frame, 870, 60), where(gallery.frame, 1151, 57)][i],
    deliveries: [
      ...deliveries[i],
      ["west", 4, 0, ["logs", t === 3 ? -141 : -142, t === 3 ? -24 : -15, 51]],
      ["west", 5, 0, ["planks", t === 3 ? -204 : -81, t === 3 ? -17 : -31, 42]],
    ],
    // Each stage widens the apron gradually. Preserve the two entrances.
    surface: {
      paths: [
        "M-187 129 C-155 94 -145 63 -107 30 S-41 -11 8 -34 S96 -61 169 -132",
        "M-139 62 Q-185 14 -129 -41 T74 -111",
        "M-142 70 Q-111 153 15 196 Q49 212 12 270",
        "M22 179 Q85 128 134 72 T230 68",
        "M-75 31 Q42 0 170 8",
        "M-67 38 Q-7 58 16 192",
        "M-156 -29 L-73 -55 L106 -99",
        "M74 27 L169 -23 L189 7",
        "M61 27 L158 36",
        "M-43 169 L-5 188 Q35 215 87 144",
      ],
      court: t === 3 ? ["M-117 55 Q-65 4 24 -7 L127 12", "M-99 104 L1 153 L91 123"] : [],
      aprons: [
        ...(t >= 2 ? ["M-95 110 L36 170", "M51 -2 L120 3 L173 18", "M-149 -41 L-54 -68 L87 -110"] : []),
        ...(t === 3
          ? [
              "M-207 -17 L-162 -50 L-127 -26",
              "M67 40 L188 37",
              "M-36 -168 L-6 -144",
              "M-105 143 L-53 169",
              "M5 10 L14 128",
            ]
          : []),
      ],
    },
  };
}

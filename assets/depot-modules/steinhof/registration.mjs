// Speicherhof V, study 5j. Positions relative to the projected four-cell
// centre. Pixel contours refer to the unscaled 1536 × 1024 master sheets.
import {
  wings as base,
  stock as previous,
} from "../speicherhof/registration.mjs";
export { beam } from "../speicherhof/registration.mjs";

// The iron gates and the crane have the same painted source as in study 5i.
// Only the timber wheel and its own foot survive above the iron roofline.
const [granary, smithy] = base;
const south = smithy.pads[1];
const [north, west] = granary.pads;
export const wings = [
  {
    ...granary,
    pads: [
      {
        ...north,
        slots: [...north.slots.slice(0, 4), ["grain", 1350, 484, 84, 104]],
      },
      // The short front return has two sheltered bays. The second stack
      // shares the highest class with the battens in the long shed.
      { ...west, slots: [...west.slots, ["planks", 286, 908, 143, 0, 5]] },
    ],
  },
  {
    id: smithy.id,
    hash: smithy.hash,
    light: smithy.light,
    frame: smithy.frame,
    front: smithy.front,
    depth: smithy.depth,
    cut: [
      0, 0, 392, 0, 392, 415, 456, 438, 669, 507, 867, 578, 879, 573, 889, 572,
      902, 577, 912, 588, 998, 623, 1120, 623, 1120, 1024, 0, 1024,
    ],
    pads: [
      {
        ...south,
        // Lift the top row of ingots into the visible portion of the rear arch.
        slots: [...south.slots.slice(0, 4), ["high", 393, 711, 117]],
      },
    ],
  },
];

// Additional sheet of stone and iron. Square cells follow the existing
// 3 × 2 sheets and four timber cells (indices 16–17 are unused).
export const stock = {
  ...previous,
  planks: [13, 361, 565, 585, [[72, 425, 238, 394, 654, 516, 492, 565]]],
  sandstone: [18, 253, 401, 424, [[43, 350, 333, 274, 464, 318, 176, 402]]],
  limestone: [19, 248, 415, 444, [[27, 371, 359, 280, 470, 321, 133, 415]]],
  granite: [20, 247, 449, 452, [[22, 371, 260, 307, 472, 384, 218, 449]]],
  rock: [21, 250, 421, 435, [[35, 338, 235, 287, 462, 352, 258, 421]]],
  blocks: [22, 254, 441, 450, [[29, 357, 244, 300, 478, 383, 260, 441]]],
  billet: [
    23,
    252,
    433,
    455,
    [
      [48, 373, 150, 345, 179, 357, 81, 385],
      [172, 423, 432, 356, 462, 367, 211, 434],
    ],
  ],
};
export const outline = {
  sandstone: [155, stock.sandstone[4][0]],
  limestone: [163, stock.limestone[4][0]],
  granite: [204, stock.granite[4][0]],
  rock: [178, stock.rock[4][0]],
  blocks: [190, stock.blocks[4][0]],
  billet: [167, [26, 317, 258, 257, 479, 333, 232, 398]],
};

// Ground-level loading. Each row gives the resource, class, drawing depth,
// and [motif, x centre, bottom y, width] in projected world units. The
// order of a delivery is independent of the masking order of the bays.
export const east = [
  [31, -9],
  [111, -31],
  [163, -15],
  [164, -41],
  [197, -50],
  [237, -35],
  [237, 22],
  [185, 67],
  [103, 81],
  [20, 45],
];
export const deliveries = [
  ["east", 1, 16, ["sandstone", 115, 0, 38]],
  ["east", 2, 22, ["granite", 173, 24, 43]],
  ["east", 3, 17, ["limestone", 70, 12, 43]],
  ["east", 4, 23, ["blocks", 132, 35, 43]],
  ["east", 4, 27, ["rock", 53, 43, 38]],
  ["east", 5, 28, ["stone", 98, 61, 44]],
  ["east", 5, 29, ["slabs", 163, 63, 45]],
  ["south", 5, 203, ["billet", -37, 225, 43]],
];

const tower = {
  id: "turm",
  hash: "af50b39b418860441996facb778904b5c3ba891f3537fedc9f904d2d2c23e41a",
  light: {
    exposure: -0.065,
    side: 0.6,
    occlusion: 0.64,
    areas: [
      [
        "side",
        0.76,
        [90, 296, 364, 27, 320, 388, 332, 996, 135, 924, 134, 355],
        0.004,
      ],
      [
        "occlusion",
        0.69,
        [121, 326, 317, 394, 590, 326, 591, 355, 315, 426, 121, 356],
        0.005,
      ],
      [
        "occlusion",
        0.58,
        [123, 488, 316, 546, 596, 475, 588, 528, 318, 604, 125, 535],
        0.005,
      ],
      ["side", 0.6, [766, 99, 1458, 356, 1458, 430, 766, 169], 0.003],
    ],
  },
};
const equipment = {
  id: "geraet",
  hash: "3e67ec1a337d19f3a7598f162ad0e7ab5d5736fc9dc7df4c53586290b8ca21a3",
  light: {
    exposure: -0.085,
    side: 0.68,
    occlusion: 0.66,
    areas: [
      ["side", 0.7, [896, 293, 1098, 359, 1103, 461, 887, 388], 0.004],
      [
        "occlusion",
        0.7,
        [914, 353, 1127, 427, 1395, 338, 1408, 392, 1131, 477, 914, 404],
        0.007,
      ],
      ["side", 0.83, [931, 715, 1050, 760, 1051, 966, 932, 916], 0.005],
    ],
  },
};
const room = [-107, -326, 0.134];
export const flag = [room[0] + 362 * room[2], room[1] + 29 * room[2]];
// Each optional layer switches together with its own projected shadow.
const divider = {
  sheet: tower,
  cut: [664, 522, 1536, 522, 1536, 1024, 664, 1024],
  feet: [
    [705, 853],
    [751, 874],
    [1424, 701],
    [1378, 684],
  ],
};
const wall = (id, x, y, depth) => ({
  ...divider,
  id,
  depth,
  frame: [x - 1424 * 0.12, y - 701 * 0.12, 0.12],
});
export const pieces = [
  {
    id: "tower",
    option: "tower",
    sheet: tower,
    cut: [0, 0, 660, 0, 660, 1024, 0, 1024],
    frame: room,
    depth: -170,
    feet: [
      [149, 922],
      [327, 995],
      [570, 927],
      [393, 860],
    ],
  },
  {
    id: "crane",
    sheet: smithy,
    cut: [
      612, 0, 1390, 0, 1390, 330, 1326, 343, 1326, 372, 1303, 376, 1300, 375,
      1171, 400, 1170, 402, 1147, 407, 1124, 399, 992, 353, 992, 316, 1057, 298,
      1057, 294, 1064, 283, 1061, 279, 1054, 268, 652, 291,
    ],
    frame: [-46, -102, 0.213],
    depth: 9,
    feet: [
      [992, 354],
      [1147, 407],
      [1327, 373],
      [1326, 345],
      [1118, 285],
      [992, 315],
    ],
    boom: smithy.jib,
  },
  {
    id: "back",
    sheet: tower,
    cut: [660, 0, 1536, 0, 1536, 510, 660, 510],
    frame: [109 - 770 * 0.182, -27 - 168 * 0.182, 0.182],
    depth: 11,
    feet: [
      [769, 168],
      [1456, 426],
      [1496, 412],
      [810, 155],
    ],
  },
  wall("left", 111, -26, 13),
  wall("partition", 173, -3, 19),
  wall("right", 235, 20, 25),
  {
    id: "cart",
    option: "cart",
    sheet: equipment,
    cut: [680, 0, 1536, 0, 1536, 576, 680, 576],
    frame: [-23, 172, 0.072],
    depth: 209,
    feet: [
      [970, 510],
      [1024, 538],
      [1368, 495],
      [1335, 433],
      [1023, 466],
    ],
  },
  {
    id: "tools",
    option: "tools",
    sheet: equipment,
    cut: [688, 576, 1536, 576, 1536, 1024, 688, 1024],
    frame: [-175, 123, 0.065],
    depth: 201,
    feet: [
      [945, 877],
      [1068, 949],
      [1284, 941],
      [1228, 856],
      [1096, 829],
    ],
  },
];

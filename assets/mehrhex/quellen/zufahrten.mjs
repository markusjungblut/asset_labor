// Access paths for unpaved stages. Every path follows actual parts in the
// chosen orientation. A second occurrence is written "name:2". Offsets are
// projected world units from the centre of a building, e.g. to its gate.
// S, W and E are softly fading approaches, never game roads.
export const access = {
  academy: {
    1: {
      width: 24,
      paths: [
        ["S", ["bank", 74, 47], ["bank", 42, -30], [3, -17], ["schule", 24, 5]],
        [["bank", 0, -10], ["bank", 39, -15], "fernrohr"],
      ],
    },
    2: {
      width: 28,
      paths: [
        ["S", ["bank", 73, 42], ["bank", 43, -26], [4, -11], ["kolleg", 37, 9]],
        [["schule", 10, 8], ["gang", 0, 10], [-3, 24], "fernrohr"],
      ],
    },
  },
  granary: {
    1: {
      width: 29,
      paths: [
        ["W", ["garben", 0, 0], [-37, 9], [-14, -39], ["schober", 0, 12]],
        [["brunnen", -18, 8], ["garben:3", 0, -8], "garben:2"],
        [
          ["brunnen", -21, 3],
          ["acker-o", 0, -20],
        ],
      ],
    },
    2: {
      width: 32,
      paths: [
        ["W", ["garben", 0, 0], [-37, 9], [-14, -39], ["schober", 0, 12]],
        [
          ["brunnen", -18, 8],
          ["garben:3", 0, -8],
          ["scheune", 0, 19],
        ],
        [
          ["brunnen", -21, 3],
          ["acker-o", 0, -20],
        ],
      ],
    },
    3: {
      width: 35,
      paths: [
        ["W", ["garben", 0, 0], [-37, 9], [-14, -39], ["speicher", 7, 25]],
        [
          ["brunnen", -18, 8],
          ["garben:3", 0, -8],
          ["scheune", 0, 17],
        ],
        [
          ["brunnen", -21, 3],
          ["planwagen", 22, 0],
          ["schober", 0, 5],
        ],
      ],
    },
  },
  monument: {
    1: {
      width: 24,
      paths: [
        ["S", [51, 185], [10, 122], [2, 57], ["medaille", -1, 7]],
        ["schale", [-42, 33], ["medaille", 0, 16], [47, 34], "schale:2"],
      ],
    },
  },
  trade_center: {
    1: {
      width: 31,
      paths: [
        ["W", ["obst", 0, 29], ["waage", -15, 17], ["lauben", 9, 16]],
        ["gewuerze", ["waage", -7, 19], "bank"],
      ],
    },
    2: {
      width: 35,
      paths: [
        ["S", ["tuch", 2, 22], ["waage", 0, 16], ["lauben", 9, 16]],
        ["W", ["obst", 0, 29], ["waage", 0, 14], ["obst:2", 0, 25]],
        ["gewuerze", ["waage", -7, 19], "bank"],
      ],
    },
  },
  supply_store: {
    1: { width: 30, paths: [["W", ["zelt", 14, 12], ["planwagen", 3, -15], ["korb", 29, 5], ["hauptzelt", 0, 11]]] },
    2: {
      width: 32,
      paths: [
        ["W", ["zelt", 14, 12], ["planwagen", 3, -15], ["korb", 29, 5], ["hauptzelt", 0, 11]],
        [["vorrat", 3, 7], ["korb", -21, 31], "faesser:2"],
      ],
    },
    3: {
      width: 34,
      paths: [
        ["W", ["zelt", 14, 12], ["planwagen", 3, -15], ["korb", 29, 5], ["hauptzelt", 0, 11]],
        [["vorrat", 3, 7], ["korb", -21, 31], "faesser:2"],
        ["S", "planwagen:2", ["zelt:2", 0, 10], ["stall", -16, 11]],
      ],
    },
  },
  archive: {
    1: {
      width: 24,
      paths: [
        ["E", [82, -23], [21, 52], "bank"],
        ["bank", "buch", [26, -32], ["archiv", 12, 5]],
      ],
    },
  },
  trade: {
    1: {
      width: 31,
      paths: [
        ["E", "gewuerze", ["obst", 2, 25], ["seide", 0, 15], ["gilde", 5, 15]],
        [["seide", 0, 17], "kisten", "obst"],
      ],
    },
  },
  sanctuary: {
    1: {
      width: 22,
      paths: [
        ["S", [65, 119], ["bank", 29, 6], ["held", 42, -5], ["pavillon", 1, 16]],
        ["schale:2", ["held", -54, 29], ["bank", 0, 3]],
      ],
    },
    2: {
      width: 25,
      paths: [
        ["S", [-9, 145], ["bank", 15, 6], ["held", 42, -5], ["pavillon", 1, 16]],
        [["saal", 13, 10], "schale:2", ["held", -55, 28], ["bank", 0, 3], "bank:2"],
      ],
    },
  },
  fortress: {
    1: { width: 28, paths: [["E", "faesser", ["korb", 17, 8], ["zelt", 11, -25], ["pfahl", 32, 7]]] },
    2: {
      width: 34,
      paths: [
        ["E", "faesser", ["korb", 17, 8], ["zelt", 11, -25], ["pfahl", 32, 7]],
        ["S", ["zelt:2", 18, 11], ["balliste", -24, 26], ["pfahl", 32, 7]],
      ],
    },
  },
  forest: {
    1: { width: 20, paths: [["W", "axt", ["bock", -3, 6], ["huette", 1, 9]]] },
    2: {
      width: 24,
      paths: [
        ["W", "axt", ["bock", -3, 6], ["huette", 1, 9]],
        ["stamm", ["bock", 14, 20], "bohlen"],
      ],
    },
    4: {
      width: 26,
      paths: [
        ["W", "axt", ["bock", -3, 6], ["jagdhaus", 24, 22]],
        ["stamm", ["bock", 14, 20], "bohlen", ["saege", 3, 18]],
        [["huette", 1, 9], ["bock", -8, 17], "stamm:2"],
      ],
    },
  },
  quarry: {
    1: {
      width: 34,
      paths: [
        ["S", ["quaderwagen", 6, 1], ["korb", -23, 1], ["strossen", 20, 10]],
        [["quaderwagen", 11, 10], "quader", "quader:2"],
      ],
    },
    2: {
      width: 35,
      paths: [
        ["S", ["quaderwagen", 6, 1], ["korb", -23, 1], ["strossen", 20, 10]],
        [["quaderwagen", 11, 10], "quader", "quader:2", ["steinmetz", 0, 14]],
      ],
    },
    4: {
      width: 37,
      paths: [
        ["S", "quader:3", ["quaderwagen", 3, 2], ["korb", -23, 1], ["strossen", 20, 10]],
        [["kalkofen", 4, 15], ["quaderwagen", 11, 10], "quader", "quader:2", ["steinmetz", 5, 14]],
        ["flaschenzug", ["korb", 2, 12], "quaderwagen:2"],
      ],
    },
  },
  iron: {
    1: { width: 32, paths: [["W", ["erz", 16, 1], ["scheidebank", -30, 0], "hunt", ["stollen", 10, 17]]] },
    2: {
      width: 34,
      paths: [
        ["W", ["erz", 16, 1], "hunt:2", ["scheidebank", -30, 0], "hunt", ["stollen", 10, 17]],
        ["hunt:2", ["erz:2", 10, 5], ["haspel", 2, 16]],
      ],
    },
    4: {
      width: 36,
      paths: [
        ["W", ["erz", 16, 1], "hunt:2", ["scheidebank", -30, 0], "hunt", ["stollen", 10, 17]],
        [
          ["verhuettung", 8, 15],
          ["hunt:2", 0, -9],
          ["erz:2", 10, 5],
          ["haspel", 2, 16],
        ],
        ["S", ["gang", -29, -20], "hunt:3", "hunt:2"],
        [
          ["scheidebank", 0, 7],
          ["pochwerk", 9, 15],
        ],
      ],
    },
  },
};

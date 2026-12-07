// ============================================================
// TRIAL I — THE LOST INGREDIENTS — challenge definitions
// ------------------------------------------------------------
// Each entry below controls one challenge panel on trial.html.
//
//   ingredient : the ingredient recovered when the challenge is solved
//   difficulty : shown on the challenge badge until the ingredient is recovered
//   fn         : name of the function the judge calls, e.g. 'greatest_power'.
//   samples    : tests used by "Run" (visible practice tests)
//   tests      : the hidden tests used by "Submit"
//
// A single test looks like:  { args: [input, ...], expected: output }
//
// Submit passes only when every hidden test passes — that is what recovers
// the ingredient. The runner itself never needs to be edited.
// ============================================================
window.CHALLENGES = {
  1: {
    ingredient: 'Dragon Blood',
    difficulty: 'Easy',
    fn: 'greatest_power',
    samples: [
      { args: [[2, 7, 3]], expected: 7 },
      { args: [[4, 9, 16]], expected: 16 },
      { args: [[-5, -1, -9]], expected: -1 }
    ],
    tests: [
      { args: [[2, 7, 3]], expected: 7 },
      { args: [[4, 9, 16]], expected: 16 },
      { args: [[-5, -1, -9]], expected: -1 },
      { args: [[42]], expected: 42 },
      { args: [[10, 10, 10]], expected: 10 },
      { args: [[1, 2, 3, 4, 5]], expected: 5 },
      { args: [[100, 50, 25]], expected: 100 },
      { args: [[-3, -7, -2, -10]], expected: -2 },
      { args: [[0, 0, 1]], expected: 1 },
      { args: [[99, 12, 45, 7, 88]], expected: 99 }
    ]
  },
  2: {
    ingredient: 'Moon Dust',
    difficulty: 'Easy',
    fn: 'min_moon_rate',
    samples: [
      { args: [[3, 6, 7, 11], 8], expected: 4 },
      { args: [[10, 10, 10], 3], expected: 10 },
      { args: [[5, 5], 2], expected: 5 }
    ],
    tests: [
      { args: [[3, 6, 7, 11], 8], expected: 4 },
      { args: [[10, 10, 10], 3], expected: 10 },
      { args: [[5, 5], 2], expected: 5 },
      { args: [[7], 1], expected: 7 },
      { args: [[1, 1, 1, 1], 4], expected: 1 },
      { args: [[100, 50], 3], expected: 50 },
      { args: [[9, 9, 9], 2], expected: 14 },
      { args: [[1, 2, 3], 6], expected: 1 },
      { args: [[20, 30, 10], 5], expected: 12 },
      { args: [[4, 4, 4, 4], 4], expected: 4 }
    ]
  },
  3: {
    ingredient: "Witch's Herb",
    difficulty: 'Easy',
    fn: 'herb_spread_nights',
    samples: [
      { args: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 6 },
      { args: [[[2, 3, 1]]], expected: 1 },
      { args: [[[0, 2]]], expected: 0 }
    ],
    tests: [
      { args: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 6 },
      { args: [[[2, 3, 1]]], expected: 1 },
      { args: [[[0, 2]]], expected: 0 },
      { args: [[[1]]], expected: 1 },
      { args: [[[2, 2, 2]]], expected: 0 },
      { args: [[[1, 1, 1], [1, 1, 1]]], expected: 6 },
      { args: [[[2, 0, 1], [1, 1, 1], [1, 0, 2]]], expected: 5 },
      { args: [[[0, 0], [0, 0]]], expected: 0 },
      { args: [[[2, 1, 2], [1, 1, 1]]], expected: 4 },
      { args: [[[1, 2, 1, 2, 1]]], expected: 3 }
    ]
  },
  4: {
    ingredient: 'Phoenix Feather',
    difficulty: 'Easy',
    fn: 'max_phoenix_flame',
    samples: [
      { args: [[3, -2, 4, -1, 2, -5, 4]], expected: 13 },
      { args: [[1, 2, 3, 4]], expected: 10 },
      { args: [[-3, -1, -7]], expected: 0 }
    ],
    tests: [
      { args: [[3, -2, 4, -1, 2, -5, 4]], expected: 13 },
      { args: [[1, 2, 3, 4]], expected: 10 },
      { args: [[-3, -1, -7]], expected: 0 },
      { args: [[-5, -2, -9, -1]], expected: 0 },
      { args: [[0, 0, 0]], expected: 0 },
      { args: [[5]], expected: 5 },
      { args: [[-2, 5, -1, 5]], expected: 10 },
      { args: [[10, -10, 10]], expected: 20 },
      { args: [[7, -3, 7]], expected: 14 },
      { args: [[-1]], expected: 0 }
    ]
  },
  5: {
    ingredient: 'Spider Venom',
    difficulty: 'Easy',
    fn: 'longest_web_run',
    samples: [
      { args: [[1, 1, 2, 2, 2, 3]], expected: 3 },
      { args: [[5, 5, 5, 5]], expected: 4 },
      { args: [[1, 2, 3, 4]], expected: 1 }
    ],
    tests: [
      { args: [[1, 1, 2, 2, 2, 3]], expected: 3 },
      { args: [[5, 5, 5, 5]], expected: 4 },
      { args: [[1, 2, 3, 4]], expected: 1 },
      { args: [[7]], expected: 1 },
      { args: [[2, 2, 1, 1, 1, 1, 3]], expected: 4 },
      { args: [[9, 9, 9, 1, 1, 9]], expected: 3 },
      { args: [[4, 4, 4, 4, 4]], expected: 5 },
      { args: [[1, 2, 2, 3, 3, 3, 4]], expected: 3 },
      { args: [[0, 0, 1, 0, 0, 0]], expected: 3 },
      { args: [[8, 8, 8, 8, 2, 2]], expected: 4 }
    ]
  },
  6: {
    ingredient: 'Ghost Essence',
    difficulty: 'Easy',
    fn: 'haunted_stretches',
    samples: [
      { args: [[1, 2, 3, 2, 2], 2], expected: 3 },
      { args: [[5, 5, 5], 5], expected: 3 },
      { args: [[1, 2, 3], 9], expected: 0 }
    ],
    tests: [
      { args: [[1, 2, 3, 2, 2], 2], expected: 3 },
      { args: [[5, 5, 5], 5], expected: 3 },
      { args: [[1, 2, 3], 9], expected: 0 },
      { args: [[0, 0, 0], 0], expected: 3 },
      { args: [[7], 7], expected: 1 },
      { args: [[7], 3], expected: 0 },
      { args: [[-1, -1, 2, -1], -1], expected: 3 },
      { args: [[4, 4, 4, 4], 4], expected: 4 },
      { args: [[1, 3, 1, 3, 1], 1], expected: 3 },
      { args: [[10, 20, 10, 20], 20], expected: 2 }
    ]
  },
  7: {
    ingredient: 'Crystal Shard',
    difficulty: 'Easy',
    fn: 'missing_facet',
    samples: [
      { args: [[3, 0, 1]], expected: 2 },
      { args: [[0, 1]], expected: 2 },
      { args: [[1]], expected: 0 }
    ],
    tests: [
      { args: [[3, 0, 1]], expected: 2 },
      { args: [[0, 1]], expected: 2 },
      { args: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8 },
      { args: [[0]], expected: 1 },
      { args: [[1]], expected: 0 },
      { args: [[0, 1, 2, 3, 4, 5, 6, 8]], expected: 7 },
      { args: [[1, 2, 3]], expected: 0 },
      { args: [[2, 0, 1]], expected: 3 },
      { args: [[0, 2, 3]], expected: 1 },
      { args: [[0, 1, 2, 3, 5]], expected: 4 }
    ]
  },
  8: {
    ingredient: 'Vampire Fang',
    difficulty: 'Easy',
    fn: 'is_marked_palindrome',
    samples: [
      { args: ['level'], expected: true },
      { args: ['hello'], expected: false },
      { args: ['Race car'], expected: true }
    ],
    tests: [
      { args: ['level'], expected: true },
      { args: ['hello'], expected: false },
      { args: ['Race car'], expected: true },
      { args: ['Madam'], expected: true },
      { args: ['abc'], expected: false },
      { args: ['a'], expected: true },
      { args: [''], expected: true },
      { args: ['noon'], expected: true },
      { args: ['world'], expected: false },
      { args: ['Abba'], expected: true }
    ]
  },
  9: {
    ingredient: 'Forbidden Mushroom',
    difficulty: 'Medium',
    fn: 'max_spores',
    samples: [
      { args: [[1, 2, 3, 4, 5], 10], expected: 4 },
      { args: [[5, 5, 5], 10], expected: 2 },
      { args: [[10], 5], expected: 0 }
    ],
    tests: [
      { args: [[1, 2, 3, 4, 5], 10], expected: 4 },
      { args: [[5, 5, 5], 10], expected: 2 },
      { args: [[10], 5], expected: 0 },
      { args: [[1, 1, 1, 1], 4], expected: 4 },
      { args: [[3, 1, 2], 3], expected: 2 },
      { args: [[2, 3, 4], 6], expected: 2 },
      { args: [[7], 7], expected: 1 },
      { args: [[4, 2, 1, 3], 5], expected: 2 },
      { args: [[1, 2, 4, 8, 16], 15], expected: 4 },
      { args: [[6, 1, 9, 2], 3], expected: 2 }
    ]
  },
  10: {
    ingredient: 'Dark Matter',
    difficulty: 'Medium',
    fn: 'dark_matter_circuit',
    samples: [
      { args: [[[0]]], expected: 0 },
      { args: [[[0, 7], [7, 0]]], expected: 14 },
      { args: [[[0, 3, 1], [3, 0, 2], [1, 2, 0]]], expected: 6 }
    ],
    tests: [
      { args: [[[0]]], expected: 0 },
      { args: [[[0, 7], [7, 0]]], expected: 14 },
      { args: [[[0, 3, 1], [3, 0, 2], [1, 2, 0]]], expected: 6 },
      { args: [[[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]], expected: 95 },
      { args: [[[0, 1, 2], [1, 0, 1], [2, 1, 0]]], expected: 4 },
      { args: [[[0, 5, 5, 5], [5, 0, 5, 5], [5, 5, 0, 5], [5, 5, 5, 0]]], expected: 20 },
      { args: [[[0, 2, 9, 10], [1, 0, 6, 4], [15, 7, 0, 8], [6, 3, 12, 0]]], expected: 22 },
      { args: [[[0, 4, 1], [4, 0, 2], [1, 2, 0]]], expected: 7 },
      { args: [[[0, 8, 3, 5], [8, 0, 2, 4], [3, 2, 0, 6], [5, 4, 6, 0]]], expected: 21 },
      { args: [[[0, 1], [2, 0]]], expected: 3 }
    ]
  }
};

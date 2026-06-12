import type { TowerDef, EnemyDef, AbilityDef, LevelDef } from './types';

// ===== GRID CONSTANTS =====
export const CELL = 40;
export const COLS = 22;
export const ROWS = 14;

// ===== MAP PATHS FOR EACH LEVEL =====
export const LEVEL_PATHS: Record<number, [number, number][]> = {
  1: [
    [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3],
    [7, 4], [7, 5], [7, 6], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7],
    [12, 7], [13, 7], [14, 7], [15, 7], [16, 7], [17, 7], [18, 7], [19, 7], [20, 7], [21, 7]
  ],
  2: [
    [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
    [6, 3], [6, 4], [6, 5], [5, 5], [4, 5], [3, 5], [2, 5], [1, 5], [0, 5],
    [0, 6], [0, 7], [0, 8], [0, 9], [0, 10], [0, 11],
    [1, 11], [2, 11], [3, 11], [4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11],
    [10, 10], [10, 9], [10, 8], [10, 7], [10, 6], [10, 5],
    [11, 5], [12, 5], [13, 5], [14, 5], [15, 5], [16, 5], [17, 5], [18, 5], [19, 5], [20, 5], [21, 5]
  ],
  3: [
    [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7],
    [10, 6], [10, 5], [10, 4], [10, 3], [10, 2], [10, 1], [10, 0],
    [11, 0], [12, 0], [13, 0], [14, 0], [15, 0], [16, 0], [17, 0], [18, 0], [19, 0], [20, 0], [21, 0]
  ],
  4: [
    [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0],
    [11, 1], [11, 2], [11, 3], [11, 4], [11, 5], [11, 6], [11, 7], [11, 8], [11, 9], [11, 10], [11, 11], [11, 12], [11, 13],
    [12, 13], [13, 13], [14, 13], [15, 13], [16, 13], [17, 13], [18, 13], [19, 13], [20, 13], [21, 13]
  ],
  5: [
    [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6],
    [9, 5], [9, 4], [9, 3], [9, 2], [9, 1], [9, 0],
    [10, 0], [11, 0], [12, 0], [13, 0], [14, 0],
    [14, 1], [14, 2], [14, 3], [14, 4], [14, 5], [14, 6], [14, 7], [14, 8], [14, 9], [14, 10], [14, 11], [14, 12], [14, 13],
    [15, 13], [16, 13], [17, 13], [18, 13], [19, 13], [20, 13], [21, 13]
  ],
  6: [
    [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1], [19, 1], [20, 1], [21, 1]
  ],
  7: [
    [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7], [14, 7], [15, 7], [16, 7], [17, 7], [18, 7], [19, 7], [20, 7], [21, 7]
  ],
  8: [
    [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12, 0], [13, 0], [14, 0], [15, 0], [16, 0], [17, 0], [18, 0], [19, 0], [20, 0], [21, 0],
    [21, 1], [21, 2], [21, 3], [21, 4], [21, 5], [21, 6], [21, 7], [21, 8], [21, 9], [21, 10], [21, 11], [21, 12], [21, 13],
    [20, 13], [19, 13], [18, 13], [17, 13], [16, 13], [15, 13], [14, 13], [13, 13], [12, 13], [11, 13], [10, 13], [9, 13], [8, 13], [7, 13], [6, 13], [5, 13], [4, 13], [3, 13], [2, 13], [1, 13], [0, 13]
  ],
  9: [
    [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [4, 5], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [8, 5], [8, 4], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3], [12, 4], [12, 5], [12, 6], [12, 7], [13, 7], [14, 7], [15, 7], [16, 7], [16, 6], [16, 5], [16, 4], [16, 3], [17, 3], [18, 3], [18, 4], [18, 5], [18, 6], [18, 7], [18, 8], [18, 9], [17, 9], [16, 9], [15, 9], [14, 9], [13, 9], [12, 9], [11, 9], [10, 9], [10, 10], [10, 11], [10, 12], [11, 12], [12, 12], [13, 12], [14, 12], [15, 12], [16, 12], [17, 12], [18, 12], [19, 12], [20, 12], [21, 12]
  ],
  10: [
    [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2],
    [10, 3], [10, 4], [10, 5], [10, 6], [10, 7], [10, 8], [10, 9], [10, 10], [10, 11], [10, 12], [10, 13],
    [11, 13], [12, 13], [13, 13], [14, 13], [15, 13], [16, 13], [17, 13], [18, 13], [19, 13], [20, 13], [21, 13]
  ]
};

// ===== TOWER DEFINITIONS =====
export const TOWER_DEFS: TowerDef[] = [
  {
    id: 'mg', name: 'MG-Turm', icon: '🔫', cost: 50, damage: 8, rate: 8, range: 3, color: '#378ADD',
    desc: 'Hohe Feuerrate, geringer Schaden. Gut für den Anfang.',
    image: '/assets/towers/mg.png', unlockLevel: 1,
    upgrades: [
      { n: 'Schnellfeuer', c: 40, rate: 3 },
      { n: 'Kritische Treffer', c: 60, dmg: 3, crit: 0.1 },
      { n: 'Reichweite +', c: 50, range: 0.5 },
      { n: 'AP-Munition', c: 80, dmg: 5 },
      { n: 'Turbo-Modus', c: 100, rate: 5, dmg: 3 }
    ]
  },
  {
    id: 'sniper', name: 'Sniper', icon: '🎯', cost: 100, damage: 50, rate: 0.8, range: 6, color: '#1D9E75',
    desc: 'Sehr hoher Schaden, langsame Feuerrate. Reichweiten-Meister.',
    image: '/assets/towers/sniper.png', unlockLevel: 1,
    upgrades: [
      { n: 'Krit. Chance', c: 70, dmg: 15, crit: 0.2 },
      { n: 'Mehr Schaden', c: 90, dmg: 25 },
      { n: 'Reichweite +', c: 60, range: 1 },
      { n: 'Durchschlag', c: 80, pierce: true },
      { n: 'Kopfschuss', c: 120, dmg: 50, crit: 0.3 }
    ]
  },
  {
    id: 'rocket', name: 'Raketenwerfer', icon: '🚀', cost: 120, damage: 35, rate: 1.2, range: 4, color: '#D85A30',
    desc: 'Flächenschaden um Einschlagpunkt. Perfekt gegen Gruppen.',
    image: '/assets/towers/rocket.png', unlockLevel: 2,
    splash: 1.5,
    upgrades: [
      { n: 'Größere Explosion', c: 70, splash: 0.5 },
      { n: 'Mehr Schaden', c: 80, dmg: 20 },
      { n: 'Schnelles Nachladen', c: 90, rate: 0.5 },
      { n: 'Clusterbomb', c: 100, dmg: 20, splash: 0.5 },
      { n: 'Mega-Rakete', c: 150, dmg: 40, splash: 0.5 }
    ]
  },
  {
    id: 'frost', name: 'Frostturm', icon: '❄️', cost: 80, damage: 4, rate: 2.5, range: 3.5, color: '#85B7EB',
    desc: 'Verlangsamt Gegner stark. Unterstützung für andere Türme.',
    image: '/assets/towers/frost.png', unlockLevel: 2,
    slow: 0.4,
    upgrades: [
      { n: 'Stärkere Kälte', c: 60, slow: 0.1 },
      { n: 'Reichweite +', c: 50, range: 0.5 },
      { n: 'Einfrieren', c: 100, freeze: 2 },
      { n: 'Blizzard', c: 120, slow: 0.1, range: 0.5 },
      { n: 'Absoluter Nullpunkt', c: 150, freeze: 3, slow: 0.1 }
    ]
  },
  {
    id: 'tesla', name: 'Tesla-Turm', icon: '⚡', cost: 150, damage: 25, rate: 1.8, range: 4, color: '#EF9F27',
    desc: 'Blitz springt auf mehrere Gegner. Elektrische Ketten.',
    image: '/assets/towers/tesla.png', unlockLevel: 3,
    chain: 2,
    upgrades: [
      { n: 'Mehr Ketten', c: 80, chain: 1 },
      { n: 'Mehr Schaden', c: 90, dmg: 12 },
      { n: 'Betäubung', c: 100, stun: 0.6 },
      { n: 'Megabolt', c: 120, dmg: 20, chain: 1 },
      { n: 'Sturm', c: 160, dmg: 25, chain: 2, stun: 0.5 }
    ]
  },
  {
    id: 'poison', name: 'Gift-Turm', icon: '☠️', cost: 90, damage: 3, rate: 3, range: 3, color: '#3B6D11',
    desc: 'Vergiftet Gegner dauerhaft. Schaden über Zeit.',
    image: '', unlockLevel: 4,
    dot: 4,
    upgrades: [
      { n: 'Stärkeres Gift', c: 60, dot: 3 },
      { n: 'Länger wirken', c: 70, dot: 2 },
      { n: 'Flächengift', c: 90, splash: 1.5 },
      { n: 'Tödliches Gift', c: 110, dmg: 2, dot: 4 },
      { n: 'Pestilenz', c: 150, dot: 6, splash: 1 }
    ]
  },
  {
    id: 'laser', name: 'Laser-Turm', icon: '🔆', cost: 200, damage: 15, rate: 12, range: 5, color: '#D4537E',
    desc: 'Dauerhafter Laserstrahl, extrem hoher DPS.',
    image: '', unlockLevel: 5,
    laser: true,
    upgrades: [
      { n: 'Mehr Schaden', c: 100, dmg: 8 },
      { n: 'Durchdringung', c: 120, pierce: true },
      { n: 'Kettenlaser', c: 130, chain: 1 },
      { n: 'Fokusstrahl', c: 150, dmg: 12 },
      { n: 'Todesstrahl', c: 200, dmg: 25, chain: 2 }
    ]
  },
  {
    id: 'support', name: 'Support', icon: '🛡️', cost: 180, damage: 0, rate: 0, range: 3.5, color: '#7F77DD',
    desc: 'Bufft benachbarte Türme (Rate + Schaden).',
    image: '', unlockLevel: 6,
    support: true,
    upgrades: [
      { n: 'Feuerrate Buff', c: 80, buffRate: 0.15 },
      { n: 'Schaden Buff', c: 80, buffDmg: 0.15 },
      { n: 'Reichweite +', c: 70, range: 0.5 },
      { n: 'Super-Buff', c: 100, buffRate: 0.1, buffDmg: 0.1 },
      { n: 'Aura-Meister', c: 150, buffRate: 0.2, buffDmg: 0.2, range: 0.5 }
    ]
  }
];

// ===== ENEMY DEFINITIONS =====
export const ENEMY_DEFS: EnemyDef[] = [
  {
    id: 'normal', name: 'Goblin', hp: 60, spd: 1, armor: 0, reward: 10, xp: 5,
    color: '#7bc142', size: 14, image: '/assets/enemies/goblin.png'
  },
  {
    id: 'fast', name: 'Fuchs', hp: 40, spd: 2.2, armor: 0, reward: 12, xp: 6,
    color: '#EF9F27', size: 12, image: '/assets/enemies/runner.png'
  },
  {
    id: 'armored', name: 'Ritter', hp: 120, spd: 0.7, armor: 6, reward: 20, xp: 10,
    color: '#aaaaaa', size: 16, image: '/assets/enemies/knight.png'
  },
  {
    id: 'flying', name: 'Drache', hp: 80, spd: 1.6, armor: 0, reward: 25, xp: 12,
    color: '#D4537E', size: 14, flying: true, image: '/assets/enemies/dragon.png'
  },
  {
    id: 'regen', name: 'Troll', hp: 150, spd: 0.75, armor: 2, reward: 30, xp: 15,
    color: '#1D9E75', size: 18, regen: 3, image: '/assets/enemies/troll.png'
  },
  {
    id: 'shielded', name: 'Paladin', hp: 100, spd: 0.85, armor: 3, reward: 35, xp: 18,
    color: '#7F77DD', size: 16, shield: 60, image: '/assets/enemies/paladin.png'
  },
  {
    id: 'boss', name: 'Dämonenlord', hp: 900, spd: 0.5, armor: 12, reward: 150, xp: 80,
    color: '#e94560', size: 24, boss: true, image: '/assets/enemies/boss.png'
  }
];

// ===== ABILITY DEFINITIONS =====
export const ABILITIES: AbilityDef[] = [
  { id: 'airstrike', name: 'Luftangriff', icon: '💥', cd: 30, cost: 40, desc: 'Massive Explosion in der Mitte' },
  { id: 'emp', name: 'EMP', icon: '🌐', cd: 45, cost: 25, desc: 'Betäubt alle Gegner 3 Sek.' },
  { id: 'slow', name: 'Zeitverlang.', icon: '⏳', cd: 60, cost: 30, desc: 'Verlangsamt alle Gegner 5 Sek.' }
];

// ===== LEVEL DEFINITIONS =====
export const LEVELS: LevelDef[] = [
  {
    id: 1, name: 'Grüne Wiesen', description: 'Ein friedliches Tal. Lerne die Grundlagen.',
    startingGold: 150, startingLives: 20, mapTheme: 'grass', rewardGold: 50,
    waves: [
      [{ type: 'normal', count: 5, interval: 0.8 }],
      [{ type: 'normal', count: 8, interval: 0.7 }],
      [{ type: 'normal', count: 6, interval: 0.6 }, { type: 'fast', count: 3, interval: 0.5 }],
      [{ type: 'fast', count: 8, interval: 0.5 }],
      [{ type: 'normal', count: 10, interval: 0.5 }, { type: 'armored', count: 2, interval: 1.2 }],
      [{ type: 'armored', count: 5, interval: 1.0 }],
      [{ type: 'fast', count: 12, interval: 0.4 }],
      [{ type: 'boss', count: 1, interval: 3 }]
    ]
  },
  {
    id: 2, name: 'Wüstenpass', description: 'Schnelle Gegner in der Wüste. Vorsicht!',
    startingGold: 180, startingLives: 18, mapTheme: 'desert', rewardGold: 60,
    waves: [
      [{ type: 'normal', count: 8, interval: 0.6 }],
      [{ type: 'fast', count: 6, interval: 0.5 }],
      [{ type: 'normal', count: 10, interval: 0.5 }, { type: 'flying', count: 3, interval: 0.8 }],
      [{ type: 'armored', count: 5, interval: 1.0 }],
      [{ type: 'fast', count: 15, interval: 0.35 }],
      [{ type: 'flying', count: 8, interval: 0.6 }],
      [{ type: 'armored', count: 8, interval: 0.8 }],
      [{ type: 'boss', count: 1, interval: 3 }, { type: 'fast', count: 10, interval: 0.4 }]
    ]
  },
  {
    id: 3, name: 'Eishöhen', description: 'Gepanzerte Gegner trotzen der Kälte.',
    startingGold: 200, startingLives: 15, mapTheme: 'snow', rewardGold: 70,
    waves: [
      [{ type: 'normal', count: 10, interval: 0.5 }],
      [{ type: 'armored', count: 6, interval: 1.0 }],
      [{ type: 'armored', count: 8, interval: 0.8 }, { type: 'fast', count: 5, interval: 0.5 }],
      [{ type: 'shielded', count: 4, interval: 1.2 }],
      [{ type: 'flying', count: 10, interval: 0.5 }],
      [{ type: 'regen', count: 5, interval: 1.0 }],
      [{ type: 'armored', count: 10, interval: 0.7 }],
      [{ type: 'boss', count: 1, interval: 3 }, { type: 'armored', count: 6, interval: 0.8 }]
    ]
  },
  {
    id: 4, name: 'Vulkanische Klippen', description: 'Die Hölle erwacht. Trolle und mehr!',
    startingGold: 220, startingLives: 15, mapTheme: 'volcano', rewardGold: 80,
    waves: [
      [{ type: 'regen', count: 5, interval: 1.0 }],
      [{ type: 'fast', count: 15, interval: 0.35 }],
      [{ type: 'shielded', count: 6, interval: 1.0 }],
      [{ type: 'regen', count: 8, interval: 0.8 }],
      [{ type: 'flying', count: 12, interval: 0.5 }],
      [{ type: 'armored', count: 10, interval: 0.7 }],
      [{ type: 'shielded', count: 8, interval: 0.8 }],
      [{ type: 'boss', count: 1, interval: 3 }, { type: 'regen', count: 6, interval: 0.8 }]
    ]
  },
  {
    id: 5, name: 'Verwunschener Wald', description: 'Paladine schützen die Dunkelheit.',
    startingGold: 250, startingLives: 12, mapTheme: 'forest', rewardGold: 90,
    waves: [
      [{ type: 'shielded', count: 6, interval: 1.0 }],
      [{ type: 'flying', count: 15, interval: 0.4 }],
      [{ type: 'regen', count: 10, interval: 0.7 }],
      [{ type: 'shielded', count: 10, interval: 0.7 }],
      [{ type: 'armored', count: 12, interval: 0.6 }],
      [{ type: 'fast', count: 20, interval: 0.3 }],
      [{ type: 'shielded', count: 12, interval: 0.5 }, { type: 'regen', count: 8, interval: 0.6 }],
      [{ type: 'boss', count: 1, interval: 3 }, { type: 'shielded', count: 8, interval: 0.6 }]
    ]
  },
  {
    id: 6, name: 'Horizontale Front', description: 'Ein langer, gerader Pfad. Maximale Reichweite nötig!',
    startingGold: 300, startingLives: 15, mapTheme: 'grass', rewardGold: 100,
    waves: [
      [{ type: 'normal', count: 20, interval: 0.3 }],
      [{ type: 'fast', count: 20, interval: 0.25 }],
      [{ type: 'armored', count: 15, interval: 0.5 }],
      [{ type: 'flying', count: 20, interval: 0.3 }],
      [{ type: 'regen', count: 12, interval: 0.6 }],
      [{ type: 'shielded', count: 12, interval: 0.6 }],
      [{ type: 'boss', count: 2, interval: 4 }],
      [{ type: 'boss', count: 1, interval: 3 }, { type: 'armored', count: 20, interval: 0.3 }]
    ]
  },
  {
    id: 7, name: 'Schneller Ansturm', description: 'Welle um Welle schneller Gegner.',
    startingGold: 280, startingLives: 10, mapTheme: 'desert', rewardGold: 110,
    waves: [
      [{ type: 'fast', count: 25, interval: 0.2 }],
      [{ type: 'fast', count: 30, interval: 0.18 }],
      [{ type: 'flying', count: 20, interval: 0.25 }],
      [{ type: 'fast', count: 20, interval: 0.2 }, { type: 'shielded', count: 8, interval: 0.6 }],
      [{ type: 'armored', count: 15, interval: 0.5 }],
      [{ type: 'regen', count: 15, interval: 0.5 }],
      [{ type: 'fast', count: 40, interval: 0.15 }],
      [{ type: 'boss', count: 2, interval: 3 }, { type: 'fast', count: 30, interval: 0.15 }]
    ]
  },
  {
    id: 8, name: 'U-Falle', description: 'Der Pfad führt umdrehend. Doppelte Deckung nötig.',
    startingGold: 350, startingLives: 12, mapTheme: 'snow', rewardGold: 120,
    waves: [
      [{ type: 'armored', count: 15, interval: 0.5 }],
      [{ type: 'shielded', count: 12, interval: 0.6 }],
      [{ type: 'regen', count: 15, interval: 0.5 }],
      [{ type: 'flying', count: 25, interval: 0.25 }],
      [{ type: 'shielded', count: 15, interval: 0.5 }, { type: 'regen', count: 10, interval: 0.6 }],
      [{ type: 'boss', count: 2, interval: 4 }],
      [{ type: 'armored', count: 25, interval: 0.3 }],
      [{ type: 'boss', count: 2, interval: 3 }, { type: 'shielded', count: 15, interval: 0.4 }]
    ]
  },
  {
    id: 9, name: 'Schlangenpfad', description: 'Der längste Weg. Volle Ausnutzung der Reichweite!',
    startingGold: 400, startingLives: 15, mapTheme: 'volcano', rewardGold: 150,
    waves: [
      [{ type: 'normal', count: 30, interval: 0.25 }],
      [{ type: 'fast', count: 25, interval: 0.2 }],
      [{ type: 'armored', count: 20, interval: 0.4 }],
      [{ type: 'flying', count: 25, interval: 0.2 }],
      [{ type: 'regen', count: 20, interval: 0.4 }],
      [{ type: 'shielded', count: 20, interval: 0.4 }],
      [{ type: 'boss', count: 3, interval: 3 }],
      [{ type: 'boss', count: 2, interval: 3 }, { type: 'armored', count: 30, interval: 0.2 }]
    ]
  },
  {
    id: 10, name: 'Finale Festung', description: 'Die letzte Herausforderung. Alle Elemente vereint.',
    startingGold: 500, startingLives: 10, mapTheme: 'forest', rewardGold: 200,
    waves: [
      [{ type: 'shielded', count: 20, interval: 0.3 }],
      [{ type: 'regen', count: 20, interval: 0.3 }],
      [{ type: 'boss', count: 2, interval: 3 }],
      [{ type: 'flying', count: 30, interval: 0.2 }],
      [{ type: 'armored', count: 30, interval: 0.2 }],
      [{ type: 'shielded', count: 25, interval: 0.25 }, { type: 'regen', count: 20, interval: 0.3 }],
      [{ type: 'boss', count: 4, interval: 3 }],
      [{ type: 'boss', count: 5, interval: 2.5 }, { type: 'shielded', count: 20, interval: 0.2 }]
    ]
  }
];

// ===== MAP THEMES =====
export const MAP_THEMES: Record<string, { bg: string; path: string; buildable: string; grid: string; name: string }> = {
  grass: {
    bg: '#2d5a27',
    path: '#b8956a',
    buildable: '#1a4a1a',
    grid: 'rgba(0,0,0,.12)',
    name: 'Grüne Wiesen'
  },
  desert: {
    bg: '#8B7355',
    path: '#C4A265',
    buildable: '#7A6848',
    grid: 'rgba(0,0,0,.12)',
    name: 'Wüste'
  },
  snow: {
    bg: '#4A6B8A',
    path: '#A0B4C4',
    buildable: '#3A5B7A',
    grid: 'rgba(255,255,255,.1)',
    name: 'Eislandschaft'
  },
  volcano: {
    bg: '#4A2020',
    path: '#8B4513',
    buildable: '#3A1515',
    grid: 'rgba(255,100,0,.1)',
    name: 'Vulkan'
  },
  forest: {
    bg: '#1a3a1a',
    path: '#5a7a3a',
    buildable: '#0f2a0f',
    grid: 'rgba(0,0,0,.15)',
    name: 'Dunkelwald'
  }
};

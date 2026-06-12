// ===== ENEMY TYPES =====
export interface EnemyDef {
  id: string;
  name: string;
  hp: number;
  spd: number;
  armor: number;
  reward: number;
  xp: number;
  color: string;
  size: number;
  flying?: boolean;
  regen?: number;
  shield?: number;
  boss?: boolean;
  image: string;
}

export interface Enemy {
  def: EnemyDef;
  hp: number;
  maxHp: number;
  shield: number;
  maxShield: number;
  speed: number;
  armor: number;
  reward: number;
  xp: number;
  effects: {
    slow: number;
    freeze: number;
    stun: number;
    dot: number;
    dotTick: number;
  };
  pathIdx: number;
  x: number;
  y: number;
  _id: number;
  _spawnAt: number;
}

// ===== TOWER TYPES =====
export interface UpgradeDef {
  n: string;
  c: number;
  dmg?: number;
  rate?: number;
  range?: number;
  crit?: number;
  splash?: number;
  slow?: number;
  freeze?: number;
  chain?: number;
  dot?: number;
  stun?: number;
  pierce?: boolean;
  buffRate?: number;
  buffDmg?: number;
}

export interface TowerDef {
  id: string;
  name: string;
  icon: string;
  cost: number;
  damage: number;
  rate: number;
  range: number;
  color: string;
  desc: string;
  image: string;
  unlockLevel: number;
  splash?: number;
  slow?: number;
  freeze?: number;
  chain?: number;
  dot?: number;
  stun?: number;
  pierce?: boolean;
  laser?: boolean;
  support?: boolean;
  upgrades: UpgradeDef[];
}

export interface Tower {
  def: TowerDef;
  c: number;
  r: number;
  damage: number;
  rate: number;
  range: number;
  color: string;
  icon: string;
  splash: number;
  slow: number;
  freeze: number;
  chain: number;
  dot: number;
  stun: number;
  pierce: boolean;
  laser: boolean;
  support: boolean;
  buffRate: number;
  buffDmg: number;
  level: number;
  kills: number;
  cd: number;
  target: Enemy | null;
  crit: number;
  _id: number;
}

// ===== PROJECTILE TYPES =====
export interface Projectile {
  x: number;
  y: number;
  target: Enemy;
  tower: Tower;
  dmg: number;
  speed: number;
  color: string;
  splash?: number;
  chain?: number;
  slow?: number;
  freeze?: number;
  stun?: number;
  dot?: number;
}

// ===== PARTICLE TYPES =====
export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  color: string;
  type?: string;
  tx?: number;
  ty?: number;
}

// ===== ABILITY TYPES =====
export interface AbilityDef {
  id: string;
  name: string;
  icon: string;
  cd: number;
  cost: number;
  desc: string;
}

// ===== LEVEL TYPES =====
export interface WaveConfig {
  type: string;
  count: number;
  interval: number;
}

export interface LevelDef {
  id: number;
  name: string;
  description: string;
  startingGold: number;
  startingLives: number;
  waves: WaveConfig[][];
  rewardGold: number;
  mapTheme: 'grass' | 'desert' | 'snow' | 'volcano' | 'forest';
}

// ===== GAME STATE =====
export interface GameState {
  gold: number;
  lives: number;
  xp: number;
  wave: number;
  maxWave: number;
  towers: Tower[];
  enemies: Enemy[];
  projectiles: Projectile[];
  particles: Particle[];
  selected: Tower | null;
  placingTower: string | null;
  paused: boolean;
  gameOver: boolean;
  gameWon: boolean;
  speed: number;
  waveActive: boolean;
  abilityCDs: Record<string, number>;
  globalSlow: number;
  empTime: number;
  spawnQueue: Enemy[];
  spawnTimer: number;
  stats: {
    kills: number;
    dmgDealt: number;
    goldEarned: number;
  };
  _eid: number;
  currentLevel: number;
  unlockedTowers: string[];
  unlockedLevels: number[];
  totalScore: number;
}

export type GameScreen = 'menu' | 'levelSelect' | 'playing' | 'gameOver' | 'levelComplete' | 'tutorial';

export interface ScreenState {
  screen: GameScreen;
  selectedLevel: number | null;
}

import type { GameState, Enemy, Tower } from './types';
import { CELL, COLS, ROWS, TOWER_DEFS, ENEMY_DEFS, LEVELS, LEVEL_PATHS, ABILITIES } from './constants';

// ===== PATH HELPERS =====
export function getPathSet(levelId: number): Set<string> {
  const path = LEVEL_PATHS[levelId] || LEVEL_PATHS[1];
  return new Set(path.map(([c, r]) => `${c},${r}`));
}

export function getWaypoints(levelId: number): { x: number; y: number }[] {
  const path = LEVEL_PATHS[levelId] || LEVEL_PATHS[1];
  return path.map(([c, r]) => ({ x: c * CELL + CELL / 2, y: r * CELL + CELL / 2 }));
}

export function isPathCell(c: number, r: number, levelId: number): boolean {
  return getPathSet(levelId).has(`${c},${r}`);
}

// ===== STATE INIT =====
export function createInitialState(levelId: number, previousState?: GameState): GameState {
  const level = LEVELS.find(l => l.id === levelId) || LEVELS[0];
  const unlockedLevels = previousState?.unlockedLevels || [1];
  const totalScore = previousState?.totalScore || 0;

  // Calculate unlocked towers based on highest completed level
  const maxCompleted = Math.max(...unlockedLevels.filter(l => l < levelId), 0);
  const unlockedTowers = TOWER_DEFS
    .filter(t => t.unlockLevel <= maxCompleted + 1)
    .map(t => t.id);

  return {
    gold: level.startingGold,
    lives: level.startingLives,
    xp: previousState?.xp || 0,
    wave: 0,
    maxWave: level.waves.length,
    towers: [],
    enemies: [],
    projectiles: [],
    particles: [],
    selected: null,
    placingTower: null,
    paused: false,
    gameOver: false,
    gameWon: false,
    speed: 1,
    waveActive: false,
    abilityCDs: { airstrike: 0, emp: 0, slow: 0 },
    globalSlow: 0,
    empTime: 0,
    spawnQueue: [],
    spawnTimer: 0,
    stats: { kills: 0, dmgDealt: 0, goldEarned: level.startingGold },
    _eid: 0,
    currentLevel: levelId,
    unlockedTowers: previousState?.unlockedTowers || unlockedTowers,
    unlockedLevels,
    totalScore
  };
}

// ===== MATH HELPERS =====
export function dist(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function towerXY(t: Tower): { x: number; y: number } {
  return { x: t.c * CELL + CELL / 2, y: t.r * CELL + CELL / 2 };
}

export function towerRangePixels(t: Tower): number {
  return t.range * CELL;
}

// ===== PARTICLE FX =====
export function spawnFx(state: GameState, x: number, y: number, color: string, n: number) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = 25 + Math.random() * 80;
    state.particles.push({
      x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
      life: 1, maxLife: 1, r: 2 + Math.random() * 3, color
    });
  }
}

export function spawnLaserFx(state: GameState, x: number, y: number, tx: number, ty: number, color: string) {
  state.particles.push({ type: 'laser', x, y, tx, ty, color, life: 0.12, maxLife: 0.12, r: 2, vx: 0, vy: 0 });
}

// ===== DAMAGE APPLICATION =====
export function applyDmg(state: GameState, enemy: Enemy, dmg: number): number {
  if (enemy.shield > 0) {
    const sd = Math.min(enemy.shield, dmg);
    enemy.shield -= sd;
    dmg -= sd;
  }
  dmg = Math.max(0, dmg - enemy.armor);
  enemy.hp -= dmg;
  state.stats.dmgDealt += dmg;
  return dmg;
}

// ===== TARGET FINDING =====
export function findTarget(tower: Tower, state: GameState, waypoints: { x: number; y: number }[]): Enemy | null {
  const tc = towerXY(tower);
  const r = towerRangePixels(tower);
  let best: Enemy | null = null;
  let bestProg = -1;

  for (const e of state.enemies) {
    if (dist(tc, e) > r) continue;
    const wp = waypoints[Math.min(e.pathIdx, waypoints.length - 1)];
    const prog = e.pathIdx - dist(e, wp) / CELL;
    if (prog > bestProg) { bestProg = prog; best = e; }
  }
  return best;
}

// ===== WAVE BUILDING =====
export function buildWave(state: GameState, waveIndex: number): Enemy[] {
  const level = LEVELS.find(l => l.id === state.currentLevel);
  if (!level) return [];
  const waveConfig = level.waves[waveIndex];
  if (!waveConfig) return [];

  const q: Enemy[] = [];
  const wm = 1 + (state.currentLevel - 1) * 0.08 + waveIndex * 0.15;
  let t = 0;

  for (const group of waveConfig) {
    const def = ENEMY_DEFS.find(d => d.id === group.type);
    if (!def) continue;
    for (let i = 0; i < group.count; i++) {
      const e: Enemy = {
        def: { ...def },
        hp: Math.round(def.hp * wm),
        maxHp: Math.round(def.hp * wm),
        shield: def.shield ? Math.round(def.shield * wm) : 0,
        maxShield: def.shield ? Math.round(def.shield * wm) : 0,
        speed: def.spd,
        armor: def.armor,
        reward: def.reward,
        xp: def.xp,
        effects: { slow: 0, freeze: 0, stun: 0, dot: 0, dotTick: 0 },
        pathIdx: 0,
        x: 0, y: 0,
        _id: ++state._eid,
        _spawnAt: t
      };
      t += group.interval;
      q.push(e);
    }
  }

  // Set initial position
  const waypoints = getWaypoints(state.currentLevel);
  if (waypoints.length > 0) {
    for (const e of q) {
      e.x = waypoints[0].x;
      e.y = waypoints[0].y;
    }
  }

  return q;
}

// ===== TOWER PLACEMENT =====
export function canPlaceTower(c: number, r: number, state: GameState): boolean {
  if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return false;
  if (isPathCell(c, r, state.currentLevel)) return false;
  if (state.towers.find(t => t.c === c && t.r === r)) return false;
  return true;
}

export function placeTower(state: GameState, towerId: string, c: number, r: number): boolean {
  if (!canPlaceTower(c, r, state)) return false;
  const td = TOWER_DEFS.find(t => t.id === towerId);
  if (!td) return false;
  if (state.gold < td.cost) return false;
  if (!state.unlockedTowers.includes(towerId)) return false;

  state.gold -= td.cost;
  const tower: Tower = {
    def: td,
    c, r,
    damage: td.damage,
    rate: td.rate,
    range: td.range,
    color: td.color,
    icon: td.icon,
    splash: td.splash || 0,
    slow: td.slow || 0,
    freeze: td.freeze || 0,
    chain: td.chain || 0,
    dot: td.dot || 0,
    stun: td.stun || 0,
    pierce: td.pierce || false,
    laser: td.laser || false,
    support: td.support || false,
    buffRate: 0,
    buffDmg: 0,
    level: 0,
    kills: 0,
    cd: 0,
    target: null,
    crit: 0,
    _id: ++state._eid
  };
  state.towers.push(tower);
  return true;
}

// ===== TOWER UPGRADE =====
export function upgradeTower(state: GameState, tower: Tower): boolean {
  if (tower.level >= tower.def.upgrades.length) return false;
  const up = tower.def.upgrades[tower.level];
  if (state.gold < up.c) return false;

  state.gold -= up.c;
  tower.level++;
  if (up.dmg) tower.damage += up.dmg;
  if (up.rate) tower.rate += up.rate;
  if (up.range) tower.range += up.range;
  if (up.crit) tower.crit += up.crit;
  if (up.splash) tower.splash += up.splash;
  if (up.slow) tower.slow += up.slow;
  if (up.freeze) tower.freeze += up.freeze;
  if (up.chain) tower.chain += up.chain;
  if (up.dot) tower.dot += up.dot;
  if (up.stun) tower.stun += up.stun;
  if (up.pierce) tower.pierce = true;
  if (up.buffRate) tower.buffRate += up.buffRate;
  if (up.buffDmg) tower.buffDmg += up.buffDmg;
  return true;
}

// ===== TOWER SELL =====
export function sellTower(state: GameState, tower: Tower): number {
  const sv = Math.floor(tower.def.cost * 0.6 + tower.level * 15);
  state.gold += sv;
  state.towers = state.towers.filter(t => t !== tower);
  if (state.selected === tower) state.selected = null;
  return sv;
}

// ===== ABILITY USAGE =====
export function useAbility(state: GameState, abilityId: string, cw: number, ch: number): boolean {
  const ab = ABILITIES.find(a => a.id === abilityId);
  if (!ab) return false;
  if (state.abilityCDs[abilityId] > 0 || state.gold < ab.cost) return false;

  state.gold -= ab.cost;
  state.abilityCDs[abilityId] = ab.cd;

  if (abilityId === 'airstrike') {
    const cx = cw / 2, cy = ch / 2;
    for (const e of state.enemies) {
      if (dist(e, { x: cx, y: cy }) < 6 * CELL) {
        e.hp -= 400;
        spawnFx(state, e.x, e.y, '#D85A30', 15);
      }
    }
    spawnFx(state, cx, cy, '#D85A30', 60);
  } else if (abilityId === 'emp') {
    state.empTime = 3;
    spawnFx(state, cw / 2, ch / 2, '#EF9F27', 50);
  } else if (abilityId === 'slow') {
    state.globalSlow = 5;
    spawnFx(state, cw / 2, ch / 2, '#85B7EB', 50);
  }
  return true;
}

// ===== UPDATE TOWERS =====
export function updateTowers(state: GameState, dt: number, waypoints: { x: number; y: number }[]) {
  // Compute support buffs
  const buffs: Record<number, { rate: number; dmg: number }> = {};
  for (const s of state.towers) {
    if (!s.support) continue;
    const sc = towerXY(s);
    for (const t of state.towers) {
      if (t === s || t.support) continue;
      if (dist(sc, towerXY(t)) <= towerRangePixels(s)) {
        const k = t._id;
        if (!buffs[k]) buffs[k] = { rate: 0, dmg: 0 };
        buffs[k].rate += s.buffRate;
        buffs[k].dmg += s.buffDmg;
      }
    }
  }

  for (const t of state.towers) {
    if (t.support) continue;
    t.cd = Math.max(0, t.cd - dt * state.speed);
    if (t.cd > 0) continue;

    const target = findTarget(t, state, waypoints);
    if (!target) continue;
    t.target = target;

    const br = buffs[t._id] || { rate: 0, dmg: 0 };
    const effRate = t.rate * (1 + br.rate);
    const effDmg = t.damage * (1 + br.dmg);
    t.cd = 1 / effRate;

    if (t.laser) {
      const dmg = effDmg * dt * state.speed;
      applyDmg(state, target, dmg);
      const tc = towerXY(t);
      spawnLaserFx(state, tc.x, tc.y, target.x, target.y, t.color);

      if (t.chain > 0) {
        let last = target;
        for (let ci = 0; ci < t.chain; ci++) {
          const next = state.enemies.find(e => e !== last && dist(towerXY(t), e) <= towerRangePixels(t) * 1.1);
          if (next) {
            applyDmg(state, next, dmg * 0.5);
            spawnLaserFx(state, tc.x, tc.y, next.x, next.y, t.color);
            last = next;
          } else break;
        }
      }
    } else {
      const crit = (t.crit > 0 && Math.random() < t.crit) ? 2 : 1;
      const dmg = effDmg * crit;
      state.projectiles.push({
        x: towerXY(t).x, y: towerXY(t).y,
        target, tower: t,
        dmg, speed: 9 * CELL,
        color: t.color,
        splash: t.splash,
        chain: t.chain,
        slow: t.slow,
        freeze: t.freeze,
        stun: t.stun,
        dot: t.dot
      });
    }

    // Apply effects on hit
    if (t.dot > 0) target.effects.dot = Math.max(target.effects.dot, t.dot);
    if (t.slow > 0) target.effects.slow = Math.max(target.effects.slow, t.slow);
    if (t.freeze > 0) target.effects.freeze = Math.max(target.effects.freeze, t.freeze);
    if (t.stun > 0) target.effects.stun = Math.max(target.effects.stun, t.stun);
  }
}

// ===== UPDATE PROJECTILES =====
export function updateProjectiles(state: GameState, dt: number) {
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const p = state.projectiles[i];
    if (!state.enemies.includes(p.target)) {
      state.projectiles.splice(i, 1);
      continue;
    }

    const spd = p.speed * state.speed;
    const d = dist(p, p.target);

    if (d <= spd * dt + 3) {
      // Hit
      applyDmg(state, p.target, p.dmg);
      const t = p.tower;

      if (p.splash && p.splash > 0) {
        for (const e of state.enemies) {
          if (e !== p.target && dist(e, p.target) <= p.splash * CELL) {
            applyDmg(state, e, p.dmg * 0.5);
            spawnFx(state, e.x, e.y, p.color, 3);
          }
        }
      }

      if (p.chain && p.chain > 0) {
        let last = p.target;
        for (let ci = 0; ci < p.chain; ci++) {
          const next = state.enemies.find(e => e !== last && dist(towerXY(t), e) <= towerRangePixels(t) * 1.2);
          if (next) {
            applyDmg(state, next, p.dmg * 0.55);
            spawnFx(state, next.x, next.y, p.color, 4);
            last = next;
          } else break;
        }
      }

      // Apply status effects from projectile
      if (p.slow && p.slow > 0) p.target.effects.slow = Math.max(p.target.effects.slow, p.slow);
      if (p.freeze && p.freeze > 0) p.target.effects.freeze = Math.max(p.target.effects.freeze, p.freeze);
      if (p.stun && p.stun > 0) p.target.effects.stun = Math.max(p.target.effects.stun, p.stun);
      if (p.dot && p.dot > 0) p.target.effects.dot = Math.max(p.target.effects.dot, p.dot);

      spawnFx(state, p.target.x, p.target.y, p.color, 5);
      state.projectiles.splice(i, 1);
    } else {
      const angle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
      p.x += Math.cos(angle) * spd * dt;
      p.y += Math.sin(angle) * spd * dt;
    }
  }
}

// ===== UPDATE ENEMIES =====
export function updateEnemies(state: GameState, dt: number, waypoints: { x: number; y: number }[], cw: number, ch: number): 'continue' | 'gameover' | 'wavecomplete' | 'levelcomplete' {
  const rdt = dt * state.speed;

  // Spawn from queue
  if (state.waveActive && state.spawnQueue.length > 0) {
    state.spawnTimer += rdt;
    while (state.spawnQueue.length > 0 && state.spawnQueue[0]._spawnAt <= state.spawnTimer) {
      const e = state.spawnQueue.shift()!;
      state.enemies.push(e);
    }
  }

  // Move & update enemies
  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const e = state.enemies[i];

    // Death check
    if (e.hp <= 0) {
      state.gold += e.reward;
      state.xp += e.xp;
      state.stats.kills++;
      state.stats.goldEarned += e.reward;

      // Track kills per tower
      for (const t of state.towers) {
        if (t.target === e) t.kills++;
      }

      spawnFx(state, e.x, e.y, e.def.color, 10);
      state.enemies.splice(i, 1);
      continue;
    }

    // Regen
    if (e.def.regen) e.hp = Math.min(e.maxHp, e.hp + e.def.regen * rdt);

    // DoT tick
    if (e.effects.dot > 0) {
      e.effects.dotTick += rdt;
      if (e.effects.dotTick >= 0.5) {
        e.hp -= e.effects.dot;
        e.effects.dotTick = 0;
      }
    }

    // EMP stun
    if (state.empTime > 0) e.effects.stun = Math.max(e.effects.stun, 0.1);

    // Skip movement if frozen/stunned
    if (e.effects.freeze > 0) { e.effects.freeze -= rdt; continue; }
    if (e.effects.stun > 0) { e.effects.stun -= rdt; continue; }

    // Speed calculation
    let spd = e.speed * CELL;
    if (state.globalSlow > 0) spd *= 0.35;
    else if (e.effects.slow > 0) {
      spd *= (1 - e.effects.slow);
      e.effects.slow -= rdt;
    }

    // Move toward next waypoint
    if (e.pathIdx >= waypoints.length) {
      state.lives = Math.max(0, state.lives - (e.def.boss ? 5 : 1));
      state.enemies.splice(i, 1);
      if (state.lives <= 0) {
        state.gameOver = true;
        return 'gameover';
      }
      continue;
    }

    const dest = waypoints[e.pathIdx];
    const d = dist(e, dest);
    const step = spd * rdt;

    if (d <= step + 0.5) {
      e.x = dest.x;
      e.y = dest.y;
      e.pathIdx++;
    } else {
      const angle = Math.atan2(dest.y - e.y, dest.x - e.x);
      e.x += Math.cos(angle) * step;
      e.y += Math.sin(angle) * step;
    }
  }

  // Wave complete check
  if (state.waveActive && state.spawnQueue.length === 0 && state.enemies.length === 0) {
    state.waveActive = false;

    // Check if all waves done
    if (state.wave >= state.maxWave) {
      state.gameWon = true;
      const bonus = 50 + state.currentLevel * 20;
      state.gold += bonus;
      state.stats.goldEarned += bonus;
      state.totalScore += state.lives * 100 + state.gold;
      spawnFx(state, cw / 2, ch / 2, '#FFD700', 60);
      return 'levelcomplete';
    }

    const bonus = 50 + state.wave * 12;
    state.gold += bonus;
    state.stats.goldEarned += bonus;
    spawnFx(state, cw / 2, ch / 2, '#EF9F27', 30);
    return 'wavecomplete';
  }

  // Global timers
  if (state.globalSlow > 0) state.globalSlow -= rdt;
  if (state.empTime > 0) state.empTime -= rdt;

  // Ability cooldowns
  for (const abId of Object.keys(state.abilityCDs)) {
    if (state.abilityCDs[abId] > 0) {
      state.abilityCDs[abId] -= rdt;
      if (state.abilityCDs[abId] < 0) state.abilityCDs[abId] = 0;
    }
  }

  return 'continue';
}

// ===== UPDATE PARTICLES =====
export function updateParticles(state: GameState, dt: number) {
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    if (p.type === 'laser') {
      p.life -= dt * 8;
      if (p.life <= 0) state.particles.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 120 * dt;
    p.life -= dt * 1.8;
    if (p.life <= 0) state.particles.splice(i, 1);
  }
}

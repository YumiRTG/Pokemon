import { useRef, useEffect, useCallback } from 'react';
import type { GameState } from '../game/types';
import { CELL, MAP_THEMES, LEVELS } from '../game/constants';
import {
  getPathSet, getWaypoints,
  updateTowers, updateProjectiles, updateEnemies,
  updateParticles, placeTower, towerRangePixels
} from '../game/engine';

interface Props {
  state: GameState;
  onStateChange: (state: GameState) => void;
  onGameOver: () => void;
  onLevelComplete: () => void;
  onWaveComplete: () => void;
}

const ROWS_COUNT = 14;
const COLS_COUNT = 22;

// Image cache
const imageCache: Record<string, HTMLImageElement> = {};
function loadImage(src: string): HTMLImageElement | null {
  if (!src) return null;
  if (imageCache[src]) return imageCache[src];
  const img = new Image();
  img.src = src;
  imageCache[src] = img;
  return img;
}

export default function GameCanvas({ state, onStateChange, onGameOver, onLevelComplete, onWaveComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef(state);
  const animRef = useRef(0);
  const lastTsRef = useRef(0);

  useEffect(() => { stateRef.current = state; }, [state]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, cw: number, ch: number) => {
    const s = stateRef.current;
    const level = LEVELS.find(l => l.id === s.currentLevel);
    const theme = MAP_THEMES[level?.mapTheme || 'grass'];
    const pathSet = getPathSet(s.currentLevel);
    const waypoints = getWaypoints(s.currentLevel);

    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, cw, ch);

    // Grid
    for (let r = 0; r < ROWS_COUNT; r++) {
      for (let c = 0; c < COLS_COUNT; c++) {
        const isP = pathSet.has(`${c},${r}`);
        ctx.fillStyle = isP ? theme.path : theme.buildable;
        ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
        ctx.strokeStyle = theme.grid;
        ctx.lineWidth = 0.5;
        ctx.strokeRect(c * CELL, r * CELL, CELL, CELL);
      }
    }

    // Path dots
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < waypoints.length; i += 3) {
      const wp = waypoints[i];
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Buildable highlight
    if (s.placingTower) {
      ctx.fillStyle = 'rgba(56,138,221,.18)';
      for (let r = 0; r < ROWS_COUNT; r++) {
        for (let c = 0; c < COLS_COUNT; c++) {
          if (!pathSet.has(`${c},${r}`) && !s.towers.find(t => t.c === c && t.r === r)) {
            ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2);
          }
        }
      }
    }

    // Towers
    for (const t of s.towers) {
      const x = t.c * CELL;
      const y = t.r * CELL;

      if (t.level > 0) {
        ctx.fillStyle = t.level >= 4 ? 'rgba(239,159,39,.3)' : 'rgba(56,138,221,.2)';
        ctx.fillRect(x, y, CELL, CELL);
      }

      const img = loadImage(t.def.image);
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, x + 2, y + 2, CELL - 4, CELL - 4);
      } else {
        ctx.fillStyle = t.color + 'cc';
        ctx.beginPath();
        ctx.roundRect(x + 5, y + 5, CELL - 10, CELL - 10, 5);
        ctx.fill();
        ctx.font = `${Math.round(CELL * 0.45)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(t.icon, x + CELL / 2, y + CELL / 2 + 1);
      }

      if (t.level > 0) {
        ctx.fillStyle = '#EF9F27';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';
        ctx.fillText(`Lv${t.level}`, x + CELL - 3, y + 2);
      }

      if (s.selected === t) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1.5, y + 1.5, CELL - 3, CELL - 3);
        ctx.strokeStyle = t.color + '88';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(x + CELL / 2, y + CELL / 2, towerRangePixels(t), 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (t.support) {
        ctx.strokeStyle = t.color + '33';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x + CELL / 2, y + CELL / 2, towerRangePixels(t), 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Particles
    for (const p of s.particles) {
      if (p.type === 'laser') {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life * 3);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.tx || p.x, p.ty || p.y);
        ctx.stroke();
        ctx.restore();
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 4;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Projectiles
    for (const p of s.projectiles) {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Enemies
    for (const e of s.enemies) {
      const isFrozen = e.effects.freeze > 0;
      const isStunned = e.effects.stun > 0;

      ctx.save();
      if (isFrozen) {
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#85B7EB';
      }

      const size = e.def.size;
      const img = loadImage(e.def.image);
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, e.x - size, e.y - size, size * 2, size * 2);
      } else {
        ctx.fillStyle = isFrozen ? '#85B7EB' : isStunned ? '#EF9F27' : e.def.color;
        ctx.beginPath();
        if (e.def.boss) {
          ctx.rect(e.x - size, e.y - size, size * 2, size * 2);
        } else if (e.def.flying) {
          ctx.moveTo(e.x, e.y - size * 1.1);
          ctx.lineTo(e.x + size, e.y + size * 0.9);
          ctx.lineTo(e.x - size, e.y + size * 0.9);
          ctx.closePath();
        } else {
          ctx.arc(e.x, e.y, size, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.restore();

      // HP bar
      const bw = Math.max(size * 2.5, 18);
      const bx = e.x - bw / 2;
      const by = e.y - size - 10;
      ctx.fillStyle = 'rgba(0,0,0,.7)';
      ctx.fillRect(bx, by, bw, 5);
      const hp = Math.max(0, e.hp / e.maxHp);
      ctx.fillStyle = hp > 0.5 ? '#4CAF50' : hp > 0.25 ? '#FF9800' : '#F44336';
      ctx.fillRect(bx, by, bw * hp, 5);

      if (e.shield > 0 && e.maxShield > 0) {
        ctx.fillStyle = 'rgba(0,0,0,.7)';
        ctx.fillRect(bx, by - 6, bw, 4);
        ctx.fillStyle = '#7F77DD';
        ctx.fillRect(bx, by - 6, bw * (e.shield / e.maxShield), 4);
      }

      if (e.def.boss) {
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOSS', e.x, e.y);
      }

      if (e.def.flying) {
        ctx.fillStyle = 'rgba(255,255,255,.7)';
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText('✈', e.x, e.y - size - 12);
      }

      if (e.effects.slow > 0 && !isFrozen) {
        ctx.fillStyle = '#85B7EB';
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('❄', e.x, e.y + size + 2);
      }
    }

    // Start/End markers
    if (waypoints.length > 0) {
      const sp = waypoints[0];
      ctx.fillStyle = '#4CAF50';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('▶ START', sp.x, sp.y - CELL * 0.7);

      const ep = waypoints[waypoints.length - 1];
      ctx.fillStyle = '#e94560';
      ctx.fillText('◆ ZIEL', ep.x, ep.y - CELL * 0.7);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      const wrap = canvas!.parentElement;
      if (!wrap) return;
      canvas!.width = wrap.clientWidth;
      canvas!.height = wrap.clientHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function loop(ts: number) {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = Math.min((ts - lastTsRef.current) / 1000, 0.05);
      lastTsRef.current = ts;

      const s = stateRef.current;
      const waypoints = getWaypoints(s.currentLevel);
      const cw = canvas!.width;
      const ch = canvas!.height;

      if (!s.paused && !s.gameOver && !s.gameWon) {
        updateTowers(s, dt, waypoints);
        updateProjectiles(s, dt);
        const result = updateEnemies(s, dt, waypoints, cw, ch);
        updateParticles(s, dt);

        if (result === 'gameover') onGameOver();
        else if (result === 'levelcomplete') onLevelComplete();
        else if (result === 'wavecomplete') onWaveComplete();

        onStateChange({ ...s });
      }

      draw(ctx!, cw, ch);
      animRef.current = requestAnimationFrame(loop);
    }

    animRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [draw, onStateChange, onGameOver, onLevelComplete, onWaveComplete]);

  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const c = Math.floor(px / CELL);
    const r = Math.floor(py / CELL);
    const s = stateRef.current;

    if (s.placingTower) {
      if (placeTower(s, s.placingTower, c, r)) {
        onStateChange({ ...s });
      }
    } else {
      const t = s.towers.find(tw => tw.c === c && tw.r === r);
      if (t) {
        s.selected = t;
        s.placingTower = null;
        onStateChange({ ...s });
      } else {
        s.selected = null;
        onStateChange({ ...s });
      }
    }
  }, [onStateChange]);

  const handleContextMenu = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const s = stateRef.current;
    s.placingTower = null;
    onStateChange({ ...s });
  }, [onStateChange]);

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      className="block cursor-crosshair w-full h-full"
    />
  );
}

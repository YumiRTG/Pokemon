import { useState } from 'react';
import type { GameState } from '../game/types';
import { TOWER_DEFS, ABILITIES } from '../game/constants';
import { upgradeTower, sellTower } from '../game/engine';
import { Sword, Shield, Zap, Target, Crosshair, Sparkles, Lock, Star, TrendingUp, RotateCcw, DollarSign } from 'lucide-react';

interface Props {
  state: GameState;
  onStateChange: (state: GameState) => void;
  onStartWave: () => void;
  onUseAbility: (id: string) => void;
}

const towerIcons: Record<string, React.ReactNode> = {
  mg: <Crosshair className="w-5 h-5" />,
  sniper: <Target className="w-5 h-5" />,
  rocket: <Zap className="w-5 h-5" />,
  frost: <Sparkles className="w-5 h-5" />,
  tesla: <Zap className="w-5 h-5" />,
  poison: <Sword className="w-5 h-5" />,
  laser: <Target className="w-5 h-5" />,
  support: <Shield className="w-5 h-5" />,
};

export default function GameSidebar({ state, onStateChange, onStartWave, onUseAbility }: Props) {
  const [tab, setTab] = useState<'towers' | 'abilities'>('towers');

  const handleSelectTower = (towerId: string) => {
    if (!state.unlockedTowers.includes(towerId)) return;
    state.placingTower = state.placingTower === towerId ? null : towerId;
    state.selected = null;
    onStateChange({ ...state });
  };

  const handleUpgrade = () => {
    if (!state.selected) return;
    if (upgradeTower(state, state.selected)) {
      onStateChange({ ...state });
    }
  };

  const handleSell = () => {
    if (!state.selected) return;
    sellTower(state, state.selected);
    onStateChange({ ...state });
  };

  const selectedTower = state.selected;

  return (
    <div className="w-56 min-w-56 bg-[#1a1f2e] border-r border-[#2a3a5a] flex flex-col h-full text-gray-200 overflow-y-auto">
      {/* Level Info */}
      <div className="p-3 border-b border-[#2a3a5a]">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-white">Level {state.currentLevel}</span>
          <span className="text-xs text-gray-400">Welle {state.wave}/{state.maxWave}</span>
        </div>
        <div className="mt-1 flex gap-2 text-xs">
          <span className="text-yellow-400 flex items-center gap-1">
            <DollarSign className="w-3 h-3" />{state.gold}
          </span>
          <span className="text-red-400 flex items-center gap-1">
            <Shield className="w-3 h-3" />{state.lives}
          </span>
          <span className="text-blue-400 flex items-center gap-1">
            <Star className="w-3 h-3" />{state.xp}
          </span>
        </div>
      </div>

      {/* Wave Button */}
      <div className="p-2 border-b border-[#2a3a5a]">
        <button
          onClick={onStartWave}
          disabled={state.waveActive || state.gameOver || state.gameWon}
          className={`w-full py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
            state.waveActive
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
              : state.gameOver || state.gameWon
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white active:scale-95'
          }`}
        >
          {state.waveActive ? '⏳ Welle läuft...' : state.gameOver ? 'Game Over' : state.gameWon ? 'Geschafft!' : '▶ Welle starten'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#2a3a5a]">
        <button
          onClick={() => setTab('towers')}
          className={`flex-1 py-2 text-xs font-semibold transition-colors ${
            tab === 'towers' ? 'bg-[#2a3a5a] text-white' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Türme
        </button>
        <button
          onClick={() => setTab('abilities')}
          className={`flex-1 py-2 text-xs font-semibold transition-colors ${
            tab === 'abilities' ? 'bg-[#2a3a5a] text-white' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Fähigkeiten
        </button>
      </div>

      {/* Tower List */}
      {tab === 'towers' && (
        <div className="flex-1 p-2 space-y-1">
          {TOWER_DEFS.map(td => {
            const isUnlocked = state.unlockedTowers.includes(td.id);
            const isSelected = state.placingTower === td.id;
            const canAfford = state.gold >= td.cost;

            return (
              <button
                key={td.id}
                onClick={() => isUnlocked && handleSelectTower(td.id)}
                disabled={!isUnlocked || (!isSelected && !canAfford)}
                className={`w-full flex items-center gap-2 p-2 rounded-lg border transition-all text-left ${
                  isSelected
                    ? 'bg-[#2a1a3e] border-pink-500 text-white'
                    : isUnlocked && canAfford
                    ? 'bg-[#1e2a4a] border-[#2a3a5a] hover:border-blue-500 hover:bg-[#253555] text-gray-200'
                    : isUnlocked
                    ? 'bg-[#1e2a4a] border-[#2a3a5a] opacity-60 text-gray-400'
                    : 'bg-[#151a2a] border-[#1a2030] opacity-40 text-gray-500 cursor-not-allowed'
                }`}
              >
                <div className={`w-8 h-8 rounded-md flex items-center justify-center text-sm ${
                  isUnlocked ? 'bg-[#2a3a5a]' : 'bg-[#1a2030]'
                }`}>
                  {isUnlocked ? towerIcons[td.id] || td.icon : <Lock className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate">{td.name}</div>
                  <div className={`text-[10px] flex items-center gap-1 ${canAfford ? 'text-yellow-400' : 'text-red-400'}`}>
                    <DollarSign className="w-3 h-3" />{td.cost}
                  </div>
                </div>
                {!isUnlocked && (
                  <span className="text-[9px] text-gray-500">Lv{td.unlockLevel}</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Abilities */}
      {tab === 'abilities' && (
        <div className="flex-1 p-2 space-y-2">
          {ABILITIES.map(a => {
            const cd = state.abilityCDs[a.id] || 0;
            const canAfford = state.gold >= a.cost;
            return (
              <button
                key={a.id}
                onClick={() => cd <= 0 && canAfford && onUseAbility(a.id)}
                disabled={cd > 0 || !canAfford}
                className={`w-full flex flex-col items-center p-2 rounded-lg border transition-all relative ${
                  cd > 0 || !canAfford
                    ? 'bg-[#1a2030] border-[#2a3a5a] opacity-50 cursor-not-allowed'
                    : 'bg-[#1e2a4a] border-[#2a3a5a] hover:border-blue-500 hover:bg-[#253555]'
                }`}
              >
                {cd > 0 && (
                  <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{Math.ceil(cd)}</span>
                  </div>
                )}
                <span className="text-xl mb-1">{a.icon}</span>
                <span className="text-[10px] font-semibold">{a.name}</span>
                <span className="text-[9px] text-yellow-400 flex items-center gap-0.5">
                  <DollarSign className="w-2.5 h-2.5" />{a.cost}
                </span>
                <span className="text-[8px] text-gray-500 mt-0.5">{a.desc}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Tower Info Panel */}
      {selectedTower && (
        <div className="p-3 border-t border-[#2a3a5a] bg-[#1e2538]">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{selectedTower.def.icon}</span>
            <div>
              <div className="text-sm font-bold text-white">{selectedTower.def.name}</div>
              <div className="text-[10px] text-gray-400">Level {selectedTower.level}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1 text-[10px] text-gray-300 mb-2">
            <div className="flex items-center gap-1">
              <Sword className="w-3 h-3 text-red-400" />
              <span>DMG: {selectedTower.damage}</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-blue-400" />
              <span>Rate: {selectedTower.rate.toFixed(1)}/s</span>
            </div>
            <div className="flex items-center gap-1">
              <Crosshair className="w-3 h-3 text-green-400" />
              <span>Reichw: {selectedTower.range.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Target className="w-3 h-3 text-yellow-400" />
              <span>Kills: {selectedTower.kills}</span>
            </div>
          </div>

          {/* Special properties */}
          <div className="flex flex-wrap gap-1 mb-2">
            {selectedTower.slow > 0 && (
              <span className="text-[9px] bg-blue-900/50 text-blue-300 px-1.5 py-0.5 rounded">Kälte {Math.round(selectedTower.slow * 100)}%</span>
            )}
            {selectedTower.freeze > 0 && (
              <span className="text-[9px] bg-cyan-900/50 text-cyan-300 px-1.5 py-0.5 rounded">Eis {selectedTower.freeze}s</span>
            )}
            {selectedTower.chain > 0 && (
              <span className="text-[9px] bg-yellow-900/50 text-yellow-300 px-1.5 py-0.5 rounded">Kette x{selectedTower.chain}</span>
            )}
            {selectedTower.dot > 0 && (
              <span className="text-[9px] bg-green-900/50 text-green-300 px-1.5 py-0.5 rounded">Gift {selectedTower.dot}/s</span>
            )}
            {selectedTower.splash > 0 && (
              <span className="text-[9px] bg-orange-900/50 text-orange-300 px-1.5 py-0.5 rounded">Splash {selectedTower.splash}</span>
            )}
            {selectedTower.stun > 0 && (
              <span className="text-[9px] bg-purple-900/50 text-purple-300 px-1.5 py-0.5 rounded">Stun {selectedTower.stun}s</span>
            )}
            {selectedTower.crit > 0 && (
              <span className="text-[9px] bg-red-900/50 text-red-300 px-1.5 py-0.5 rounded">Krit {Math.round(selectedTower.crit * 100)}%</span>
            )}
            {selectedTower.pierce && (
              <span className="text-[9px] bg-pink-900/50 text-pink-300 px-1.5 py-0.5 rounded">Durchdring</span>
            )}
          </div>

          {/* Upgrade Button */}
          {selectedTower.level < selectedTower.def.upgrades.length && (
            <button
              onClick={handleUpgrade}
              disabled={state.gold < selectedTower.def.upgrades[selectedTower.level].c}
              className={`w-full py-1.5 px-2 rounded-md text-xs font-semibold mb-1 transition-all flex items-center justify-center gap-1 ${
                state.gold >= selectedTower.def.upgrades[selectedTower.level].c
                  ? 'bg-emerald-700 hover:bg-emerald-600 text-emerald-100 active:scale-95'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              <TrendingUp className="w-3 h-3" />
              {selectedTower.def.upgrades[selectedTower.level].n}
              <span className="text-yellow-400 flex items-center gap-0.5 ml-1">
                <DollarSign className="w-3 h-3" />
                {selectedTower.def.upgrades[selectedTower.level].c}
              </span>
            </button>
          )}

          {selectedTower.level >= selectedTower.def.upgrades.length && (
            <div className="text-[10px] text-emerald-400 mb-1 text-center">✓ Max Level erreicht</div>
          )}

          {/* Sell Button */}
          <button
            onClick={handleSell}
            className="w-full py-1.5 px-2 rounded-md text-xs font-semibold bg-red-900/50 hover:bg-red-800/50 text-red-300 transition-all flex items-center justify-center gap-1 active:scale-95"
          >
            <RotateCcw className="w-3 h-3" />
            Verkaufen
            <span className="text-yellow-400 flex items-center gap-0.5 ml-1">
              <DollarSign className="w-3 h-3" />
              {Math.floor(selectedTower.def.cost * 0.6 + selectedTower.level * 15)}
            </span>
          </button>
        </div>
      )}

      {!selectedTower && (
        <div className="p-3 border-t border-[#2a3a5a] text-gray-500 text-[11px] text-center">
          <p>Wähle einen Turm zum Platzieren</p>
          <p className="mt-1">oder klicke einen platzierten Turm für Details</p>
          <p className="mt-1 text-gray-600">Rechtsklick = Abbrechen</p>
        </div>
      )}
    </div>
  );
}

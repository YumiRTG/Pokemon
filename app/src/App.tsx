import { useState, useCallback, useRef } from 'react';
import type { GameScreen, GameState } from './game/types';
import { createInitialState, buildWave, useAbility } from './game/engine';
import MainMenu from './components/MainMenu';
import LevelSelect from './components/LevelSelect';
import GameCanvas from './components/GameCanvas';
import GameSidebar from './components/GameSidebar';
import GameOverScreen from './components/GameOverScreen';
import Tutorial from './components/Tutorial';
import { Pause, Play, Gauge, Home, RotateCcw } from 'lucide-react';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('td_save');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        return {
          ...createInitialState(1),
          unlockedLevels: data.unlockedLevels || [1],
          totalScore: data.totalScore || 0,
          xp: data.xp || 0,
        };
      } catch { /* ignore */ }
    }
    return createInitialState(1);
  });

  const stateRef = useRef(gameState);
  stateRef.current = gameState;

  // Save progress
  const saveProgress = useCallback((state: GameState) => {
    localStorage.setItem('td_save', JSON.stringify({
      unlockedLevels: state.unlockedLevels,
      totalScore: state.totalScore,
      xp: state.xp,
    }));
  }, []);

  // Start a level
  const startLevel = useCallback((levelId: number) => {
    const newState = createInitialState(levelId, stateRef.current);
    setGameState(newState);
    setScreen('playing');
  }, []);

  // Start wave
  const startWave = useCallback(() => {
    const s = { ...stateRef.current };
    if (s.waveActive || s.gameOver || s.gameWon) return;
    if (s.wave >= s.maxWave) return;

    s.wave++;
    s.waveActive = true;
    s.spawnQueue = buildWave(s, s.wave - 1);
    s.spawnTimer = 0;
    setGameState(s);
  }, []);

  // Use ability
  const handleUseAbility = useCallback((abilityId: string) => {
    const s = { ...stateRef.current };
    const canvas = document.querySelector('canvas');
    if (canvas) {
      useAbility(s, abilityId, canvas.width, canvas.height);
      setGameState(s);
    }
  }, []);

  // Game events
  const handleGameOver = useCallback(() => {
    saveProgress(stateRef.current);
  }, [saveProgress]);

  const handleLevelComplete = useCallback(() => {
    const s = { ...stateRef.current };
    // Unlock next level
    const nextLevel = s.currentLevel + 1;
    if (nextLevel <= 10 && !s.unlockedLevels.includes(nextLevel)) {
      s.unlockedLevels = [...s.unlockedLevels, nextLevel];
    }
    saveProgress(s);
    setGameState(s);
  }, [saveProgress]);

  const handleWaveComplete = useCallback(() => {
    setGameState({ ...stateRef.current });
  }, []);

  // State change from canvas
  const handleStateChange = useCallback((newState: GameState) => {
    setGameState(newState);
  }, []);

  // Toggle pause
  const togglePause = useCallback(() => {
    const s = { ...stateRef.current };
    s.paused = !s.paused;
    setGameState(s);
  }, []);

  // Speed control
  const setSpeed = useCallback((speed: number) => {
    const s = { ...stateRef.current };
    s.speed = speed;
    setGameState(s);
  }, []);

  // Restart current level
  const restartLevel = useCallback(() => {
    const newState = createInitialState(stateRef.current.currentLevel, stateRef.current);
    setGameState(newState);
  }, []);

  // ===== RENDER =====

  if (screen === 'menu') {
    return (
      <MainMenu
        totalScore={gameState.totalScore}
        onPlay={() => setScreen('levelSelect')}
        onTutorial={() => setScreen('tutorial')}
      />
    );
  }

  if (screen === 'tutorial') {
    return <Tutorial onBack={() => setScreen('menu')} />;
  }

  if (screen === 'levelSelect') {
    return (
      <LevelSelect
        unlockedLevels={gameState.unlockedLevels}
        totalScore={gameState.totalScore}
        onSelectLevel={startLevel}
        onBack={() => setScreen('menu')}
      />
    );
  }

  if (screen === 'playing' || screen === 'gameOver' || screen === 'levelComplete') {
    const isGameOver = gameState.gameOver;
    const isGameWon = gameState.gameWon;

    return (
      <div className="h-screen w-screen flex bg-[#0d1117] overflow-hidden">
        {/* Sidebar */}
        <GameSidebar
          state={gameState}
          onStateChange={handleStateChange}
          onStartWave={startWave}
          onUseAbility={handleUseAbility}
        />

        {/* Main game area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <div className="h-10 bg-[#1a1f2e] border-b border-[#2a3a5a] flex items-center px-3 gap-4 shrink-0">
            <button
              onClick={() => setScreen('levelSelect')}
              className="p-1.5 rounded-md bg-[#2a3a5a] hover:bg-[#3a4a6a] text-gray-300 transition-all"
              title="Zurück zur Levelauswahl"
            >
              <Home className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1 text-xs">
              <Gauge className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-500">Speed:</span>
              {[1, 2, 4].map(spd => (
                <button
                  key={spd}
                  onClick={() => setSpeed(spd)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                    gameState.speed === spd
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#2a3a5a] text-gray-400 hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={togglePause}
                className="p-1.5 rounded-md bg-[#2a3a5a] hover:bg-[#3a4a6a] text-gray-300 transition-all"
                title={gameState.paused ? 'Weiter' : 'Pause'}
              >
                {gameState.paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>

              <button
                onClick={restartLevel}
                className="p-1.5 rounded-md bg-[#2a3a5a] hover:bg-[#3a4a6a] text-gray-300 transition-all"
                title="Level neu starten"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 relative min-h-0">
            <GameCanvas
              state={gameState}
              onStateChange={handleStateChange}
              onGameOver={handleGameOver}
              onLevelComplete={handleLevelComplete}
              onWaveComplete={handleWaveComplete}
            />

            {/* Pause overlay */}
            {gameState.paused && !isGameOver && !isGameWon && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-40">
                <div className="bg-[#161b22] border border-[#2a3a5a] rounded-2xl p-8 text-center">
                  <Pause className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                  <h2 className="text-xl font-bold text-white mb-4">Pause</h2>
                  <button
                    onClick={togglePause}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-all active:scale-95"
                  >
                    Weiter
                  </button>
                </div>
              </div>
            )}

            {/* Game Over overlay */}
            {isGameOver && (
              <GameOverScreen
                wave={gameState.wave}
                kills={gameState.stats.kills}
                goldEarned={gameState.stats.goldEarned}
                score={gameState.totalScore}
                won={false}
                onRestart={restartLevel}
                onMenu={() => setScreen('levelSelect')}
              />
            )}

            {/* Level Complete overlay */}
            {isGameWon && (
              <GameOverScreen
                wave={gameState.wave}
                kills={gameState.stats.kills}
                goldEarned={gameState.stats.goldEarned}
                score={gameState.totalScore}
                won={true}
                onRestart={restartLevel}
                onMenu={() => setScreen('levelSelect')}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}

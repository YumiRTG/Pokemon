import { ArrowLeft, Lock, Star, MapPin, Swords, Shield, DollarSign } from 'lucide-react';
import { LEVELS } from '../game/constants';

interface Props {
  unlockedLevels: number[];
  totalScore: number;
  onSelectLevel: (levelId: number) => void;
  onBack: () => void;
}

const themeColors: Record<string, { bg: string; border: string; icon: string }> = {
  grass: { bg: 'from-green-900/40 to-green-800/20', border: 'border-green-700/50', icon: 'text-green-400' },
  desert: { bg: 'from-yellow-900/40 to-yellow-800/20', border: 'border-yellow-700/50', icon: 'text-yellow-400' },
  snow: { bg: 'from-blue-900/40 to-blue-800/20', border: 'border-blue-700/50', icon: 'text-blue-400' },
  volcano: { bg: 'from-red-900/40 to-red-800/20', border: 'border-red-700/50', icon: 'text-red-400' },
  forest: { bg: 'from-emerald-900/40 to-emerald-800/20', border: 'border-emerald-700/50', icon: 'text-emerald-400' },
};

export default function LevelSelect({ unlockedLevels, totalScore, onSelectLevel, onBack }: Props) {
  return (
    <div className="min-h-screen bg-[#0d1117] p-4">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-[#1e2538] hover:bg-[#2a3a5a] text-gray-300 transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">Level Auswahl</h1>
            <p className="text-gray-400 text-sm">Wähle ein Level zum Spielen</p>
          </div>
          <div className="ml-auto flex items-center gap-2 bg-[#161b22] border border-[#2a3a5a] rounded-lg px-3 py-1.5">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 font-bold">{totalScore.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Level Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {LEVELS.map(level => {
          const isUnlocked = unlockedLevels.includes(level.id);
          const theme = themeColors[level.mapTheme] || themeColors.grass;
          const levelNum = level.id;

          return (
            <button
              key={level.id}
              onClick={() => isUnlocked && onSelectLevel(level.id)}
              disabled={!isUnlocked}
              className={`relative rounded-xl border-2 p-4 transition-all text-left ${
                isUnlocked
                  ? `${theme.border} bg-gradient-to-br ${theme.bg} hover:scale-105 active:scale-95 cursor-pointer`
                  : 'border-gray-800 bg-[#111620] opacity-50 cursor-not-allowed'
              }`}
            >
              {!isUnlocked && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <Lock className="w-8 h-8 text-gray-600" />
                </div>
              )}

              <div className={`text-xs font-bold mb-1 ${isUnlocked ? 'text-gray-400' : 'text-gray-600'}`}>
                Level {levelNum}
              </div>

              <div className={`text-sm font-bold mb-2 truncate ${isUnlocked ? 'text-white' : 'text-gray-600'}`}>
                {level.name}
              </div>

              <div className={`flex items-center gap-1 mb-1 ${isUnlocked ? theme.icon : 'text-gray-600'}`}>
                <MapPin className="w-3 h-3" />
                <span className="text-[10px]">{level.waves.length} Wellen</span>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-gray-500">
                <span className="flex items-center gap-0.5">
                  <DollarSign className="w-3 h-3 text-yellow-500" />
                  {level.startingGold}
                </span>
                <span className="flex items-center gap-0.5">
                  <Shield className="w-3 h-3 text-red-400" />
                  {level.startingLives}
                </span>
              </div>

              <div className="mt-2 text-[10px] text-gray-500 truncate">
                {level.description}
              </div>

              {isUnlocked && (
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center">
                  <Swords className="w-3 h-3 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

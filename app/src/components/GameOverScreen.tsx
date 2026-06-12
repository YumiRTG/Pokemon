import { RotateCcw, Home, Skull, Target, DollarSign, TrendingUp } from 'lucide-react';

interface Props {
  wave: number;
  kills: number;
  goldEarned: number;
  score: number;
  won: boolean;
  onRestart: () => void;
  onMenu: () => void;
}

export default function GameOverScreen({ wave, kills, goldEarned, score, won, onRestart, onMenu }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-[#161b22] border border-[#2a3a5a] rounded-2xl p-8 max-w-sm w-full mx-4 text-center">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
          won ? 'bg-emerald-900/50' : 'bg-red-900/50'
        }`}>
          {won ? (
            <Target className="w-8 h-8 text-emerald-400" />
          ) : (
            <Skull className="w-8 h-8 text-red-400" />
          )}
        </div>

        {/* Title */}
        <h2 className={`text-2xl font-bold mb-2 ${won ? 'text-emerald-400' : 'text-red-400'}`}>
          {won ? 'Level Geschafft!' : 'Game Over'}
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          {won ? 'Hervorragende Leistung!' : 'Die Horden haben durchgebrochen...'}
        </p>

        {/* Stats */}
        <div className="bg-[#0d1117] rounded-xl p-4 mb-6 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Welle
            </span>
            <span className="text-white font-semibold">{wave}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 flex items-center gap-2">
              <Target className="w-4 h-4" /> Kills
            </span>
            <span className="text-white font-semibold">{kills}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 flex items-center gap-2">
              <DollarSign className="w-4 h-4" /> Gold verdient
            </span>
            <span className="text-yellow-400 font-semibold">{goldEarned}</span>
          </div>
          <div className="border-t border-[#2a3a5a] pt-2 flex items-center justify-between text-sm">
            <span className="text-gray-300 font-semibold">Punkte</span>
            <span className="text-yellow-400 font-bold text-lg">{score.toLocaleString()}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-2">
          <button
            onClick={onRestart}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {won ? 'Nochmal spielen' : 'Erneut versuchen'}
          </button>
          <button
            onClick={onMenu}
            className="w-full py-3 px-4 bg-[#1e2538] hover:bg-[#2a3a5a] text-gray-300 font-semibold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 border border-[#2a3a5a]"
          >
            <Home className="w-4 h-4" />
            Hauptmenü
          </button>
        </div>
      </div>
    </div>
  );
}

import { Shield, Swords, BookOpen, Trophy } from 'lucide-react';

interface Props {
  totalScore: number;
  onPlay: () => void;
  onTutorial: () => void;
}

export default function MainMenu({ totalScore, onPlay, onTutorial }: Props) {
  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d1117] via-[#161b22] to-[#0d1117]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative z-10 text-center max-w-lg mx-auto px-4">
        {/* Logo area */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-blue-400" />
            <Swords className="w-10 h-10 text-red-400" />
          </div>
          <h1 className="text-5xl font-black text-white tracking-tight mb-2">
            Tower Defense
          </h1>
          <p className="text-gray-400 text-lg">Verteide dein Reich gegen die Horden</p>
        </div>

        {/* Stats */}
        {totalScore > 0 && (
          <div className="mb-6 bg-[#161b22] border border-[#2a3a5a] rounded-xl p-4 flex items-center justify-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-gray-300">Gesamtpunktzahl:</span>
            <span className="text-yellow-400 font-bold text-xl">{totalScore.toLocaleString()}</span>
          </div>
        )}

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={onPlay}
            className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg rounded-xl transition-all active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-blue-900/30"
          >
            <Swords className="w-6 h-6" />
            Spiel starten
          </button>

          <button
            onClick={onTutorial}
            className="w-full py-3 px-6 bg-[#1e2538] hover:bg-[#2a3a5a] text-gray-300 font-semibold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-3 border border-[#2a3a5a]"
          >
            <BookOpen className="w-5 h-5" />
            Anleitung
          </button>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-3">
          <div className="bg-[#161b22] border border-[#2a3a5a] rounded-lg p-3">
            <div className="text-2xl mb-1">🏰</div>
            <div className="text-xs font-semibold text-gray-300">10 Level</div>
            <div className="text-[10px] text-gray-500">Steigende Herausforderung</div>
          </div>
          <div className="bg-[#161b22] border border-[#2a3a5a] rounded-lg p-3">
            <div className="text-2xl mb-1">⚔️</div>
            <div className="text-xs font-semibold text-gray-300">8 Türme</div>
            <div className="text-[10px] text-gray-500">Mit Freischaltung</div>
          </div>
          <div className="bg-[#161b22] border border-[#2a3a5a] rounded-lg p-3">
            <div className="text-2xl mb-1">👹</div>
            <div className="text-xs font-semibold text-gray-300">7 Gegner</div>
            <div className="text-[10px] text-gray-500">Unterschiedliche Typen</div>
          </div>
        </div>
      </div>
    </div>
  );
}

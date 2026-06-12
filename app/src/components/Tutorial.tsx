import { ArrowLeft, MousePointer, Zap, Shield, Swords, TrendingUp, Star } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export default function Tutorial({ onBack }: Props) {
  return (
    <div className="min-h-screen bg-[#0d1117] p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-[#1e2538] hover:bg-[#2a3a5a] text-gray-300 transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-white">Anleitung</h1>
        </div>

        <div className="space-y-4">
          {/* Basics */}
          <div className="bg-[#161b22] border border-[#2a3a5a] rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <MousePointer className="w-6 h-6 text-blue-400" />
              <h2 className="text-lg font-bold text-white">Grundsteuerung</h2>
            </div>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">1.</span>
                Wähle einen Turm aus der linken Seitenleiste
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">2.</span>
                Klicke auf ein grünes Feld, um den Turm zu platzieren
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">3.</span>
                Klicke auf "Welle starten", um die Gegner zu rufen
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">4.</span>
                Rechtsklick bricht die Turmplatzierung ab
              </li>
            </ul>
          </div>

          {/* Towers */}
          <div className="bg-[#161b22] border border-[#2a3a5a] rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Swords className="w-6 h-6 text-red-400" />
              <h2 className="text-lg font-bold text-white">Turm-Typen</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { name: 'MG-Turm', desc: 'Hohe Feuerrate, geringer Schaden', color: 'text-blue-400' },
                { name: 'Sniper', desc: 'Sehr hoher Schaden, große Reichweite', color: 'text-green-400' },
                { name: 'Raketenwerfer', desc: 'Flächenschaden gegen Gruppen', color: 'text-orange-400' },
                { name: 'Frostturm', desc: 'Verlangsamt Gegner', color: 'text-cyan-400' },
                { name: 'Tesla-Turm', desc: 'Kettenschaden durch Blitze', color: 'text-yellow-400' },
                { name: 'Gift-Turm', desc: 'Schaden über Zeit', color: 'text-emerald-400' },
                { name: 'Laser-Turm', desc: 'Dauerhafter Strahl, hoher DPS', color: 'text-pink-400' },
                { name: 'Support', desc: 'Verstärkt benachbarte Türme', color: 'text-purple-400' },
              ].map(t => (
                <div key={t.name} className="bg-[#0d1117] rounded-lg p-3">
                  <div className={`font-semibold text-sm ${t.color}`}>{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Enemies */}
          <div className="bg-[#161b22] border border-[#2a3a5a] rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-6 h-6 text-purple-400" />
              <h2 className="text-lg font-bold text-white">Gegner-Typen</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { name: 'Goblin', desc: 'Standard-Gegner', color: 'text-green-400' },
                { name: 'Fuchs', desc: 'Sehr schnell, wenig HP', color: 'text-orange-400' },
                { name: 'Ritter', desc: 'Langsam, schwer gepanzert', color: 'text-gray-400' },
                { name: 'Drache', desc: 'Fliegend, ignoriert Pfad', color: 'text-red-400' },
                { name: 'Troll', desc: 'Regeneriert HP', color: 'text-emerald-400' },
                { name: 'Paladin', desc: 'Hat magisches Schild', color: 'text-purple-400' },
                { name: 'Dämonenlord', desc: 'Boss - sehr stark!', color: 'text-red-500' },
              ].map(e => (
                <div key={e.name} className="bg-[#0d1117] rounded-lg p-3">
                  <div className={`font-semibold text-sm ${e.color}`}>{e.name}</div>
                  <div className="text-gray-500 text-xs">{e.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Upgrades & Abilities */}
          <div className="bg-[#161b22] border border-[#2a3a5a] rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">Upgrades & Fähigkeiten</h2>
            </div>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
                Jeder Turm kann bis zu 5 Mal verbessert werden
              </li>
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
                Klicke einen platzierten Turm an, um Upgrades zu sehen
              </li>
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
                Fähigkeiten: Luftangriff, EMP, Zeitverlangsamung
              </li>
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
                Türme können verkauft werden (60% Rückerstattung)
              </li>
            </ul>
          </div>

          {/* Progression */}
          <div className="bg-[#161b22] border border-[#2a3a5a] rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Star className="w-6 h-6 text-yellow-400" />
              <h2 className="text-lg font-bold text-white">Fortschritt</h2>
            </div>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-yellow-400 font-bold">1.</span>
                Schließe Level ab, um neue freizuschalten
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-400 font-bold">2.</span>
                Neue Türme werden mit Level-Fortschritt freigeschaltet
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-400 font-bold">3.</span>
                Sammle Punkte durch verbleibende Leben und Gold
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-400 font-bold">4.</span>
                Jede Welle bringt stärkere Gegner
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

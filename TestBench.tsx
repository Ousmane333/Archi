
import React from 'react';

export const TestBench: React.FC = () => {
  return (
    <div className="bg-slate-950 text-white p-12 rounded-[3rem] shadow-2xl border border-white/10 relative overflow-hidden mt-24">
      <div className="absolute top-0 right-0 p-12 opacity-5">
        <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
      </div>

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-white text-[10px] font-black uppercase tracking-widest mb-6">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          Module de Vérification d'Excellence
        </div>
        
        <h2 className="text-4xl font-black mb-12 tracking-tighter">Banc de Test Académique</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Section 1 */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase text-blue-400 tracking-widest">Numération (Base 2)</h4>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-sm">
              <div className="flex justify-between mb-2"><span>42 (Base 10)</span> <span className="font-mono text-blue-300">101010</span></div>
              <div className="flex justify-between mb-2"><span>128 (Base 10)</span> <span className="font-mono text-blue-300">10000000</span></div>
              <div className="flex justify-between"><span>255 (Base 10)</span> <span className="font-mono text-blue-300">11111111</span></div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase text-green-400 tracking-widest">Codage Signé (8 bits)</h4>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-sm">
              <div className="flex justify-between mb-2"><span>-1 (Cà2)</span> <span className="font-mono text-green-300">11111111</span></div>
              <div className="flex justify-between mb-2"><span>-128 (Cà2)</span> <span className="font-mono text-green-300">10000000</span></div>
              <div className="flex justify-between"><span>-5 (Cà2)</span> <span className="font-mono text-green-300">11111011</span></div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase text-purple-400 tracking-widest">Flottants (Biais 128)</h4>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-sm">
              <div className="flex justify-between mb-2"><span>13.5 (Normalisé)</span> <span className="font-mono text-purple-300">0.11011 * 2^4</span></div>
              <div className="flex justify-between mb-2"><span>0.5 (Normalisé)</span> <span className="font-mono text-purple-300">0.1 * 2^0</span></div>
              <div className="flex justify-between"><span>E-128 (si E=132)</span> <span className="font-mono text-purple-300">exp = 4</span></div>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-white/5 rounded-3xl border border-white/10">
          <p className="text-slate-400 text-xs italic">
            Ce module sert de référence pour vérifier vos calculs manuels. 
            Si vos résultats diffèrent, vérifiez bien vos retenues et vos biais de décalage.
          </p>
        </div>
      </div>
    </div>
  );
};

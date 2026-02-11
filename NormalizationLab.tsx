
import React, { useState } from 'react';
import { normalizeToZeroDotM } from '../utils/converters';

export const NormalizationLab: React.FC = () => {
  const [inputVal, setInputVal] = useState<string>('13.5');
  const result = normalizeToZeroDotM(parseFloat(inputVal) || 0);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <h3 className="text-2xl font-bold mb-4 text-slate-800">Le Labo de Normalisation</h3>
      <p className="text-slate-500 text-sm mb-8 leading-relaxed">
        Comprendre comment transformer un nombre réel en format machine. 
        On utilise ici le format d'école : <b>0.M × 2<sup>e-128</sup></b>.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Entrée Réelle</label>
            <input 
              type="number" 
              value={inputVal} 
              onChange={e => setInputVal(e.target.value)}
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-xl font-bold focus:border-blue-500 outline-none"
            />
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-white font-mono text-sm space-y-3">
            <h4 className="text-blue-400 text-xs font-bold uppercase border-b border-slate-700 pb-2">Algorithme de Normalisation</h4>
            {result.steps.map((step, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-slate-500">{i+1}.</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-2xl shadow-blue-100 relative overflow-hidden">
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
             
             <div className="relative z-10 text-center space-y-6">
                <div>
                  <span className="text-blue-200 text-[10px] font-black uppercase tracking-widest">Représentation Finale</span>
                  <div className="text-4xl font-black mt-2">0.{result.mantissa.slice(0, 8)}...</div>
                  <div className="text-xl font-bold text-blue-200 mt-1">× 2<sup>{result.exponent}</sup></div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  <div className="text-left">
                    <span className="text-blue-300 text-[10px] font-bold uppercase">Signe</span>
                    <div className="text-xl font-mono font-bold">{result.sign}</div>
                  </div>
                  <div className="text-left">
                    <span className="text-blue-300 text-[10px] font-bold uppercase">Exp (Biais 128)</span>
                    <div className="text-xl font-mono font-bold">{result.binaryExponent}</div>
                  </div>
                </div>
             </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-2xl text-xs text-amber-800 leading-relaxed italic">
            <b>Important :</b> Dans ce format spécifique (0.M), on déplace le point AVANT le premier 1 significatif. 
            C'est différent du standard IEEE (1.M) où on le place APRES le premier 1.
          </div>
        </div>
      </div>
    </div>
  );
};

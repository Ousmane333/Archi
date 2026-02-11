
import React, { useState } from 'react';
import { floatToIEEE754 } from '../utils/converters';

export const FloatingPointVisualizer: React.FC = () => {
  const [val, setVal] = useState<string>('13.5');
  const numericVal = parseFloat(val);
  const bits = floatToIEEE754(numericVal);

  const isInf = !isFinite(numericVal) && !isNaN(numericVal);
  const isNan = isNaN(numericVal);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-black rounded-full uppercase">32 Bits</div>
          <h3 className="text-2xl font-bold text-slate-800">Simple Précision</h3>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setVal('Infinity')} 
            className="px-2 py-1 bg-slate-100 hover:bg-blue-100 text-[9px] font-black rounded border border-slate-200 transition-colors uppercase"
          >
            +∞
          </button>
          <button 
            onClick={() => setVal('-Infinity')} 
            className="px-2 py-1 bg-slate-100 hover:bg-blue-100 text-[9px] font-black rounded border border-slate-200 transition-colors uppercase"
          >
            -∞
          </button>
          <button 
            onClick={() => setVal('NaN')} 
            className="px-2 py-1 bg-red-50 hover:bg-red-100 text-[9px] font-black rounded border border-red-100 text-red-600 transition-colors uppercase"
          >
            NaN
          </button>
        </div>
      </div>

      <div className="mb-8">
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-2xl font-bold text-blue-600 focus:ring-2 focus:ring-blue-500 outline-none text-center"
          placeholder="Entrez un nombre..."
        />
      </div>

      <div className="flex flex-col gap-4">
        {/* Visualisation des Bits */}
        <div className="flex flex-col sm:flex-row items-stretch gap-2">
          <div className={`w-full sm:w-20 border-2 rounded-xl p-4 flex flex-col items-center justify-center transition-colors ${isNan ? 'bg-red-50 border-red-300' : 'bg-red-100 border-red-500'}`}>
            <span className="text-red-700 font-bold text-xl">{bits.sign}</span>
            <span className="text-[10px] uppercase font-bold text-red-400">Signe</span>
          </div>
          <div className={`flex-1 border-2 rounded-xl p-4 flex flex-col items-center justify-center transition-colors ${isInf || isNan ? 'bg-green-500 border-green-600' : 'bg-green-100 border-green-500'}`}>
            <span className={`font-mono text-xl tracking-widest ${isInf || isNan ? 'text-white' : 'text-green-700'}`}>{bits.exponent}</span>
            <span className={`text-[10px] uppercase font-bold ${isInf || isNan ? 'text-green-100' : 'text-green-400'}`}>Exposant</span>
          </div>
          <div className={`flex-[3] border-2 rounded-xl p-4 flex flex-col items-center justify-center transition-colors ${isNan ? 'bg-amber-100 border-amber-500' : 'bg-blue-100 border-blue-500'}`}>
            <span className={`font-mono text-xs tracking-tighter break-all text-center ${isNan ? 'text-amber-700' : 'text-blue-700'}`}>
              {bits.mantissa}
            </span>
            <span className={`text-[10px] uppercase font-bold ${isNan ? 'text-amber-400' : 'text-blue-400'}`}>Mantisse (M)</span>
          </div>
        </div>

        {/* Explications contextuelles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className={`p-5 rounded-2xl border transition-all ${isInf || isNan ? 'bg-slate-900 text-white border-slate-800' : 'bg-slate-50 text-slate-800 border-slate-100'}`}>
            <h4 className={`font-bold mb-2 ${isInf || isNan ? 'text-blue-400' : 'text-slate-800'}`}>
              {isInf ? 'Cas : Infini' : isNan ? 'Cas : NaN (Erreur)' : "Calcul de l'Exposant"}
            </h4>
            {isInf ? (
              <p className="text-sm opacity-90">
                L'exposant est au <b>maximum (255)</b> et la mantisse est égale à <b>zéro</b>. 
                Cela représente une valeur qui dépasse la capacité de calcul.
              </p>
            ) : isNan ? (
              <p className="text-sm opacity-90">
                L'exposant est au <b>maximum (255)</b> mais la mantisse est <b>différente de zéro</b>. 
                C'est le résultat d'une opération impossible (ex: 0/0).
              </p>
            ) : (
              <p className="text-sm text-slate-600">
                Exposant binaire <b>{bits.exponent}</b> ({parseInt(bits.exponent, 2)}).
                Réel : <b>{parseInt(bits.exponent, 2)} - 128 = {parseInt(bits.exponent, 2) - 128}</b>.
              </p>
            )}
          </div>

          <div className={`p-5 rounded-2xl border transition-all ${isNan ? 'bg-red-50 border-red-100' : 'bg-blue-50 border-blue-100'}`}>
            <h4 className={`font-bold mb-2 ${isNan ? 'text-red-800' : 'text-blue-800'}`}>Résumé des cas particuliers</h4>
            <div className="space-y-2 text-[11px] leading-tight">
              <div className="flex justify-between">
                <span className="text-slate-500">Zéro :</span>
                <span className="font-mono font-bold">Exp = 0, M = 0</span>
              </div>
              <div className={`flex justify-between ${isInf ? 'text-blue-600 font-bold' : 'text-slate-500'}`}>
                <span>Infini :</span>
                <span className="font-mono">Exp = 255, M = 0</span>
              </div>
              <div className={`flex justify-between ${isNan ? 'text-red-600 font-bold' : 'text-slate-500'}`}>
                <span>NaN :</span>
                <span className="font-mono">Exp = 255, M ≠ 0</span>
              </div>
              <div className="mt-2 p-2 bg-white/50 rounded text-[9px] italic text-slate-400">
                * Exp = 255 signifie tous les bits à 1 (11111111)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

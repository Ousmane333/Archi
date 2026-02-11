
import React, { useState } from 'react';

export const KarnaughMap: React.FC = () => {
  const [vals, setVals] = useState<number[]>([0, 0, 0, 0]); // (0,0), (0,1), (1,0), (1,1)

  const toggle = (idx: number) => {
    const next = [...vals];
    next[idx] = next[idx] === 0 ? 1 : 0;
    setVals(next);
  };

  // Simplification logic for 2 variables
  const getSimplification = () => {
    const [v00, v01, v10, v11] = vals;
    if (v00 && v01 && v10 && v11) return "1 (Toujours Vrai)";
    if (!v00 && !v01 && !v10 && !v11) return "0 (Toujours Faux)";

    const terms = [];
    // Check horizontal pairs
    if (v00 && v01) terms.push("A'");
    else if (v10 && v11) terms.push("A");
    
    // Check vertical pairs
    if (v00 && v10) terms.push("B'");
    else if (v01 && v11) terms.push("B");

    // Check individual bits if not part of a pair
    if (v00 && !v01 && !v10) terms.push("A'B'");
    if (v01 && !v00 && !v11) terms.push("A'B");
    if (v10 && !v00 && !v11) terms.push("AB'");
    if (v11 && !v01 && !v10) terms.push("AB");

    return terms.length > 0 ? terms.join(' + ') : "S";
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 h-full">
      <h3 className="text-2xl font-bold mb-4 text-slate-800">Tableau de Karnaugh (2 vars)</h3>
      <p className="text-slate-500 text-sm mb-6">
        Remplissez le tableau en cliquant sur les cases. Les groupes de 1 permettent de supprimer les variables qui changent d'état.
      </p>

      <div className="flex flex-col items-center gap-8">
        <div className="relative p-8 bg-slate-50 rounded-2xl border border-slate-200">
          {/* Labels */}
          <div className="absolute left-2 top-1/2 -translate-y-1/2 font-black text-slate-400 -rotate-90">A</div>
          <div className="absolute top-2 left-1/2 -translate-x-1/2 font-black text-slate-400">B</div>
          
          <div className="grid grid-cols-3 gap-2">
            <div className="w-16 h-16 flex items-center justify-center text-xs font-bold text-slate-300 bg-white rounded-lg shadow-sm">A \ B</div>
            <div className="w-16 h-16 flex items-center justify-center font-mono font-bold text-slate-500">0</div>
            <div className="w-16 h-16 flex items-center justify-center font-mono font-bold text-slate-500">1</div>
            
            <div className="w-16 h-16 flex items-center justify-center font-mono font-bold text-slate-500">0</div>
            <button 
              onClick={() => toggle(0)} 
              className={`w-16 h-16 rounded-xl border-4 transition-all font-mono text-2xl font-black ${vals[0] ? 'bg-purple-600 border-purple-200 text-white shadow-lg scale-105' : 'bg-white border-slate-100 text-slate-300 hover:border-purple-200'}`}
            >
              {vals[0]}
            </button>
            <button 
              onClick={() => toggle(1)} 
              className={`w-16 h-16 rounded-xl border-4 transition-all font-mono text-2xl font-black ${vals[1] ? 'bg-purple-600 border-purple-200 text-white shadow-lg scale-105' : 'bg-white border-slate-100 text-slate-300 hover:border-purple-200'}`}
            >
              {vals[1]}
            </button>
            
            <div className="w-16 h-16 flex items-center justify-center font-mono font-bold text-slate-500">1</div>
            <button 
              onClick={() => toggle(2)} 
              className={`w-16 h-16 rounded-xl border-4 transition-all font-mono text-2xl font-black ${vals[2] ? 'bg-purple-600 border-purple-200 text-white shadow-lg scale-105' : 'bg-white border-slate-100 text-slate-300 hover:border-purple-200'}`}
            >
              {vals[2]}
            </button>
            <button 
              onClick={() => toggle(3)} 
              className={`w-16 h-16 rounded-xl border-4 transition-all font-mono text-2xl font-black ${vals[3] ? 'bg-purple-600 border-purple-200 text-white shadow-lg scale-105' : 'bg-white border-slate-100 text-slate-300 hover:border-purple-200'}`}
            >
              {vals[3]}
            </button>
          </div>
        </div>

        <div className="w-full bg-purple-900 text-white p-6 rounded-2xl flex flex-col items-center">
          <span className="text-purple-300 text-[10px] font-bold uppercase tracking-widest mb-2">Équation Simplifiée</span>
          <div className="text-3xl font-mono font-bold text-center">f(A,B) = {getSimplification()}</div>
        </div>
      </div>
    </div>
  );
};

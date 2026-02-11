
import React, { useState, useEffect } from 'react';

export const TruthTableGenerator: React.FC = () => {
  const [numVars, setNumVars] = useState<number>(3);
  const [outputs, setOutputs] = useState<number[]>([]);

  const rows = Math.pow(2, numVars);

  useEffect(() => {
    setOutputs(new Array(rows).fill(0));
  }, [numVars]);

  const toggleOutput = (idx: number) => {
    const next = [...outputs];
    next[idx] = next[idx] === 0 ? 1 : 0;
    setOutputs(next);
  };

  const getVariables = () => {
    return Array.from({ length: numVars }, (_, i) => String.fromCharCode(65 + i));
  };

  const vars = getVariables();

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h3 className="text-2xl font-black text-slate-800">1. Construction de la Table de Vérité</h3>
          <p className="text-slate-500 text-sm">Comment lister toutes les {rows} possibilités sans en oublier une seule.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl shadow-inner">
          {[2, 3, 4].map(n => (
            <button
              key={n}
              onClick={() => setNumVars(n)}
              className={`px-8 py-2.5 rounded-xl text-xs font-black transition-all ${numVars === n ? 'bg-white shadow-md text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {n} VARIABLES
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 overflow-x-auto">
          <div className="rounded-[2rem] border-2 border-slate-100 overflow-hidden shadow-sm">
            <table className="w-full text-center">
              <thead className="bg-slate-50 border-b-2 border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <tr>
                  <th className="p-5 border-r border-slate-100 w-16">N°</th>
                  {vars.map(v => (
                    <th key={v} className="p-5">
                      <div className="flex flex-col items-center gap-1">
                        <span>{v}</span>
                      </div>
                    </th>
                  ))}
                  <th className="p-5 bg-blue-50 text-blue-600 border-l-2 border-blue-100">Sortie (S)</th>
                </tr>
              </thead>
              <tbody className="font-mono text-lg">
                {Array.from({ length: rows }).map((_, rIdx) => (
                  <tr key={rIdx} className="border-b border-slate-50 hover:bg-slate-50 transition-colors group">
                    <td className="p-4 text-slate-300 text-xs border-r border-slate-100">{rIdx}</td>
                    {vars.map((_, vIdx) => {
                      const val = (rIdx >> (numVars - 1 - vIdx)) & 1;
                      return (
                        <td key={vIdx} className={`p-4 font-bold transition-colors ${val === 1 ? 'text-slate-900' : 'text-slate-200'}`}>
                          {val}
                        </td>
                      );
                    })}
                    <td className="p-2 bg-blue-50/20 border-l-2 border-blue-100">
                      <button
                        onClick={() => toggleOutput(rIdx)}
                        className={`w-full py-3 rounded-xl font-black transition-all transform group-hover:scale-105 shadow-sm ${
                          outputs[rIdx] === 1 
                            ? 'bg-blue-600 text-white shadow-blue-200' 
                            : 'bg-white text-slate-200 border border-slate-200'
                        }`}
                      >
                        {outputs[rIdx] || 0}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5">
               <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
            </div>
            <h4 className="text-blue-400 font-black text-xs uppercase mb-6 tracking-widest">La Règle d'Alternance</h4>
            <div className="space-y-6 text-sm leading-relaxed text-slate-300 relative z-10">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-white font-bold mb-1">Dernière colonne ({vars[vars.length-1]}) :</p>
                <p className="text-xs">On alterne tous les <b>1</b> ligne (0, 1, 0, 1...)</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-white font-bold mb-1">Colonne d'avant :</p>
                <p className="text-xs">On alterne tous les <b>2</b> lignes (00, 11, 00, 11...)</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-white font-bold mb-1">Première colonne ({vars[0]}) :</p>
                <p className="text-xs">On alterne tous les <b>{rows/2}</b> lignes.</p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-blue-50 rounded-[2.5rem] border-2 border-blue-100">
            <h4 className="text-blue-700 font-black text-xs uppercase mb-4 tracking-widest">Synthèse Interactive</h4>
            <p className="text-sm text-blue-800 mb-6 leading-relaxed">
              Défini le comportement de ton système en cliquant sur les sorties. 
              Cela permettra ensuite de générer les <b>formes canoniques</b>.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-white rounded-2xl text-center shadow-sm">
                <span className="block text-[10px] text-slate-400 font-black uppercase mb-1 tracking-widest">S=1 (Vrai)</span>
                <span className="text-2xl font-black text-blue-600">{outputs.filter(o => o === 1).length}</span>
              </div>
              <div className="p-5 bg-white rounded-2xl text-center shadow-sm">
                <span className="block text-[10px] text-slate-400 font-black uppercase mb-1 tracking-widest">S=0 (Faux)</span>
                <span className="text-2xl font-black text-slate-300">{outputs.filter(o => o === 0).length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

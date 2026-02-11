
import React, { useState } from 'react';

export const CanonicalFormsLab: React.FC = () => {
  const [outputs, setOutputs] = useState<number[]>([0, 1, 1, 0, 0, 0, 0, 0]); 
  const numVars = 3;
  const rows = Math.pow(2, numVars);
  const vars = ['A', 'B', 'C'];

  const toggle = (i: number) => {
    const next = [...outputs];
    next[i] = next[i] === 0 ? 1 : 0;
    setOutputs(next);
  };

  const getMintermLabel = (rIdx: number) => {
    return vars.map((v, vIdx) => {
      const bit = (rIdx >> (numVars - 1 - vIdx)) & 1;
      return bit === 1 ? v : `${v}'`;
    }).join('·');
  };

  const getMaxtermLabel = (rIdx: number) => {
    return '(' + vars.map((v, vIdx) => {
      const bit = (rIdx >> (numVars - 1 - vIdx)) & 1;
      return bit === 0 ? v : `${v}'`;
    }).join('+') + ')';
  };

  const getSOP = () => {
    const terms = outputs.map((out, i) => out === 1 ? getMintermLabel(i) : null).filter(t => t !== null);
    return terms.length > 0 ? terms.join(' + ') : '0';
  };

  const getPOS = () => {
    const terms = outputs.map((out, i) => out === 0 ? getMaxtermLabel(i) : null).filter(t => t !== null);
    return terms.length > 0 ? terms.join(' · ') : '1';
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
      <div className="mb-10">
        <h3 className="text-2xl font-black text-slate-800">Laboratoire des Formes Canoniques</h3>
        <p className="text-slate-500 text-sm">Traduire une table de vérité en équation logique par l'analyse des états de sortie.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
        <div className="overflow-hidden rounded-3xl border-2 border-slate-100 shadow-sm">
          <table className="w-full text-center">
            <thead className="bg-slate-50 border-b-2 border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <tr>
                <th className="p-4 border-r border-slate-100">ABC</th>
                <th className="p-4 text-blue-600">Sortie</th>
                <th className="p-4 text-purple-600">Minterme (SOP)</th>
                <th className="p-4 text-amber-600">Maxterme (POS)</th>
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {Array.from({ length: rows }).map((_, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-50 group hover:bg-slate-50">
                  <td className="p-4 text-slate-400 font-bold border-r border-slate-100">
                    {(rIdx >> 2 & 1)}{(rIdx >> 1 & 1)}{(rIdx & 1)}
                  </td>
                  <td className="p-2">
                    <button 
                      onClick={() => toggle(rIdx)}
                      className={`w-full py-2 rounded-xl font-black transition-all ${
                        outputs[rIdx] === 1 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 text-slate-300'
                      }`}
                    >
                      {outputs[rIdx]}
                    </button>
                  </td>
                  <td className={`p-4 text-xs font-bold ${outputs[rIdx] === 1 ? 'text-purple-600' : 'text-slate-200'}`}>
                    {getMintermLabel(rIdx)}
                  </td>
                  <td className={`p-4 text-xs font-bold ${outputs[rIdx] === 0 ? 'text-amber-600' : 'text-slate-200'}`}>
                    {getMaxtermLabel(rIdx)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-8">
          <div className="p-8 bg-purple-50 rounded-[2.5rem] border-2 border-purple-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 text-purple-200 opacity-20">Σ</div>
            <h4 className="text-purple-700 font-black text-xs uppercase tracking-[0.2em] mb-4">1ère Forme Canonique (SOP)</h4>
            <div className="bg-white p-6 rounded-2xl shadow-inner min-h-[100px] flex items-center justify-center text-center">
              <span className="text-lg md:text-xl font-mono font-black text-purple-900 leading-relaxed">
                f(A,B,C) = {getSOP()}
              </span>
            </div>
            <div className="mt-6 p-4 bg-white/50 rounded-xl text-[11px] text-purple-800 leading-relaxed">
              <b>Principe :</b> Somme de tous les produits (ET) correspondant aux lignes où la sortie vaut <b>1</b>. 
              On utilise la variable "nue" si bit=1, et complémentée si bit=0.
            </div>
          </div>

          <div className="p-8 bg-amber-50 rounded-[2.5rem] border-2 border-amber-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 text-amber-200 opacity-20">Π</div>
            <h4 className="text-amber-700 font-black text-xs uppercase tracking-[0.2em] mb-4">2ème Forme Canonique (POS)</h4>
            <div className="bg-white p-6 rounded-2xl shadow-inner min-h-[100px] flex items-center justify-center text-center">
              <span className="text-lg md:text-xl font-mono font-black text-amber-900 leading-relaxed">
                f(A,B,C) = {getPOS()}
              </span>
            </div>
            <div className="mt-6 p-4 bg-white/50 rounded-xl text-[11px] text-amber-800 leading-relaxed">
              <b>Principe :</b> Produit de toutes les sommes (OU) correspondant aux lignes où la sortie vaut <b>0</b>. 
              On utilise la variable complémentée si bit=1, et "nue" si bit=0.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

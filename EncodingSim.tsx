
import React, { useState } from 'react';
import { binaryToVAS, binaryToC1, binaryToC2 } from '../utils/converters';

const EXAMPLES = [
  { val: '-1', label: 'Extrême (Tout à 1 en Cà2)' },
  { val: '-128', label: 'Minimum (8 bits)' },
  { val: '127', label: 'Maximum (8 bits)' },
  { val: '0', label: 'Cas du Zéro' },
];

export const EncodingSim: React.FC = () => {
  const [val, setVal] = useState<string>('-13');
  const [bits, setBits] = useState<number>(8);

  const num = parseInt(val) || 0;
  
  const vas = binaryToVAS(num, bits);
  const c1 = binaryToC1(num, bits);
  const c2 = binaryToC2(num, bits);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <h3 className="text-2xl font-bold mb-6 text-slate-800">Représentation des Entiers Signés</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <label className="text-sm font-bold text-slate-500 mb-2 block">Valeur Décimale</label>
          <input
            type="number"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {EXAMPLES.map(ex => (
              <button 
                key={ex.val} 
                onClick={() => setVal(ex.val)}
                className="px-2 py-1 bg-slate-100 hover:bg-amber-100 text-[10px] font-bold rounded-lg transition-colors border border-slate-200"
              >
                {ex.label}: {ex.val}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-bold text-slate-500 mb-2 block">Nombre de Bits (N)</label>
          <select
            value={bits}
            onChange={(e) => setBits(parseInt(e.target.value))}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold"
          >
            {[4, 8, 16].map(b => <option key={b} value={b}>{b} Bits</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <EncodingRow label="Valeur Absolue + Signe (VAS)" binary={vas} />
        <EncodingRow label="Complément à 1 (Cà1)" binary={c1} highlight={num < 0} />
        <EncodingRow label="Complément à 2 (Cà2)" binary={c2} highlight={num < 0} />
      </div>

      <div className="mt-8 p-4 bg-amber-50 rounded-2xl border border-amber-100 text-sm text-amber-800">
        <h4 className="font-bold mb-2 flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Le savais-tu ?
        </h4>
        {num === 0 ? (
          <p>En <b>VAS</b> et <b>Cà1</b>, il existe deux représentations pour zéro (+0 et -0). Le <b>Cà2</b> règle ce problème en n'ayant qu'une seule représentation unique (00000000).</p>
        ) : num < 0 ? (
          <p>Pour passer au <b>Cà2</b>, on inverse tous les bits du VAS (Cà1) puis on ajoute <b>1</b> au résultat.</p>
        ) : (
          <p>Pour les nombres <b>positifs</b>, les représentations VAS, Cà1 et Cà2 sont <b>identiques</b> !</p>
        )}
      </div>
    </div>
  );
};

const EncodingRow: React.FC<{ label: string; binary: string; highlight?: boolean }> = ({ label, binary, highlight }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 gap-4">
    <div className="font-bold text-slate-700 min-w-[120px]">{label}</div>
    <div className={`font-mono text-2xl tracking-widest flex items-center gap-1 ${highlight ? 'text-blue-600' : 'text-slate-800'}`}>
      <span className="text-red-500 font-bold border-r pr-2 mr-2 border-slate-300">{binary[0]}</span>
      {binary.slice(1)}
    </div>
  </div>
);


import React, { useState } from 'react';

export const BaseVisualizer: React.FC = () => {
  const [binary, setBinary] = useState<string>('1011');
  
  const bits = binary.split('').reverse();
  const decimal = bits.reduce((acc, bit, i) => acc + (bit === '1' ? Math.pow(2, i) : 0), 0);

  const toggleBit = (index: number) => {
    const reversed = [...bits];
    reversed[index] = reversed[index] === '0' ? '1' : '0';
    setBinary(reversed.reverse().join(''));
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
      <h3 className="text-xl font-bold mb-4 text-slate-800">Visualiseur de Poids (Base 2)</h3>
      <p className="text-sm text-slate-500 mb-6 italic">Clique sur les bits pour voir comment le nombre se construit par addition de puissances.</p>
      
      <div className="flex flex-row-reverse justify-center gap-2 mb-8 overflow-x-auto py-4">
        {bits.map((bit, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="text-[10px] font-bold text-slate-400">2^{i}</div>
            <div className="text-xs font-mono text-blue-500 font-bold">{Math.pow(2, i)}</div>
            <button 
              onClick={() => toggleBit(i)}
              className={`w-12 h-16 rounded-xl border-2 flex items-center justify-center text-2xl font-black transition-all transform hover:scale-110 ${
                bit === '1' ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-200' : 'bg-slate-50 border-slate-200 text-slate-300'
              }`}
            >
              {bit}
            </button>
            <div className="text-[10px] text-slate-400 font-bold">bit {i}</div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-2xl p-4 text-center">
        <div className="text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-1">Équation Décimale</div>
        <div className="text-white font-mono text-sm">
          {bits.map((bit, i) => bit === '1' ? Math.pow(2, i) : null).filter(n => n !== null).join(' + ') || '0'} = <span className="text-blue-400 font-bold">{decimal}</span>
        </div>
      </div>
    </div>
  );
};

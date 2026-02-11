
import React, { useState } from 'react';
import { reconstructFromZeroDotM } from '../utils/converters';

const FLOAT_TESTS = [
  { label: '0.5', sign: '0', exp: '10000000', mant: '10000000000000000000000' },
  { label: '1.0', sign: '0', exp: '10000001', mant: '10000000000000000000000' },
  { label: '13.5', sign: '0', exp: '10000100', mant: '11011000000000000000000' },
];

export const FloatValueCalculator: React.FC = () => {
  const [sign, setSign] = useState<string>('0');
  const [exp, setExp] = useState<string>('10000100'); 
  const [mantissa, setMantissa] = useState<string>('11011000000000000000000'); 

  const value = reconstructFromZeroDotM(sign, exp, mantissa);
  const realExp = parseInt(exp, 2) - 128;
  
  // Truncate mantissa for display to keep it readable
  const displayMantissa = mantissa.slice(0, 8);

  const toggleBit = (bits: string, setFn: (s: string) => void, idx: number) => {
    const arr = bits.split('');
    arr[idx] = arr[idx] === '0' ? '1' : '0';
    setFn(arr.join(''));
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
      <div className="flex justify-between items-start mb-10">
        <div>
          <h3 className="text-2xl font-black mb-2 text-slate-800">Calculateur de Valeur Réelle</h3>
          <p className="text-slate-500 text-sm">V = (-1)<sup>S</sup> × 0.Mantisse<sub>(2)</sub> × 2<sup>Exp</sup></p>
        </div>
        <div className="flex gap-2">
          {FLOAT_TESTS.map(t => (
            <button key={t.label} onClick={() => { setSign(t.sign); setExp(t.exp); setMantissa(t.mant); }} className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-[10px] font-black rounded-lg border border-blue-100 text-blue-600 transition-colors uppercase">
              Ex: {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        {/* Interaction Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Signe (S)</span>
            <button onClick={() => setSign(sign === '0' ? '1' : '0')} className={`w-full h-16 rounded-2xl border-4 flex items-center justify-center font-black text-2xl ${sign === '1' ? 'bg-red-500 border-red-400 text-white shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
              {sign}
            </button>
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Exposant (E)</span>
            <div className="grid grid-cols-4 gap-1 h-16">
              {exp.split('').map((bit, i) => (
                <button key={i} onClick={() => toggleBit(exp, setExp, i)} className={`rounded-xl border-2 font-mono text-xs font-bold ${bit === '1' ? 'bg-green-500 border-green-400 text-white shadow-sm' : 'bg-slate-50 border-slate-100 text-slate-300'}`}>
                  {bit}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Mantisse (Bits)</span>
            <div className="flex flex-wrap gap-1 bg-slate-50 p-2 rounded-2xl border-2 border-slate-100 h-16 overflow-y-auto">
              {mantissa.split('').map((bit, i) => (
                <button key={i} onClick={() => toggleBit(mantissa, setMantissa, i)} className={`w-6 h-6 rounded text-[8px] font-bold ${bit === '1' ? 'bg-blue-500 text-white' : 'bg-white text-slate-200 border border-slate-100'}`}>
                  {bit}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mathematical Formula with Binary Mantissa */}
        <div className="bg-slate-950 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-5">
             <span className="text-8xl font-black italic text-blue-500">f</span>
          </div>
          
          <div className="relative z-10 space-y-12">
            <div className="flex flex-col items-center gap-6">
              <span className="text-blue-400 text-xs font-black uppercase tracking-[0.3em]">Formule de Reconstruction</span>
              
              <div className="flex flex-wrap items-center justify-center gap-4 text-2xl md:text-4xl font-light">
                <span className="text-slate-500 font-mono">V =</span>
                <span className="text-red-500 font-black">{sign === '1' ? '-' : '+'}</span>
                
                <div className="flex flex-col items-center group">
                   <div className="px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl flex items-center gap-2 group-hover:border-blue-500/50 transition-colors">
                      <span className="text-blue-400 font-mono font-black tracking-tighter">
                        0.{displayMantissa}...<sub>(2)</sub>
                      </span>
                   </div>
                   <span className="text-[10px] font-black text-slate-500 mt-2 uppercase tracking-widest">Mantisse Binaire (0.M)</span>
                </div>

                <span className="text-slate-700 mx-1">×</span>

                <div className="flex flex-col items-center">
                  <span className="text-green-400 font-black text-3xl md:text-5xl">2<sup>{realExp}</sup></span>
                  <span className="text-[10px] font-black text-slate-500 mt-2 uppercase tracking-widest">Poids (E-128)</span>
                </div>
              </div>
            </div>

            {/* Final Result */}
            <div className="pt-10 border-t border-white/10">
              <div className="flex flex-col items-center bg-blue-600 p-8 rounded-[2rem] shadow-xl shadow-blue-900/20 border border-blue-400/50 max-w-2xl mx-auto">
                <span className="text-blue-100 text-[10px] font-black uppercase mb-4 tracking-widest italic">Valeur Décimale Reconstituée</span>
                <div className="text-5xl font-black tracking-tighter text-white">
                  {value.toLocaleString('fr-FR', { maximumSignificantDigits: 10 })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

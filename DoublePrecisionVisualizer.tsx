
import React, { useState } from 'react';
import { floatToDouble754 } from '../utils/converters';

export const DoublePrecisionVisualizer: React.FC = () => {
  const [val, setVal] = useState<string>('3.14159');
  const numericVal = parseFloat(val) || 0;
  const bits = floatToDouble754(numericVal);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-black rounded-full uppercase">64 Bits</div>
        <h3 className="text-2xl font-bold text-slate-800">Double Précision</h3>
      </div>

      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="w-full p-5 bg-slate-50 border border-slate-200 rounded-2xl text-2xl font-bold text-indigo-600 mb-8 text-center outline-none focus:ring-4 focus:ring-indigo-50"
      />

      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <div className="flex gap-1 h-8">
            <div className="w-[2%] bg-red-500 rounded-sm" title="Signe (1 bit)"></div>
            <div className="w-[18%] bg-green-500 rounded-sm" title="Exposant (11 bits)"></div>
            <div className="w-[80%] bg-blue-500 rounded-sm" title="Mantisse (52 bits)"></div>
          </div>
          <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
            <span>Bit 63</span>
            <span>Bit 52</span>
            <span>Bit 0</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="p-4 bg-red-50 border border-red-100 rounded-2xl">
            <span className="text-[10px] font-bold text-red-400 uppercase">Signe</span>
            <div className="text-2xl font-black text-red-700">{bits.sign}</div>
          </div>
          <div className="p-4 bg-green-50 border border-green-100 rounded-2xl">
            <span className="text-[10px] font-bold text-green-400 uppercase">Exposant (11b)</span>
            <div className="text-[10px] font-mono text-green-700 break-all leading-tight">{bits.exponent}</div>
            <div className="text-xs mt-1 font-bold">Réel (E-128): {parseInt(bits.exponent, 2) - 128}</div>
          </div>
          <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl">
            <span className="text-[10px] font-bold text-blue-400 uppercase">Mantisse (52b)</span>
            <div className="text-[10px] font-mono text-blue-700 break-all leading-none">
              0.{bits.mantissa.slice(0, 20)}...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


import React, { useState } from 'react';

type GateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR';

const GATES: Record<GateType, { label: string; logic: (a: boolean, b: boolean) => boolean; color: string }> = {
  AND: { label: 'ET', logic: (a, b) => a && b, color: 'blue' },
  OR: { label: 'OU', logic: (a, b) => a || b, color: 'green' },
  NOT: { label: 'NON', logic: (a) => !a, color: 'red' },
  NAND: { label: 'NON-ET', logic: (a, b) => !(a && b), color: 'purple' },
  NOR: { label: 'NON-OU', logic: (a, b) => !(a || b), color: 'orange' },
  XOR: { label: 'OU-EXCLUSIF', logic: (a, b) => a !== b, color: 'indigo' }
};

export const LogicGateSim: React.FC = () => {
  const [selectedGate, setSelectedGate] = useState<GateType>('AND');
  const [inA, setInA] = useState(false);
  const [inB, setInB] = useState(false);

  const out = GATES[selectedGate].logic(inA, inB);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 h-full">
      <h3 className="text-2xl font-bold mb-6 text-slate-800">Simulateur de Portes Logiques</h3>
      
      <div className="flex flex-wrap gap-2 mb-10">
        {(Object.keys(GATES) as GateType[]).map(gate => (
          <button
            key={gate}
            onClick={() => setSelectedGate(gate)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedGate === gate 
                ? 'bg-slate-800 text-white shadow-md' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {gate}
          </button>
        ))}
      </div>

      <div className="relative flex items-center justify-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
        {/* Input A */}
        <div className="absolute left-10 flex flex-col items-center gap-2">
          <button 
            onClick={() => setInA(!inA)}
            className={`w-12 h-12 rounded-full border-4 flex items-center justify-center text-lg font-bold transition-all ${
              inA ? 'bg-blue-500 border-blue-200 text-white' : 'bg-white border-slate-200 text-slate-400'
            }`}
          >
            {inA ? '1' : '0'}
          </button>
          <span className="text-[10px] font-bold text-slate-400 uppercase">A</span>
        </div>

        {/* Input B (Hidden for NOT) */}
        {selectedGate !== 'NOT' && (
          <div className="absolute left-10 translate-y-20 flex flex-col items-center gap-2">
            <button 
              onClick={() => setInB(!inB)}
              className={`w-12 h-12 rounded-full border-4 flex items-center justify-center text-lg font-bold transition-all ${
                inB ? 'bg-blue-500 border-blue-200 text-white' : 'bg-white border-slate-200 text-slate-400'
              }`}
            >
              {inB ? '1' : '0'}
            </button>
            <span className="text-[10px] font-bold text-slate-400 uppercase">B</span>
          </div>
        )}

        {/* Gate Symbol */}
        <div className="flex flex-col items-center px-10">
          <div className="w-24 h-24 rounded-2xl bg-white border-2 border-slate-800 flex items-center justify-center shadow-lg transform rotate-45">
             <span className="transform -rotate-45 text-2xl font-black text-slate-800">{selectedGate}</span>
          </div>
        </div>

        {/* Output */}
        <div className="absolute right-10 flex flex-col items-center gap-2">
          <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center text-lg font-bold shadow-xl transition-all duration-500 ${
            out ? 'bg-yellow-400 border-yellow-200 text-white scale-125' : 'bg-slate-200 border-slate-100 text-slate-400'
          }`}>
            {out ? '1' : '0'}
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Sortie</span>
        </div>
      </div>

      <div className="mt-10">
        <h4 className="text-sm font-bold text-slate-700 mb-4">Table de Vérité - {GATES[selectedGate].label}</h4>
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <table className="w-full text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-2 border-b">A</th>
                {selectedGate !== 'NOT' && <th className="p-2 border-b">B</th>}
                <th className="p-2 border-b text-blue-600">S</th>
              </tr>
            </thead>
            <tbody className="text-center font-mono">
              {[0, 1].map(a => (
                selectedGate === 'NOT' 
                  ? (
                    <tr key={a} className={inA === !!a ? 'bg-blue-50 font-bold' : ''}>
                      <td className="p-2 border-b">{a}</td>
                      <td className="p-2 border-b text-blue-600">{GATES[selectedGate].logic(!!a, false) ? '1' : '0'}</td>
                    </tr>
                  )
                  : [0, 1].map(b => (
                    <tr key={`${a}-${b}`} className={(inA === !!a && inB === !!b) ? 'bg-blue-50 font-bold' : ''}>
                      <td className="p-2 border-b">{a}</td>
                      <td className="p-2 border-b">{b}</td>
                      <td className="p-2 border-b text-blue-600">{GATES[selectedGate].logic(!!a, !!b) ? '1' : '0'}</td>
                    </tr>
                  ))
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

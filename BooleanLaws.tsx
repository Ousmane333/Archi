
import React, { useState } from 'react';

export const BooleanLaws: React.FC = () => {
  const [a, setA] = useState(false);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <h3 className="text-2xl font-bold mb-4 text-slate-800">Laboratoire des Lois</h3>
      <p className="text-slate-500 text-sm mb-6 italic">Clique sur A pour voir comment les lois réagissent en temps réel.</p>
      
      <div className="flex justify-center mb-10">
        <button 
          onClick={() => setA(!a)}
          className={`px-12 py-6 rounded-2xl border-4 transition-all font-black text-4xl ${
            a ? 'bg-purple-600 border-purple-300 text-white scale-110 shadow-xl' : 'bg-slate-50 border-slate-200 text-slate-300'
          }`}
        >
          A = {a ? '1' : '0'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
        <LawItem label="Identité (+)" expr="A + 0 =" result={a ? '1' : '0'} />
        <LawItem label="Identité (·)" expr="A · 1 =" result={a ? '1' : '0'} />
        <LawItem label="Nullité (+)" expr="A + 1 =" result="1" active={true} />
        <LawItem label="Nullité (·)" expr="A · 0 =" result="0" active={true} />
        <LawItem label="Idempotence (+)" expr="A + A =" result={a ? '1' : '0'} />
        <LawItem label="Complément (+)" expr="A + A' =" result="1" active={true} />
      </div>
    </div>
  );
};

const LawItem: React.FC<{ label: string, expr: string, result: string, active?: boolean }> = ({ label, expr, result, active }) => (
  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col">
    <span className="text-[10px] text-slate-400 font-bold uppercase mb-1">{label}</span>
    <div className="flex justify-between items-center">
      <span className="text-slate-600">{expr}</span>
      <span className={`text-xl font-bold ${active || result === '1' ? 'text-purple-600' : 'text-slate-400'}`}>{result}</span>
    </div>
  </div>
);

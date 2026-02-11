
import React, { useState } from 'react';

type Operation = 'ADD' | 'SUB' | 'MUL' | 'DIV';

export const BinaryArithmetic: React.FC = () => {
  const [op, setOp] = useState<Operation>('ADD');
  const [val1, setVal1] = useState<string>('1010'); // 10
  const [val2, setVal2] = useState<string>('0110'); // 6

  const num1 = parseInt(val1, 2) || 0;
  const num2 = parseInt(val2, 2) || 0;

  const renderAddition = () => {
    const sum = (num1 + num2).toString(2);
    // Calculate carries manually for visualization
    const maxLen = Math.max(val1.length, val2.length);
    const v1 = val1.padStart(maxLen, '0');
    const v2 = val2.padStart(maxLen, '0');
    let carries = Array(maxLen + 1).fill(0);
    let currentCarry = 0;
    
    for (let i = maxLen - 1; i >= 0; i--) {
      const b1 = parseInt(v1[i]);
      const b2 = parseInt(v2[i]);
      if (b1 + b2 + currentCarry >= 2) {
        currentCarry = 1;
        carries[i] = 1;
      } else {
        currentCarry = 0;
      }
    }

    return (
      <div className="space-y-6">
        <div className="flex flex-col items-end font-mono text-3xl tracking-widest bg-slate-900 text-white p-8 rounded-2xl border-4 border-slate-800 shadow-2xl">
          <div className="text-blue-400 text-sm mb-2 opacity-50 tracking-normal italic">Retenues</div>
          <div className="flex gap-0.5 mb-1 text-sm text-blue-400 h-6">
             {carries.slice(0, maxLen).map((c, i) => (
               <div key={i} className="w-6 text-center">{c === 1 ? '1' : ''}</div>
             ))}
          </div>
          <div className="border-b border-slate-700 pb-1 w-full text-right">{val1.padStart(sum.length, '0')}</div>
          <div className="flex items-center w-full justify-end gap-4">
            <span className="text-slate-500 text-xl">+</span>
            <span>{val2.padStart(sum.length, '0')}</span>
          </div>
          <div className="w-full h-1 bg-blue-500 my-4"></div>
          <div className="text-blue-400 font-black">{sum}</div>
        </div>
        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 text-sm text-blue-800">
          <b>Règle :</b> 1 + 1 = 0 et on retient 1. 1 + 1 + 1 = 1 et on retient 1.
        </div>
      </div>
    );
  };

  const renderSubtraction = () => {
    const res = num1 - num2;
    const binaryRes = res >= 0 ? res.toString(2) : "Négatif (Cà2)";
    
    // Calculate borrows manually for visualization
    const maxLen = Math.max(val1.length, val2.length);
    const v1 = val1.padStart(maxLen, '0');
    const v2 = val2.padStart(maxLen, '0');
    let borrows = Array(maxLen).fill(0);
    let currentBorrow = 0;

    for (let i = maxLen - 1; i >= 0; i--) {
      let b1 = parseInt(v1[i]);
      let b2 = parseInt(v2[i]);
      
      if (b1 - currentBorrow < b2) {
        borrows[i] = 1;
        currentBorrow = 1;
      } else {
        currentBorrow = 0;
      }
    }

    return (
      <div className="space-y-6">
        <div className="flex flex-col items-end font-mono text-3xl tracking-widest bg-slate-900 text-white p-8 rounded-2xl border-4 border-slate-800 shadow-2xl">
          <div className="text-red-400 text-sm mb-2 opacity-50 tracking-normal italic">Emprunts</div>
          <div className="flex gap-0.5 mb-1 text-sm text-red-400 h-6">
             {borrows.map((b, i) => (
               <div key={i} className="w-6 text-center">{b === 1 ? '1' : ''}</div>
             ))}
          </div>
          <div className="border-b border-slate-700 pb-1 w-full text-right">{val1.padStart(maxLen, '0')}</div>
          <div className="flex items-center w-full justify-end gap-4">
            <span className="text-slate-500 text-xl">-</span>
            <span>{val2.padStart(maxLen, '0')}</span>
          </div>
          <div className="w-full h-1 bg-red-500 my-4"></div>
          <div className="text-red-400 font-black">{res >= 0 ? binaryRes.padStart(maxLen, '0') : "Error"}</div>
        </div>
        <div className="p-4 bg-red-50 rounded-xl border border-red-100 text-sm text-red-800">
          <b>Règle :</b> 0 - 1 = 1 avec un emprunt de 1 sur la colonne suivante (affiché en haut en rouge).
          {res < 0 && <p className="mt-2 font-bold">Attention : Le premier nombre doit être plus grand pour une soustraction classique !</p>}
        </div>
      </div>
    );
  };

  const renderMultiplication = () => {
    const res = (num1 * num2).toString(2);
    const partials = val2.split('').reverse().map((bit, i) => {
      if (bit === '0') return "0".repeat(val1.length + i);
      return val1 + "0".repeat(i);
    });

    return (
      <div className="space-y-6">
        <div className="flex flex-col items-end font-mono text-xl tracking-widest bg-slate-900 text-white p-8 rounded-2xl border-4 border-slate-800 shadow-2xl overflow-x-auto">
          <div className="pb-1 w-full text-right">{val1}</div>
          <div className="flex items-center w-full justify-end gap-4 border-b border-slate-700 pb-2">
            <span className="text-slate-500 text-sm">×</span>
            <span>{val2}</span>
          </div>
          <div className="py-2 text-right space-y-1 text-slate-400 text-sm">
            {partials.map((p, i) => (
              <div key={i}>{p}</div>
            ))}
          </div>
          <div className="w-full h-1 bg-green-500 my-2"></div>
          <div className="text-green-400 font-black text-3xl">{res}</div>
        </div>
        <div className="p-4 bg-green-50 rounded-xl border border-green-100 text-sm text-green-800">
          <b>Méthode :</b> On multiplie le premier nombre par chaque bit du second (décalage à chaque ligne) puis on additionne tout.
        </div>
      </div>
    );
  };

  const renderDivision = () => {
    const quotient = Math.floor(num1 / num2);
    const remainder = num1 % num2;
    
    if (num2 === 0) return <div className="p-8 text-center text-red-500 font-bold">Division par zéro impossible !</div>;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 font-mono bg-slate-900 text-white p-8 rounded-2xl border-4 border-slate-800 shadow-2xl">
          <div className="border-r border-slate-700 pr-4 text-right">
            <div className="text-xs text-slate-500 mb-2 uppercase tracking-widest">Dividende</div>
            <div className="text-3xl font-black">{val1}</div>
            <div className="mt-20">
               <div className="text-xs text-slate-500 mb-1 uppercase tracking-widest">Reste</div>
               <div className="text-2xl text-orange-400 font-bold">{remainder.toString(2)}</div>
            </div>
          </div>
          <div className="pl-4">
            <div className="border-b border-slate-700 pb-4 mb-4">
              <div className="text-xs text-slate-500 mb-2 uppercase tracking-widest">Diviseur</div>
              <div className="text-3xl font-black text-blue-400">{val2}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-2 uppercase tracking-widest">Quotient</div>
              <div className="text-3xl font-black text-green-400">{quotient.toString(2)}</div>
            </div>
          </div>
        </div>
        <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 text-sm text-orange-800">
          <b>Méthode :</b> On cherche combien de fois le diviseur "tient" dans les bits du dividende, comme une division classique.
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 h-full">
      <h3 className="text-2xl font-black mb-6 text-slate-800">Laboratoire d'Arithmétique</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block">Nombre A (Binaire)</label>
          <input
            value={val1}
            onChange={e => setVal1(e.target.value.replace(/[^01]/g, ''))}
            className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl text-xl font-mono font-bold focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block">Nombre B (Binaire)</label>
          <input
            value={val2}
            onChange={e => setVal2(e.target.value.replace(/[^01]/g, ''))}
            className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl text-xl font-mono font-bold focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
        {(['ADD', 'SUB', 'MUL', 'DIV'] as Operation[]).map(type => (
          <button
            key={type}
            onClick={() => setOp(type)}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              op === type ? 'bg-white shadow-md text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {type === 'ADD' ? 'Addition' : type === 'SUB' ? 'Soustraction' : type === 'MUL' ? 'Multiplication' : 'Division'}
          </button>
        ))}
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {op === 'ADD' && renderAddition()}
        {op === 'SUB' && renderSubtraction()}
        {op === 'MUL' && renderMultiplication()}
        {op === 'DIV' && renderDivision()}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
          <div className="text-[10px] font-black text-slate-400 uppercase mb-1">Preuve Décimale</div>
          <div className="text-lg font-bold text-slate-700">
            {num1} {op === 'ADD' ? '+' : op === 'SUB' ? '-' : op === 'MUL' ? '×' : '÷'} {num2} = {
              op === 'ADD' ? num1 + num2 : op === 'SUB' ? num1 - num2 : op === 'MUL' ? num1 * num2 : Math.floor(num1 / num2)
            }
          </div>
        </div>
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
          <div className="text-[10px] font-black text-slate-400 uppercase mb-1">Reste Décimal</div>
          <div className="text-lg font-bold text-slate-700">{op === 'DIV' ? num1 % num2 : '0'}</div>
        </div>
      </div>
    </div>
  );
};

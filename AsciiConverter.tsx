
import React, { useState } from 'react';

const WORD_EXAMPLES = [
  { val: 'Dakar', label: 'Ville' },
  { val: 'DUT1', label: 'Cursus' },
  { val: 'A B C', label: 'Espaces' },
  { val: '123', label: 'Chiffres' },
];

export const AsciiConverter: React.FC = () => {
  const [text, setText] = useState<string>('Sénégal');
  
  const chars = text.split('').map(char => ({
    char,
    code: char.charCodeAt(0),
    binary: char.charCodeAt(0).toString(2).padStart(8, '0'),
    hex: char.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')
  }));

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <h3 className="text-2xl font-bold mb-4 text-slate-800">Codage des Caractères (ASCII / UTF-8)</h3>
      <p className="text-slate-500 text-sm mb-6">
        L'ordinateur ne connaît pas les lettres. Chaque lettre est associée à un numéro unique. 
        Tape un mot pour voir sa "traduction" binaire.
      </p>

      <div className="mb-8">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl mb-4 text-xl font-bold focus:ring-2 focus:ring-green-500 outline-none"
          placeholder="Tape ton prénom..."
        />
        <div className="flex flex-wrap gap-2">
          {WORD_EXAMPLES.map(ex => (
            <button 
              key={ex.val} 
              onClick={() => setText(ex.val)}
              className="px-2 py-1 bg-green-50 hover:bg-green-100 text-[10px] font-bold rounded-lg transition-colors border border-green-200 text-green-700"
            >
              Exemple: {ex.val}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {chars.map((item, idx) => (
          <div key={idx} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex flex-col items-center animate-in zoom-in duration-300">
            <div className="text-3xl font-black text-green-600 mb-1">{item.char === ' ' ? '␣' : item.char}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">Décimal</div>
            <div className="text-sm font-mono mb-1">{item.code}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">Hexa</div>
            <div className="text-sm font-mono text-blue-500">{item.hex}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-slate-900 rounded-2xl overflow-hidden">
        <div className="text-[10px] font-bold text-slate-500 uppercase mb-2">Flux Binaire Complet</div>
        <div className="text-green-400 font-mono text-xs break-all leading-relaxed">
          {chars.map(c => c.binary).join(' ')}
        </div>
      </div>
    </div>
  );
};

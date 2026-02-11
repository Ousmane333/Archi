
import React, { useState, useEffect } from 'react';

const COMMON_TESTS = [
  { val: '42.625', label: 'Nombre à virgule' },
  { val: '255', label: 'Max 8 bits (FF)' },
  { val: '0.1', label: '0.1 (Infini en binaire!)' },
  { val: '13.5', label: 'Classique DUT1' },
];

export const NumberConverter: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('13.5');
  const [base, setBase] = useState<number>(2);
  const [intSteps, setIntSteps] = useState<{ quotient: number; remainder: number }[]>([]);
  const [fracSteps, setFracSteps] = useState<{ value: number; result: number; digit: number }[]>([]);

  useEffect(() => {
    const num = parseFloat(inputValue);
    if (isNaN(num)) return;

    const integerPart = Math.floor(Math.abs(num));
    const fractionalPart = Math.abs(num) - integerPart;

    // Integer part steps (Successive division)
    const newIntSteps = [];
    let currentInt = integerPart;
    if (currentInt === 0) {
      newIntSteps.push({ quotient: 0, remainder: 0 });
    } else {
      while (currentInt > 0) {
        newIntSteps.push({ quotient: Math.floor(currentInt / base), remainder: currentInt % base });
        currentInt = Math.floor(currentInt / base);
      }
    }
    setIntSteps(newIntSteps);

    // Fractional part steps (Successive multiplication)
    const newFracSteps = [];
    let currentFrac = fractionalPart;
    let iterations = 0;
    while (currentFrac > 0 && iterations < 12) {
      const result = currentFrac * base;
      const digit = Math.floor(result);
      newFracSteps.push({ value: currentFrac, result, digit });
      currentFrac = result - digit;
      iterations++;
    }
    setFracSteps(newFracSteps);
  }, [inputValue, base]);

  const intResult = intSteps.map(s => s.remainder.toString(16).toUpperCase()).reverse().join('') || '0';
  const fracResult = fracSteps.map(s => s.digit.toString(16).toUpperCase()).join('');
  const finalResult = (parseFloat(inputValue) < 0 ? '-' : '') + intResult + (fracResult ? '.' + fracResult : '');

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <h3 className="text-2xl font-bold mb-6 text-slate-800 border-b pb-2">Convertisseur Universel (Entiers & Virgule)</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">Valeur (Base 10)</label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value.replace(/[^0-9.-]/g, ''))}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {COMMON_TESTS.map(t => (
              <button 
                key={t.val} 
                onClick={() => setInputValue(t.val)}
                className="px-2 py-1 bg-slate-100 hover:bg-blue-100 text-[10px] font-bold rounded-lg transition-colors border border-slate-200"
              >
                {t.label}: {t.val}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">Base cible</label>
          <select
            value={base}
            onChange={(e) => setBase(parseInt(e.target.value))}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value={2}>Binaire (Base 2)</option>
            <option value={8}>Octal (Base 8)</option>
            <option value={16}>Hexadécimal (Base 16)</option>
          </select>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-3xl mb-8 flex flex-col items-center shadow-inner">
        <span className="text-blue-400 text-xs font-black uppercase tracking-widest mb-2">Représentation en base {base}</span>
        <div className="text-4xl md:text-5xl font-mono break-all text-center font-black tracking-tighter">
          {finalResult}
          {fracSteps.length >= 12 && <span className="text-slate-500">...</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Partie Entière */}
        <div className="space-y-4">
          <h4 className="font-black text-slate-700 text-xs uppercase tracking-widest flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">1</span>
            Partie Entière (Divisions)
          </h4>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
            {intSteps.map((step, idx) => (
              <div key={idx} className="flex justify-between p-3 bg-slate-50 rounded-xl text-sm border border-slate-100">
                <span className="font-mono text-slate-400">{idx === 0 ? Math.floor(Math.abs(parseFloat(inputValue))) : intSteps[idx-1].quotient} / {base}</span>
                <span className="font-bold">Reste: <span className="text-blue-600">{step.remainder}</span></span>
              </div>
            ))}
          </div>
        </div>

        {/* Partie Fractionnaire */}
        <div className="space-y-4">
          <h4 className="font-black text-slate-700 text-xs uppercase tracking-widest flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">2</span>
            Partie Fractionnaire (Multiplications)
          </h4>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
            {fracSteps.map((step, idx) => (
              <div key={idx} className="flex justify-between p-3 bg-slate-50 rounded-xl text-sm border border-slate-100">
                <span className="font-mono text-slate-400">{step.value.toFixed(4)} * {base} = {step.result.toFixed(4)}</span>
                <span className="font-bold text-green-600">{step.digit}</span>
              </div>
            ))}
            {fracSteps.length === 0 && <div className="text-slate-400 italic text-sm p-4">Pas de partie fractionnaire.</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

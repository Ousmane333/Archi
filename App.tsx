
import React, { useState } from 'react';
import { Chapter } from './types';
import { ChapterCard } from './components/ChapterCard';
import { NumberConverter } from './components/NumberConverter';
import { FloatingPointVisualizer } from './components/FloatingPointVisualizer';
import { DoublePrecisionVisualizer } from './components/DoublePrecisionVisualizer';
import { FloatValueCalculator } from './components/FloatValueCalculator';
import { LogicGateSim } from './components/LogicGateSim';
import { EncodingSim } from './components/EncodingSim';
import { BinaryArithmetic } from './components/BinaryArithmetic';
import { BaseVisualizer } from './components/BaseVisualizer';
import { AsciiConverter } from './components/AsciiConverter';
import { BooleanLaws } from './components/BooleanLaws';
import { TestBench } from './components/TestBench';
import { CanonicalFormsLab } from './components/CanonicalFormsLab';
import { TruthTableGenerator } from './components/TruthTableGenerator';

const App: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<Chapter>(Chapter.NUMERATION);

  const renderContent = () => {
    switch (activeChapter) {
      case Chapter.NUMERATION:
        return (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* 1.1 Bases et Poids */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M7 20l4-16m2 16l4-16"/></svg>
              </div>
              <div className="relative z-10">
                <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 1.1</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">Notion de Base et Poids</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div className="prose prose-slate prose-lg max-w-none">
                    <p className="text-slate-600 leading-relaxed">
                      En architecture, tout commence par le choix de la base. La <b>Base 10</b> (humaine) utilise 10 symboles. 
                      La <b>Base 2</b> (ordinateur) n'en utilise que 2 : 0 et 1.
                    </p>
                    <p className="text-slate-600">
                      Chaque chiffre dans un nombre a un <b>poids</b> défini par sa position. 
                      C'est ce qu'on appelle la notation positionnelle.
                    </p>
                  </div>
                  <BaseVisualizer />
                </div>
              </div>
            </section>

            {/* 1.2 Conversion */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 1.2</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">Passage d'une base à l'autre</h2>
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 items-start">
                  <NumberConverter />
                </div>
              </div>
            </section>

            {/* 1.3 Arithmétique Complète */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 1.3</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">Arithmétique Binaire Complète</h2>
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 items-center">
                  <div className="prose prose-slate max-w-none text-center">
                    <p className="text-slate-600 mb-10">
                      L'ordinateur réalise toutes ses opérations de base (+, -, ×, ÷) en binaire. 
                      Découvrez comment chaque opération fonctionne avec ses propres règles de retenues et d'emprunts.
                    </p>
                  </div>
                  <BinaryArithmetic />
                </div>
              </div>
            </section>
          </div>
        );
      case Chapter.CODAGE:
        return (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* 2.1 Entiers Signés */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-green-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 2.1</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">Nombres Signés (Cà2)</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="prose prose-slate max-w-none">
                    <p className="text-slate-600">
                      Comment coder <b>-5</b> ? On ne peut pas mettre un signe moins. On utilise le bit le plus à gauche (MSB).
                    </p>
                    <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 mt-6">
                      <h4 className="font-bold text-amber-900 mb-2">Le Cas Particulier du Complément à 2</h4>
                      <p className="text-sm text-amber-800">
                        C'est la méthode magique ! Elle permet à l'unité de calcul (ALU) de faire des soustractions en utilisant des additionneurs.
                      </p>
                      <div className="mt-4 p-4 bg-white rounded-lg font-mono text-xs">
                        Pour coder -X :<br/>
                        1. Code X en binaire pur<br/>
                        2. Inverse tous les bits (0->1, 1->0) <span className="text-slate-400"># Cà1</span><br/>
                        3. Ajoute 1 <span className="text-slate-400"># Cà2</span>
                      </div>
                    </div>
                  </div>
                  <EncodingSim />
                </div>
              </div>
            </section>

            {/* 2.2 Formats Simple et Double Précision + Calculateur */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-green-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 2.2</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">Les Précisions (Simple & Double)</h2>
                <div className="space-y-12">
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <FloatingPointVisualizer />
                    <DoublePrecisionVisualizer />
                  </div>
                  <FloatValueCalculator />
                </div>
              </div>
            </section>

            {/* 2.3 ASCII */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-green-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 2.3</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">Représentation Alphanumérique</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <AsciiConverter />
                  <div className="prose prose-slate">
                    <h4 className="font-bold text-xl">De l'ASCII à l'Unicode</h4>
                    <p className="text-slate-600">
                      Chaque lettre est un nombre. L'<b>ASCII</b> est le standard historique (128 codes). 
                      L'<b>UTF-8</b> est le standard moderne qui permet d'afficher tous les alphabets du monde et les emojis.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );
      case Chapter.BOOLEAN:
        return (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* 3.1 Portes Logiques */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-purple-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 3.1</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">1. Les Portes Logiques</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="prose prose-slate max-w-none">
                    <p className="text-slate-600 leading-relaxed">
                      L'ordinateur est composé de milliards de transistors agissant comme des interrupteurs. 
                      Ces interrupteurs sont organisés en <b>portes logiques</b> qui réalisent les opérations de base de l'algèbre de Boole.
                    </p>
                    <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 mt-6">
                      <h4 className="font-bold text-purple-900 mb-2 font-mono">X = A · B</h4>
                      <p className="text-xs text-purple-800">
                        C'est l'expression algébrique de la porte <b>ET</b>. Chaque porte possède son propre symbole et sa règle de calcul.
                      </p>
                    </div>
                  </div>
                  <LogicGateSim />
                </div>
              </div>
            </section>

            {/* 3.2 Tables de Vérité */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-purple-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 3.2</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">2. Tables de Vérité</h2>
                <div className="grid grid-cols-1 gap-12">
                  <TruthTableGenerator />
                </div>
              </div>
            </section>

            {/* 3.3 Formes Canoniques */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-purple-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 3.3</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">3. Formes Canoniques (SOP & POS)</h2>
                <div className="grid grid-cols-1 gap-12">
                   <div className="prose prose-slate max-w-none text-center">
                    <p className="text-slate-600">
                      Toute fonction logique peut s'exprimer de manière normalisée. 
                      La <b>1ère forme</b> se base sur les 1 (Mintermes) et la <b>2ème forme</b> sur les 0 (Maxtermes).
                    </p>
                  </div>
                  <CanonicalFormsLab />
                </div>
              </div>
            </section>

            {/* 3.4 Lois Fondamentales */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-purple-500 uppercase tracking-[0.2em] mb-4">Sous-Partie 3.4</h3>
                <h2 className="text-4xl font-black text-slate-900 mb-8">4. Lois et Simplifications</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <BooleanLaws />
                  <div className="prose prose-slate">
                    <h4 className="font-bold text-xl mb-4">Théorie de Boole</h4>
                    <p className="text-slate-600 mb-6 leading-relaxed">
                      Comme en mathématiques classiques, l'algèbre de Boole suit des règles strictes qui permettent de réduire la complexité des circuits.
                    </p>
                    <div className="bg-slate-950 p-8 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                         <span className="text-4xl font-black">≡</span>
                      </div>
                      <h5 className="text-blue-400 font-black text-[10px] uppercase tracking-[0.2em] mb-6">Théorèmes de De Morgan</h5>
                      <div className="space-y-4 font-mono text-sm">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-white">
                           (A · B)' = A' + B'
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-white">
                           (A + B)' = A' · B'
                        </div>
                      </div>
                      <p className="mt-6 text-[10px] text-slate-500 italic">"Complémenter une somme revient à faire le produit des compléments."</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pb-24 selection:bg-blue-100 selection:text-blue-900 text-slate-800">
      <header className="bg-white/90 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-slate-200 transform hover:rotate-6 transition-transform">A</div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-slate-950 leading-none mb-1">Archididacte</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-none">Excellence DUT1 Informatique</p>
            </div>
          </div>
          <nav className="flex items-center p-1 bg-slate-100/50 rounded-2xl border border-slate-200/50 backdrop-blur-sm">
            <button 
              onClick={() => setActiveChapter(Chapter.NUMERATION)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all ${activeChapter === Chapter.NUMERATION ? 'bg-white shadow-lg shadow-blue-100 text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              1. NUMÉRATION
            </button>
            <button 
              onClick={() => setActiveChapter(Chapter.CODAGE)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all ${activeChapter === Chapter.CODAGE ? 'bg-white shadow-lg shadow-green-100 text-green-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              2. CODAGE
            </button>
            <button 
              onClick={() => setActiveChapter(Chapter.BOOLEAN)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all ${activeChapter === Chapter.BOOLEAN ? 'bg-white shadow-lg shadow-purple-100 text-purple-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              3. LOGIQUE
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-16">
        <div className="mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6 border border-blue-100">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            Portail de Réussite Académique
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-950 mb-6 tracking-tighter leading-[0.9]">
            Maîtrise l'Architecture <br className="hidden md:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">de A à Z.</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
            Un parcours complet conçu par des étudiants pour des étudiants. 
            Apprends, simule et valide tes acquis avec nos outils interactifs d'excellence.
          </p>
        </div>

        {renderContent()}

        {/* Global Test Bench */}
        <TestBench />
      </main>

      <footer className="mt-32 border-t border-slate-100 py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center text-white font-bold">A</div>
              <span className="font-black text-2xl tracking-tighter">Archididacte</span>
            </div>
            <p className="text-slate-400 text-lg max-w-sm">
              La plateforme éducative de référence pour les étudiants de DUT1 au Sénégal.
            </p>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-slate-900 mb-6">Navigation</h4>
            <ul className="space-y-4 text-slate-500 font-medium text-sm">
              <li className="hover:text-blue-600 transition-colors cursor-pointer" onClick={() => setActiveChapter(Chapter.NUMERATION)}>Systèmes de Numération</li>
              <li className="hover:text-green-600 transition-colors cursor-pointer" onClick={() => setActiveChapter(Chapter.CODAGE)}>Codage de l'Information</li>
              <li className="hover:text-purple-600 transition-colors cursor-pointer" onClick={() => setActiveChapter(Chapter.BOOLEAN)}>Algèbre de Boole</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-slate-900 mb-6">Communauté</h4>
            <ul className="space-y-4 text-slate-500 font-medium text-sm">
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Sénégal Excellence</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">DUT Informatique</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Ressources Open-Source</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">© 2025 Archididacte - Tous droits réservés</p>
          <div className="flex gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <span className="cursor-pointer hover:text-slate-900">Confidentialité</span>
            <span className="cursor-pointer hover:text-slate-900">Mentions Légales</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

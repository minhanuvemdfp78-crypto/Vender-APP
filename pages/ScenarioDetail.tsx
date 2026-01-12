import React, { useEffect } from 'react';
import { SalesScenario } from '../types';
import { Header } from '../components/Header';
import { FormattedText } from '../components/FormattedText';
import { CheckCircle2, XCircle, Info } from 'lucide-react';

interface ScenarioDetailProps {
  scenario: SalesScenario;
  onBack: () => void;
}

export const ScenarioDetail: React.FC<ScenarioDetailProps> = ({ scenario, onBack }) => {
  
  // Scroll to top when mounting new scenario
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [scenario.id]);

  return (
    <div className="min-h-screen bg-white pb-12">
      <Header title="Guia Prático" showBack={true} onBack={onBack} />

      <main className="max-w-2xl mx-auto">
        {/* Header Title Section */}
        <div className="bg-slate-900 text-white p-6 pb-8 -mt-1 rounded-b-[2rem] shadow-lg mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
            <h2 className="text-xl font-bold leading-tight relative z-10">
              {scenario.scenario_title}
            </h2>
        </div>

        <div className="px-5 space-y-6">
          
          {/* Block A: Contexto */}
          <section className="bg-slate-50 rounded-xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-3 text-slate-500 font-semibold uppercase tracking-wider text-sm">
              <Info size={16} />
              <h3>Contexto</h3>
            </div>
            <p className="text-slate-700 leading-relaxed">
              {scenario.context_intro}
            </p>
          </section>

          {/* Block B: O que fazer */}
          <section className="bg-emerald-50 rounded-xl overflow-hidden border border-emerald-100 shadow-sm">
            <div className="bg-emerald-100/50 p-4 flex items-center gap-2 text-emerald-800 font-bold border-b border-emerald-100">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              <h3>O QUE FAZER</h3>
            </div>
            <div className="p-5">
              <FormattedText text={scenario.action_do_text} />
            </div>
          </section>

          {/* Block C: O que NÃO fazer */}
          <section className="bg-red-50 rounded-xl overflow-hidden border border-red-100 shadow-sm">
            <div className="bg-red-100/50 p-4 flex items-center gap-2 text-red-800 font-bold border-b border-red-100">
              <XCircle className="w-6 h-6 text-red-600" />
              <h3>O QUE NÃO FAZER</h3>
            </div>
            <div className="p-5">
              <FormattedText text={scenario.action_dont_text} />
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};
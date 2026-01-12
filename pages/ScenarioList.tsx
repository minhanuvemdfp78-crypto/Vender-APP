import React from 'react';
import { SALES_DATA } from '../constants';
import { Header } from '../components/Header';
import { ChevronRight, BookOpen } from 'lucide-react';
import { SalesScenario } from '../types';

interface ScenarioListProps {
  selectedStageLetter: string;
  onSelect: (scenario: SalesScenario) => void;
  onBack: () => void;
}

export const ScenarioList: React.FC<ScenarioListProps> = ({ selectedStageLetter, onSelect, onBack }) => {
  // Filter items based on the full stage string match to distinguish between multiple stages with same letter
  const items = SALES_DATA.filter(item => {
    // If the identifier from navigation is a full stage name, match exactly or by prefix
    if (selectedStageLetter.includes(' – ')) {
        return item.stage === selectedStageLetter || item.stage.startsWith(selectedStageLetter);
    }
    // Fallback for legacy letter-only filtering
    const parts = item.stage.split(' – ');
    return parts[0] === selectedStageLetter;
  });
  
  const currentStageTitle = items[0]?.stage || `Etapa ${selectedStageLetter}`;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header title="VENDER+" showBack={true} onBack={onBack} />
      
      <div className="max-w-2xl mx-auto p-4">
        <div className="mb-6 bg-blue-50 border border-blue-100 p-4 rounded-lg flex items-start gap-3">
          <div className="bg-blue-600 text-white rounded-md p-2 mt-1">
            <BookOpen size={20} />
          </div>
          <div>
            <h2 className="font-bold text-blue-900 text-lg">Menu das Situações</h2>
            <p className="text-blue-700 text-sm font-medium">{currentStageTitle}</p>
          </div>
        </div>

        <div className="space-y-3">
          {items.length > 0 ? (
            items.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelect(item)}
                className="w-full bg-white text-left p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all active:scale-[0.99] flex items-center justify-between group"
              >
                <span className="font-medium text-slate-800 pr-4 leading-snug">
                  {item.scenario_title}
                </span>
                <ChevronRight className="text-slate-300 group-hover:text-blue-500 transition-colors flex-shrink-0" />
              </button>
            ))
          ) : (
            <div className="text-center py-12 text-slate-400">
              Nenhum cenário cadastrado para esta etapa.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
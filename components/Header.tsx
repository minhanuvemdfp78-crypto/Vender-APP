import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppRoute } from '../types';

interface HeaderProps {
  title?: string;
  onBack?: () => void;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title = "VENDER+", onBack, showBack = false }) => {
  return (
    <header className="bg-slate-900 text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-2xl mx-auto relative flex items-center justify-center min-h-[2rem]">
        {showBack && onBack && (
          <button 
            onClick={onBack}
            className="absolute left-0 p-1 hover:bg-slate-700 rounded-full transition-colors"
            aria-label="Voltar"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        <h1 className="text-xl font-bold tracking-wider text-center">{title}</h1>
      </div>
    </header>
  );
};
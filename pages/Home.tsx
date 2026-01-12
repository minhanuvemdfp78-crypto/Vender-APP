import React from 'react';
import { Header } from '../components/Header';
import { Smile, Search, Star, BicepsFlexed, Handshake, RefreshCw, ChevronRight, Lock, Play } from 'lucide-react';

interface HomeProps {
  onNavigate: (stageIdentifier: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const menuItems = [
    { 
      letter: 'V', 
      stageIdentifier: 'V – Valorize a Abordagem Inicial',
      title: 'Valorize a abordagem',
      subtitle: 'A conexão inicial define o jogo',
      meta: 'Etapa 1',
      icon: Smile,
      active: true,
      gradient: 'from-blue-500 to-blue-600',
      shadow: 'shadow-blue-200'
    },
    { 
      letter: 'E', 
      stageIdentifier: 'E – Entenda a Necessidade',
      title: 'Entenda a Necessidade do Cliente',
      subtitle: 'Perguntas que abrem portas',
      meta: 'Etapa 2 • 20 min',
      icon: Search,
      active: true,
      gradient: 'from-indigo-500 to-indigo-600',
      shadow: 'shadow-indigo-200'
    },
    { 
      letter: 'N', 
      stageIdentifier: 'N – Nada menos que Encantar',
      title: 'Nada menos do que encantar o cliente',
      subtitle: 'Supere a expectativa',
      meta: 'Etapa 3 • 10 min',
      icon: Star,
      active: true,
      gradient: 'from-purple-500 to-purple-600',
      shadow: 'shadow-purple-200'
    },
    { 
      letter: 'D', 
      stageIdentifier: 'D – Domine a Negociação',
      title: 'Domine a negociação',
      subtitle: 'Transforme objeções em lucro',
      meta: 'Etapa 4 • 25 min',
      icon: BicepsFlexed,
      active: true,
      gradient: 'from-red-500 to-red-600',
      shadow: 'shadow-red-200'
    },
    { 
      letter: 'E', 
      stageIdentifier: 'E – Encaminhe para o Fechamento',
      title: 'Encaminhe para o Fechamento',
      subtitle: 'A hora da verdade',
      meta: 'Etapa 5 • 15 min',
      icon: Handshake,
      active: true,
      gradient: 'from-emerald-500 to-emerald-600',
      shadow: 'shadow-emerald-200'
    },
    { 
      letter: 'R', 
      stageIdentifier: 'R – Realize o Relacionamento',
      title: 'Realize o relacionamento',
      subtitle: 'Venda hoje e sempre',
      meta: 'Etapa 6 • 10 min',
      icon: RefreshCw,
      active: true,
      gradient: 'from-orange-500 to-orange-600',
      shadow: 'shadow-orange-200'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      <Header showBack={false} />
      
      <main className="flex-1 w-full max-w-xl mx-auto p-6 pb-12">
        {/* Header Section */}
        <div className="mb-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wide uppercase mb-3">
            Treinamento V.E.N.D.E.R.+
          </span>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Sua Jornada</h2>
          <p className="text-slate-500 mt-2 text-sm">Complete as etapas para dominar a metodologia.</p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Continuous Vertical Line */}
          <div className="absolute left-[27px] top-4 bottom-10 w-[2px] bg-slate-200/80 -z-0 rounded-full" />

          <div className="space-y-8">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = item.active;

              return (
                <div key={index} className={`relative flex group ${isActive ? '' : 'opacity-60 grayscale-[0.8] hover:grayscale-0 hover:opacity-80 transition-all duration-300'}`}>
                  
                  {/* Left Column: Badge/Icon */}
                  <div className="mr-6 flex flex-col items-center z-10">
                    <div 
                      className={`
                        w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-4 border-[#F8FAFC]
                        ${isActive 
                          ? `bg-gradient-to-br ${item.gradient} text-white shadow-lg ${item.shadow}/30 scale-110` 
                          : 'bg-slate-200 text-slate-400'}
                        transition-all duration-300 ease-out
                      `}
                    >
                      <span className="text-xl font-bold">{item.letter}</span>
                    </div>
                  </div>

                  {/* Right Column: Card Content */}
                  <button
                    onClick={() => isActive && onNavigate(item.stageIdentifier)}
                    disabled={!isActive}
                    className={`
                      flex-1 text-left relative rounded-2xl transition-all duration-300 w-full overflow-hidden
                      ${isActive 
                        ? 'bg-gradient-to-br from-white via-white to-blue-50 border border-blue-100 shadow-xl shadow-slate-200/60 p-6 translate-y-[-4px]' 
                        : 'bg-transparent border border-slate-200/50 p-5 hover:bg-white hover:shadow-sm'}
                    `}
                  >
                    <div className="relative z-10">
                      {/* Card Header: Meta info */}
                      <div className="flex justify-between items-start mb-2">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                          {item.meta}
                        </span>
                        {isActive ? (
                          <div className="bg-blue-50 text-blue-600 p-1.5 rounded-full animate-pulse">
                            <Play size={14} fill="currentColor" />
                          </div>
                        ) : (
                          <Lock size={16} className="text-slate-300" />
                        )}
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className={`text-lg font-bold mb-1 ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-snug mb-5">
                        {item.subtitle}
                      </p>

                      {/* Action Area (CTA Button - Active Only) */}
                      {isActive && (
                        <div className="inline-flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all transform hover:-translate-y-0.5">
                          Começar agora
                          <ChevronRight size={16} className="ml-1" />
                        </div>
                      )}
                    </div>
                    
                    {/* Decorative Background Icon */}
                    <div className={`absolute right-[-10px] bottom-[-10px] pointer-events-none transition-all duration-500
                      ${isActive ? 'opacity-100 scale-100' : 'opacity-[0.05] scale-150 text-slate-400'}`}>
                        
                      {isActive ? (
                        <>
                          <div className="absolute inset-0 bg-blue-400 blur-3xl opacity-20 rounded-full scale-150 translate-y-4 translate-x-4"></div>
                          <Icon 
                            size={90} 
                            strokeWidth={1.5}
                            className="text-blue-500/80 relative z-0" 
                            fill="currentColor" 
                            fillOpacity={0.15}
                          />
                        </>
                      ) : (
                        item.letter === 'N' ? (
                          <div className="flex -space-x-2">
                            {[...Array(3)].map((_, i) => <Star key={i} size={40} className="fill-current" />)}
                          </div>
                        ) : (
                          <Icon size={64} strokeWidth={1.5} />
                        )
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
import React from 'react';

export const SalesMapBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none flex justify-center items-center overflow-hidden">
      <div className="w-full max-w-lg h-full opacity-[0.08] select-none">
        <svg 
          viewBox="0 0 400 1050" 
          width="100%" 
          height="100%" 
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full text-slate-900 fill-current"
        >
          <defs>
            <marker id="dot" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5">
              <circle cx="5" cy="5" r="5" fill="currentColor" />
            </marker>
          </defs>

          {/* Dotted Path */}
          <path
            d="M 60 80 
               C 180 80, 340 160, 340 230 
               S 180 380, 60 380 
               S 60 530, 340 530 
               S 180 680, 60 680 
               S 60 830, 340 830
               C 340 900, 200 950, 200 980"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />

          {/* Stage 1: V */}
          <circle cx="60" cy="80" r="8" fill="currentColor" />
          <text x="75" y="85" fontSize="16" fontWeight="bold" fontFamily="sans-serif">Valorize a Abordagem</text>
          <text x="75" y="102" fontSize="12" fontFamily="sans-serif">e a necessidade do cliente</text>

          {/* Stage 2: E */}
          <circle cx="340" cy="230" r="8" fill="currentColor" />
          <text x="325" y="225" fontSize="16" fontWeight="bold" textAnchor="end" fontFamily="sans-serif">Entenda a Necessidade</text>
          
          {/* Stage 3: N */}
          <circle cx="60" cy="380" r="8" fill="currentColor" />
          <text x="75" y="385" fontSize="16" fontWeight="bold" fontFamily="sans-serif">Nada menos que</text>
          <text x="75" y="402" fontSize="14" fontFamily="sans-serif">encantar o cliente</text>

          {/* Stage 4: D */}
          <circle cx="340" cy="530" r="8" fill="currentColor" />
          <text x="325" y="525" fontSize="16" fontWeight="bold" textAnchor="end" fontFamily="sans-serif">Domine a Negociação</text>

          {/* Stage 5: E */}
          <circle cx="60" cy="680" r="8" fill="currentColor" />
          <text x="75" y="685" fontSize="16" fontWeight="bold" fontFamily="sans-serif">Encaminhe para</text>
          <text x="75" y="702" fontSize="14" fontFamily="sans-serif">o fechamento</text>

          {/* Stage 6: R */}
          <circle cx="340" cy="830" r="8" fill="currentColor" />
          <text x="325" y="825" fontSize="16" fontWeight="bold" textAnchor="end" fontFamily="sans-serif">Realize o</text>
          <text x="325" y="842" fontSize="14" textAnchor="end" fontFamily="sans-serif">relacionamento</text>

          {/* End: Hashtag */}
          <text x="200" y="1020" fontSize="60" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">#</text>
          <text x="200" y="1040" fontSize="12" textAnchor="middle" fontFamily="sans-serif">VENDA</text>
        </svg>
      </div>
    </div>
  );
};
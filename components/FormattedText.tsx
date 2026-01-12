import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

export const FormattedText: React.FC<FormattedTextProps> = ({ text, className = '' }) => {
  const paragraphs = text.split('\n\n');
  
  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="mb-4 last:mb-0 leading-relaxed text-gray-700">
          {paragraph}
        </p>
      ))}
    </div>
  );
};
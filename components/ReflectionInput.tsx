
import React from 'react';
import { EmotionOption } from '../types';

interface ReflectionInputProps {
  emotionConfig: EmotionOption;
  value: string;
  onChange: (text: string) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export const ReflectionInput: React.FC<ReflectionInputProps> = ({
  emotionConfig,
  value,
  onChange,
  onSubmit,
  isSubmitting
}) => {
  return (
    <div className={`emotion-transition p-6 rounded-3xl border ${emotionConfig.bgClass} ${emotionConfig.borderClass} mb-12`}>
      <h3 className={`text-lg font-semibold mb-3 ${emotionConfig.colorClass}`}>
        Tell me more about feeling {emotionConfig.label.toLowerCase()}...
      </h3>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={emotionConfig.placeholder}
        className="w-full h-32 p-4 rounded-xl border-none bg-white/70 backdrop-blur-sm focus:ring-2 focus:ring-opacity-50 focus:ring-current outline-none resize-none transition-all placeholder:text-gray-400"
        style={{ color: 'inherit' }}
      />
      <div className="mt-4 flex justify-end">
        <button
          onClick={onSubmit}
          disabled={isSubmitting || !value.trim()}
          className={`
            px-8 py-2 rounded-full font-medium transition-all
            ${isSubmitting || !value.trim()
              ? 'bg-gray-300 text-white cursor-not-allowed'
              : `bg-white border ${emotionConfig.borderClass} ${emotionConfig.colorClass} hover:shadow-md active:scale-95`
            }
          `}
        >
          {isSubmitting ? (
            <div className="flex items-center space-x-2">
              <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Listening...</span>
            </div>
          ) : 'Save Reflection'}
        </button>
      </div>
    </div>
  );
};


import React from 'react';
import { EMOTIONS } from '../constants';
import { EmotionType } from '../types';

interface EmotionSelectorProps {
  selectedEmotion: EmotionType;
  onSelect: (type: EmotionType) => void;
}

export const EmotionSelector: React.FC<EmotionSelectorProps> = ({ selectedEmotion, onSelect }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">
      {EMOTIONS.map((emotion) => {
        const isSelected = selectedEmotion === emotion.type;
        return (
          <button
            key={emotion.type}
            onClick={() => onSelect(emotion.type)}
            className={`
              emotion-transition flex flex-col items-center justify-center 
              p-4 rounded-2xl border-2 w-24 sm:w-28
              ${isSelected 
                ? `${emotion.bgClass} ${emotion.borderClass} ${emotion.colorClass} shadow-sm scale-105` 
                : 'bg-white border-transparent text-gray-400 hover:border-gray-100 hover:bg-gray-50'
              }
            `}
          >
            <span className="text-3xl mb-1">{emotion.emoji}</span>
            <span className="text-sm font-medium">{emotion.label}</span>
          </button>
        );
      })}
    </div>
  );
};

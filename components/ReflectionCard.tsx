
import React from 'react';
import { Reflection, EmotionOption } from '../types';
import { EMOTIONS } from '../constants';

interface ReflectionCardProps {
  reflection: Reflection;
}

export const ReflectionCard: React.FC<ReflectionCardProps> = ({ reflection }) => {
  const emotionConfig = EMOTIONS.find(e => e.type === reflection.emotion) || EMOTIONS[4];
  const dateString = new Date(reflection.timestamp).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-full ${emotionConfig.bgClass}`}>
            <span className="text-2xl leading-none">{emotionConfig.emoji}</span>
          </div>
          <div>
            <span className={`text-sm font-semibold uppercase tracking-wider ${emotionConfig.colorClass}`}>
              {emotionConfig.label}
            </span>
            <p className="text-xs text-gray-400">{dateString}</p>
          </div>
        </div>
      </div>
      
      <div className="mb-6">
        <p className="text-gray-700 leading-relaxed italic">
          "{reflection.text}"
        </p>
      </div>

      <div className={`p-4 rounded-xl border-l-4 ${emotionConfig.bgClass} ${emotionConfig.borderClass}`}>
        <p className={`text-sm leading-relaxed ${emotionConfig.colorClass} opacity-90`}>
          {reflection.aiResponse}
        </p>
      </div>
    </div>
  );
};

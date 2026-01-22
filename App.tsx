
import React, { useState, useEffect, useCallback } from 'react';
import { EmotionType, Reflection } from './types';
import { EMOTIONS } from './constants';
import { EmotionSelector } from './components/EmotionSelector';
import { ReflectionInput } from './components/ReflectionInput';
import { ReflectionCard } from './components/ReflectionCard';
import { generateCompanionResponse } from './services/gemini';

const App: React.FC = () => {
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType>(EmotionType.CALM);
  const [reflectionText, setReflectionText] = useState('');
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load reflections from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('serenity_reflections');
    if (saved) {
      try {
        setReflections(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved reflections", e);
      }
    }
  }, []);

  // Save reflections to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('serenity_reflections', JSON.stringify(reflections));
  }, [reflections]);

  const handleSubmit = useCallback(async () => {
    if (!reflectionText.trim()) return;

    setIsSubmitting(true);
    try {
      const aiResponse = await generateCompanionResponse(selectedEmotion, reflectionText);
      
      const newReflection: Reflection = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        emotion: selectedEmotion,
        text: reflectionText,
        aiResponse
      };

      setReflections(prev => [newReflection, ...prev]);
      setReflectionText('');
    } catch (error) {
      console.error("Error saving reflection:", error);
    } finally {
      setIsSubmitting(false);
    }
  }, [selectedEmotion, reflectionText]);

  const currentEmotionConfig = EMOTIONS.find(e => e.type === selectedEmotion) || EMOTIONS[4];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20 px-4 pt-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-700 mb-2">Serenity Journal</h1>
          <p className="text-slate-400 font-light">A gentle space to reflect and find balance.</p>
        </header>

        {/* Emotion Selection */}
        <section className="mb-10">
          <h2 className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-6">How are you feeling?</h2>
          <EmotionSelector 
            selectedEmotion={selectedEmotion} 
            onSelect={setSelectedEmotion} 
          />
        </section>

        {/* Input Area */}
        <ReflectionInput
          emotionConfig={currentEmotionConfig}
          value={reflectionText}
          onChange={setReflectionText}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />

        {/* Past Reflections */}
        <section>
          {reflections.length > 0 ? (
            <>
              <h2 className="text-lg font-display font-semibold text-slate-500 mb-6 px-2">Your Journey</h2>
              <div className="space-y-4">
                {reflections.map((reflection) => (
                  <ReflectionCard key={reflection.id} reflection={reflection} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16 opacity-40">
              <div className="text-5xl mb-4">🍃</div>
              <p className="italic">Your thoughts will appear here when you're ready to share.</p>
            </div>
          )}
        </section>
      </div>

      {/* Footer / Info */}
      <footer className="max-w-2xl mx-auto mt-20 text-center text-slate-300 text-sm">
        <p>&copy; {new Date().getFullYear()} Serenity Journal. Your reflections are stored locally.</p>
      </footer>
    </div>
  );
};

export default App;

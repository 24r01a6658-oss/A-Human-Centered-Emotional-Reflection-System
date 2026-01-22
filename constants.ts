
import { EmotionType, EmotionOption } from './types';

export const EMOTIONS: EmotionOption[] = [
  {
    type: EmotionType.SAD,
    label: 'Sad',
    emoji: '😢',
    placeholder: 'What is weighing on your heart today? It is okay to not be okay.',
    colorClass: 'text-blue-600',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200'
  },
  {
    type: EmotionType.ANXIOUS,
    label: 'Anxious',
    emoji: '😰',
    placeholder: 'What thoughts are racing through your mind? Let us get them onto paper.',
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-50',
    borderClass: 'border-purple-200'
  },
  {
    type: EmotionType.ANGRY,
    label: 'Angry',
    emoji: '😡',
    placeholder: 'What feels unfair or frustrating right now? Express it safely here.',
    colorClass: 'text-rose-600',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-200'
  },
  {
    type: EmotionType.JOYFUL,
    label: 'Joyful',
    emoji: '😊',
    placeholder: 'What is lighting you up today? Celebrate the good moments.',
    colorClass: 'text-amber-600',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-200'
  },
  {
    type: EmotionType.CALM,
    label: 'Calm',
    emoji: '😌',
    placeholder: 'Describe this peace. What is helping you feel grounded right now?',
    colorClass: 'text-teal-600',
    bgClass: 'bg-teal-50',
    borderClass: 'border-teal-200'
  },
  {
    type: EmotionType.HOPEFUL,
    label: 'Hopeful',
    emoji: '✨',
    placeholder: 'What possibilities are you looking forward to? Keep that spark alive.',
    colorClass: 'text-sky-600',
    bgClass: 'bg-sky-50',
    borderClass: 'border-sky-200'
  }
];

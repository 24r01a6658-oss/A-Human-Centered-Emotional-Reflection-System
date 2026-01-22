
export enum EmotionType {
  SAD = 'sad',
  ANXIOUS = 'anxious',
  ANGRY = 'angry',
  JOYFUL = 'joyful',
  CALM = 'calm',
  HOPEFUL = 'hopeful'
}

export interface EmotionOption {
  type: EmotionType;
  label: string;
  emoji: string;
  placeholder: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
}

export interface Reflection {
  id: string;
  timestamp: number;
  emotion: EmotionType;
  text: string;
  aiResponse: string;
}

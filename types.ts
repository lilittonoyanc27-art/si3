export interface Lesson {
  id: string;
  titleArm: string;
  titleEsp: string;
  content: string;
  points: string[];
  examples: {
    esp: string;
    arm: string;
    explanation?: string;
  }[];
}

export interface VocabularyItem {
  word: string;
  gender: 'el' | 'la';
  meaning: string;
}

export interface VerbConjugation {
  verb: string;
  meaning: string;
  conjugations: {
    pronounArm: string;
    pronounEsp: string;
    reflexive: string;
    haber: string;
    participio: string;
  }[];
}

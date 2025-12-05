// Core types for numeral systems

export interface NumeralSystem {
  id: string;
  name: string;
  culture: string;
  base: number;
  description: string;
  historicalContext: string;
  
  // Structural properties
  symbols: string[];
  rules: ConstructionRule[];
  morphology: MorphologyType;
  
  // Examples
  examples: NumeralExample[];
  
  // Metadata
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
}

export type MorphologyType = 
  | 'additive'           // Roman: VII = 5 + 1 + 1
  | 'positional'         // Arabic: 123 = 1×100 + 2×10 + 3
  | 'multiplicative'     // Chinese: 三十 = 3 × 10
  | 'subtractive'        // Roman: IV = 5 - 1
  | 'vigesimal'          // Mayan (base-20)
  | 'mixed'              // Combination of above
  | 'verbal';            // Yoruba (linguistic-based)

export interface ConstructionRule {
  id: string;
  description: string;
  pattern: string;
  examples: string[];
  priority: number;
}

export interface NumeralExample {
  arabic: number;
  representation: string;
  breakdown: string;
  explanation: string;
}

export interface ConversionStep {
  step: number;
  description: string;
  operation: string;
  result: string;
}

export interface ConversionResult {
  input: number | string;
  output: string | number;
  system: string;
  steps: ConversionStep[];
  explanation: string;
}

// Practice Zone types

export interface Puzzle {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'olympiad';
  type: PuzzleType;
  description: string;
  problem: string;
  hints: string[];
  solution: string;
  explanation: string;
  system?: string; // Related numeral system if applicable
  tags: string[];
}

export type PuzzleType =
  | 'pattern-identification'
  | 'number-construction'
  | 'conversion'
  | 'rule-inference'
  | 'olympiad-style';

export interface UserProgress {
  systemsViewed: string[];
  conversionsCompleted: number;
  puzzlesSolved: string[];
  currentLevel: number;
}

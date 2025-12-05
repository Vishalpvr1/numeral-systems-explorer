import { NumeralSystem } from '../types';

export const numeralSystems: NumeralSystem[] = [
  {
    id: 'roman',
    name: 'Roman Numerals',
    culture: 'Ancient Rome',
    base: 10,
    description: 'Ancient Roman numeral system using letters to represent values',
    historicalContext: 'Used throughout the Roman Empire and medieval Europe. Still used today for clocks, book chapters, and formal numbering.',
    symbols: ['I', 'V', 'X', 'L', 'C', 'D', 'M'],
    morphology: 'mixed',
    difficulty: 'beginner',
    tags: ['european', 'ancient', 'additive', 'subtractive'],
    rules: [
      {
        id: 'roman-1',
        description: 'Basic symbols represent fixed values',
        pattern: 'I=1, V=5, X=10, L=50, C=100, D=500, M=1000',
        examples: ['I = 1', 'V = 5', 'X = 10'],
        priority: 1
      },
      {
        id: 'roman-2',
        description: 'Smaller value before larger means subtraction',
        pattern: 'IV, IX, XL, XC, CD, CM',
        examples: ['IV = 4', 'IX = 9', 'XL = 40', 'XC = 90'],
        priority: 2
      },
      {
        id: 'roman-3',
        description: 'Same symbols can repeat up to 3 times',
        pattern: 'III = 3, XXX = 30, CCC = 300',
        examples: ['III = 3', 'XXX = 30', 'MMM = 3000'],
        priority: 3
      }
    ],
    examples: [
      {
        arabic: 14,
        representation: 'XIV',
        breakdown: 'X + IV',
        explanation: '10 + (5-1) = 14'
      },
      {
        arabic: 1994,
        representation: 'MCMXCIV',
        breakdown: 'M + CM + XC + IV',
        explanation: '1000 + (1000-100) + (100-10) + (5-1) = 1994'
      },
      {
        arabic: 444,
        representation: 'CDXLIV',
        breakdown: 'CD + XL + IV',
        explanation: '(500-100) + (50-10) + (5-1) = 444'
      }
    ]
  },
  {
    id: 'mayan',
    name: 'Mayan Numerals',
    culture: 'Ancient Maya Civilization',
    base: 20,
    description: 'Vigesimal (base-20) system using dots and bars',
    historicalContext: 'Developed by the Maya civilization of Mesoamerica. One of the first systems to use a zero symbol. Used in their sophisticated calendar systems.',
    symbols: ['•', '—', '𝍠'],
    morphology: 'vigesimal',
    difficulty: 'intermediate',
    tags: ['mesoamerican', 'ancient', 'vigesimal', 'positional'],
    rules: [
      {
        id: 'mayan-1',
        description: 'Dot represents 1, bar represents 5',
        pattern: '• = 1, — = 5',
        examples: ['• = 1', '•• = 2', '— = 5', '—• = 6'],
        priority: 1
      },
      {
        id: 'mayan-2',
        description: 'Shell symbol represents zero',
        pattern: '𝍠 = 0',
        examples: ['𝍠 = 0'],
        priority: 2
      },
      {
        id: 'mayan-3',
        description: 'Numbers 1-19 built using dots and bars',
        pattern: 'Combine up to 3 bars (15) and 4 dots (4) for 19',
        examples: ['— — = 10', '— — — = 15', '— — — •••• = 19'],
        priority: 3
      },
      {
        id: 'mayan-4',
        description: 'Vertical positional system: bottom = 1s, next = 20s, next = 400s',
        pattern: 'Each level multiplies by 20',
        examples: ['20 = one dot at second level', '400 = one dot at third level'],
        priority: 4
      }
    ],
    examples: [
      {
        arabic: 0,
        representation: '𝍠',
        breakdown: 'Shell symbol',
        explanation: 'The Maya were among the first to use a zero symbol'
      },
      {
        arabic: 13,
        representation: '— — •••',
        breakdown: '5 + 5 + 3',
        explanation: 'Two bars (10) plus three dots (3) = 13'
      },
      {
        arabic: 25,
        representation: '•\n—',
        breakdown: '1×20 + 5',
        explanation: 'One dot in the 20s place, one bar (5) in the 1s place'
      }
    ]
  },
  {
    id: 'chinese',
    name: 'Chinese Numerals',
    culture: 'China',
    base: 10,
    description: 'Multiplicative-additive system using Chinese characters',
    historicalContext: 'Used for over 3000 years in China and influenced neighboring cultures. Still actively used in Chinese writing today.',
    symbols: ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千', '万'],
    morphology: 'multiplicative',
    difficulty: 'intermediate',
    tags: ['asian', 'logographic', 'multiplicative', 'modern'],
    rules: [
      {
        id: 'chinese-1',
        description: 'Basic digits 1-9',
        pattern: '一(1), 二(2), 三(3), 四(4), 五(5), 六(6), 七(7), 八(8), 九(9)',
        examples: ['一 = 1', '五 = 5', '九 = 9'],
        priority: 1
      },
      {
        id: 'chinese-2',
        description: 'Powers of 10 have specific characters',
        pattern: '十(10), 百(100), 千(1000), 万(10000)',
        examples: ['十 = 10', '百 = 100', '千 = 1000'],
        priority: 2
      },
      {
        id: 'chinese-3',
        description: 'Multiplication: digit + power',
        pattern: 'digit × power of ten',
        examples: ['三十 = 3×10 = 30', '五百 = 5×100 = 500', '七千 = 7×1000 = 7000'],
        priority: 3
      },
      {
        id: 'chinese-4',
        description: 'Addition: combine multiplicative units',
        pattern: 'Add from left to right',
        examples: ['二十三 = 20 + 3 = 23', '五百六十 = 500 + 60 = 560'],
        priority: 4
      }
    ],
    examples: [
      {
        arabic: 35,
        representation: '三十五',
        breakdown: '三十 + 五',
        explanation: '(3×10) + 5 = 35'
      },
      {
        arabic: 248,
        representation: '二百四十八',
        breakdown: '二百 + 四十 + 八',
        explanation: '(2×100) + (4×10) + 8 = 248'
      },
      {
        arabic: 5009,
        representation: '五千〇九',
        breakdown: '五千 + 〇 + 九',
        explanation: '(5×1000) + 0 + 9 = 5009. Note: 〇 explicitly shows zero'
      }
    ]
  },
  {
    id: 'babylonian',
    name: 'Babylonian Numerals',
    culture: 'Ancient Mesopotamia',
    base: 60,
    description: 'Sexagesimal (base-60) cuneiform system',
    historicalContext: 'Developed around 3000 BCE. The base-60 system still influences how we measure time and angles today (60 seconds, 60 minutes, 360 degrees).',
    symbols: ['𒁹', '𒌋'],
    morphology: 'positional',
    difficulty: 'advanced',
    tags: ['mesopotamian', 'ancient', 'sexagesimal', 'cuneiform'],
    rules: [
      {
        id: 'babylonian-1',
        description: 'Vertical wedge represents 1, chevron represents 10',
        pattern: '𒁹 = 1, 𒌋 = 10',
        examples: ['𒁹 = 1', '𒌋 = 10', '𒌋𒌋 = 20'],
        priority: 1
      },
      {
        id: 'babylonian-2',
        description: 'Numbers 1-59 built additively',
        pattern: 'Combine wedges and chevrons',
        examples: ['𒌋𒌋𒌋𒁹𒁹 = 32', '𒌋𒌋𒌋𒌋𒌋𒁹𒁹𒁹 = 53'],
        priority: 2
      },
      {
        id: 'babylonian-3',
        description: 'Positional system with base 60',
        pattern: 'Each position is 60 times the previous',
        examples: ['Position 1 = 1s', 'Position 2 = 60s', 'Position 3 = 3600s'],
        priority: 3
      }
    ],
    examples: [
      {
        arabic: 23,
        representation: '𒌋𒌋𒁹𒁹𒁹',
        breakdown: '20 + 3',
        explanation: 'Two chevrons (20) plus three wedges (3) = 23'
      },
      {
        arabic: 75,
        representation: '𒁹 𒌋𒌋𒁹',
        breakdown: '1×60 + 15',
        explanation: 'One wedge in 60s position (60) + one chevron and five wedges (15) = 75'
      },
      {
        arabic: 3661,
        representation: '𒁹 𒁹 𒁹',
        breakdown: '1×3600 + 1×60 + 1',
        explanation: 'Positional: 1 in 3600s place, 1 in 60s place, 1 in 1s place'
      }
    ]
  },
  {
    id: 'yoruba',
    name: 'Yoruba Numerals',
    culture: 'Yoruba People (West Africa)',
    base: 20,
    description: 'Complex vigesimal system with subtractive elements',
    historicalContext: 'Indigenous to the Yoruba people of Nigeria and Benin. Features unique subtraction-based construction for certain numbers, reflecting sophisticated linguistic patterns.',
    symbols: [],
    morphology: 'verbal',
    difficulty: 'advanced',
    tags: ['african', 'linguistic', 'vigesimal', 'subtractive'],
    rules: [
      {
        id: 'yoruba-1',
        description: 'Base numbers',
        pattern: 'ọkan(1), eji(2), ẹta(3), ẹrin(4), arun(5), ẹfa(6), eje(7), ẹjọ(8), ẹsan(9), ẹwa(10)',
        examples: ['ọkan = 1', 'arun = 5', 'ẹwa = 10'],
        priority: 1
      },
      {
        id: 'yoruba-2',
        description: 'Vigesimal system: ogún = 20',
        pattern: 'ogún(20), ogoji(40), ọgọta(60), ọgọrin(80)',
        examples: ['ogún = 20', 'ogoji = 40'],
        priority: 2
      },
      {
        id: 'yoruba-3',
        description: 'Subtractive construction for certain numbers',
        pattern: '"din" means "minus from"',
        examples: [
          'ọkandinlogun = 1 less than 20 = 19',
          'okandinlogbon = 1 less than 30 = 29'
        ],
        priority: 3
      },
      {
        id: 'yoruba-4',
        description: 'Complex combinations',
        pattern: 'Mix additive and subtractive',
        examples: ['ẹẹdogbon = 10+20 = 30', 'aadọrin = 80-20+10 = 70'],
        priority: 4
      }
    ],
    examples: [
      {
        arabic: 15,
        representation: 'ẹẹdogun',
        breakdown: 'ẹẹ(10) + dilogun(towards 20)',
        explanation: 'Complex construction meaning "10 towards 20"'
      },
      {
        arabic: 19,
        representation: 'ọkandinlogun',
        breakdown: 'ọkan(1) + din(less) + logun(from 20)',
        explanation: 'One less than twenty: 20 - 1 = 19'
      },
      {
        arabic: 45,
        representation: 'ẹẹdogoji',
        breakdown: 'ẹẹdó(10+) + ogoji(40)',
        explanation: '10 added to 40 (actually 5 to 40 in some dialects)'
      }
    ]
  },
  {
    id: 'inuktitut',
    name: 'Inuktitut Numerals',
    culture: 'Inuit People (Arctic)',
    base: 20,
    description: 'Vigesimal system of the Inuit language',
    historicalContext: 'Used by Inuit peoples across the Arctic regions of Canada, Greenland, and Alaska. Reflects the vigesimal counting common to many indigenous American languages.',
    symbols: [],
    morphology: 'vigesimal',
    difficulty: 'intermediate',
    tags: ['arctic', 'indigenous', 'linguistic', 'vigesimal'],
    rules: [
      {
        id: 'inuktitut-1',
        description: 'Base numbers 1-10',
        pattern: 'atausiq(1), marluk(2), pingasut(3), sisamat(4), tallimat(5), etc.',
        examples: ['atausiq = 1', 'marluk = 2', 'pingasut = 3'],
        priority: 1
      },
      {
        id: 'inuktitut-2',
        description: 'Base-20 system',
        pattern: 'qula(20), uses "a person\'s fingers and toes"',
        examples: ['qula = 20', 'marlunnik qula = 40 (2×20)'],
        priority: 2
      },
      {
        id: 'inuktitut-3',
        description: 'Numbers 11-19 use "10 and ..."',
        pattern: 'qulit + base number',
        examples: ['qulit atausiq = 11 (10+1)', 'qulit marluk = 12 (10+2)'],
        priority: 3
      }
    ],
    examples: [
      {
        arabic: 7,
        representation: 'tallimat marluk',
        breakdown: 'tallimat(5) + marluk(2)',
        explanation: 'Five and two = 7'
      },
      {
        arabic: 15,
        representation: 'akimiaq',
        breakdown: 'Special word for 15',
        explanation: 'Has its own word rather than 10+5 construction'
      },
      {
        arabic: 23,
        representation: 'qula pingasullu',
        breakdown: 'qula(20) + pingasullu(3 more)',
        explanation: 'Twenty and three more = 23'
      }
    ]
  },
  {
    id: 'egyptian',
    name: 'Egyptian Hieroglyphic Numerals',
    culture: 'Ancient Egypt',
    base: 10,
    description: 'Additive decimal system using hieroglyphic symbols',
    historicalContext: 'Used in ancient Egypt from around 3000 BCE. Each power of 10 had its own hieroglyphic symbol, allowing representation of large numbers.',
    symbols: ['𓏺', '𓎆', '𓍢', '𓆼', '𓂭', '𓃾', '𓁨'],
    morphology: 'additive',
    difficulty: 'beginner',
    tags: ['african', 'ancient', 'hieroglyphic', 'additive'],
    rules: [
      {
        id: 'egyptian-1',
        description: 'Each power of 10 has a unique symbol',
        pattern: '𓏺=1, 𓎆=10, 𓍢=100, 𓆼=1000, 𓂭=10000, 𓃾=100000, 𓁨=1000000',
        examples: ['𓏺 = 1', '𓎆 = 10', '𓍢 = 100'],
        priority: 1
      },
      {
        id: 'egyptian-2',
        description: 'Symbols repeat to create values',
        pattern: 'Repeat symbols up to 9 times',
        examples: ['𓏺𓏺𓏺 = 3', '𓎆𓎆 = 20', '𓍢𓍢𓍢 = 300'],
        priority: 2
      },
      {
        id: 'egyptian-3',
        description: 'Purely additive - no subtraction',
        pattern: 'Sum all symbols',
        examples: ['𓍢𓎆𓏺𓏺 = 100+10+1+1 = 112'],
        priority: 3
      }
    ],
    examples: [
      {
        arabic: 23,
        representation: '𓎆𓎆𓏺𓏺𓏺',
        breakdown: '𓎆𓎆(20) + 𓏺𓏺𓏺(3)',
        explanation: 'Two tens (20) plus three ones (3) = 23'
      },
      {
        arabic: 1245,
        representation: '𓆼𓍢𓍢𓎆𓎆𓎆𓎆𓏺𓏺𓏺𓏺𓏺',
        breakdown: '𓆼(1000) + 𓍢𓍢(200) + 𓎆×4(40) + 𓏺×5(5)',
        explanation: '1000 + 200 + 40 + 5 = 1245'
      }
    ]
  },
  {
    id: 'greek',
    name: 'Greek Alphabetic Numerals',
    culture: 'Ancient Greece',
    base: 10,
    description: 'Alphabetic numeral system using Greek letters',
    historicalContext: 'Used from around 800 BCE. Letters of the Greek alphabet represent numbers 1-9, 10-90, and 100-900.',
    symbols: ['α', 'β', 'γ', 'δ', 'ε', 'ϛ', 'ζ', 'η', 'θ', 'ι', 'κ', 'λ', 'μ', 'ν', 'ξ', 'ο', 'π', 'ϟ', 'ρ', 'σ', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω', 'ϡ'],
    morphology: 'additive',
    difficulty: 'intermediate',
    tags: ['european', 'ancient', 'alphabetic', 'additive'],
    rules: [
      {
        id: 'greek-1',
        description: 'Letters α-θ represent 1-9',
        pattern: 'α(1), β(2), γ(3), δ(4), ε(5), ϛ(6), ζ(7), η(8), θ(9)',
        examples: ['α = 1', 'ε = 5', 'θ = 9'],
        priority: 1
      },
      {
        id: 'greek-2',
        description: 'Letters ι-ϟ represent 10-90',
        pattern: 'ι(10), κ(20), λ(30), μ(40), ν(50), ξ(60), ο(70), π(80), ϟ(90)',
        examples: ['ι = 10', 'ν = 50', 'ϟ = 90'],
        priority: 2
      },
      {
        id: 'greek-3',
        description: 'Letters ρ-ϡ represent 100-900',
        pattern: 'ρ(100), σ(200), τ(300), υ(400), φ(500), χ(600), ψ(700), ω(800), ϡ(900)',
        examples: ['ρ = 100', 'φ = 500', 'ω = 800'],
        priority: 3
      },
      {
        id: 'greek-4',
        description: 'Combine letters additively',
        pattern: 'Write from left to right: hundreds + tens + ones',
        examples: ['τμδ = 300+40+4 = 344'],
        priority: 4
      }
    ],
    examples: [
      {
        arabic: 17,
        representation: 'ιζ',
        breakdown: 'ι(10) + ζ(7)',
        explanation: 'Ten plus seven = 17'
      },
      {
        arabic: 256,
        representation: 'σνϛ',
        breakdown: 'σ(200) + ν(50) + ϛ(6)',
        explanation: '200 + 50 + 6 = 256'
      },
      {
        arabic: 888,
        representation: 'ωπη',
        breakdown: 'ω(800) + π(80) + η(8)',
        explanation: '800 + 80 + 8 = 888'
      }
    ]
  }
];

export const getNumeralSystemById = (id: string): NumeralSystem | undefined => {
  return numeralSystems.find(system => system.id === id);
};

export const getNumeralSystemsByDifficulty = (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
  return numeralSystems.filter(system => system.difficulty === difficulty);
};

export const getNumeralSystemsByTag = (tag: string) => {
  return numeralSystems.filter(system => system.tags.includes(tag));
};

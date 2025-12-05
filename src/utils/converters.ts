import { ConversionResult, ConversionStep } from '../types';

// Roman Numeral Converter
export class RomanConverter {
  private static readonly VALUES: [string, number][] = [
    ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400],
    ['C', 100], ['XC', 90], ['L', 50], ['XL', 40],
    ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]
  ];

  static toRoman(num: number): ConversionResult {
    if (num <= 0 || num >= 4000) {
      throw new Error('Number must be between 1 and 3999');
    }

    const steps: ConversionStep[] = [];
    let result = '';
    let remaining = num;
    let stepNum = 1;

    for (const [roman, value] of this.VALUES) {
      while (remaining >= value) {
        result += roman;
        remaining -= value;
        
        steps.push({
          step: stepNum++,
          description: `Subtract ${value} and add ${roman}`,
          operation: `${remaining + value} - ${value} = ${remaining}`,
          result: result
        });
      }
    }

    return {
      input: num,
      output: result,
      system: 'roman',
      steps,
      explanation: `Converted ${num} to Roman numerals by repeatedly subtracting the largest possible values and adding their symbols.`
    };
  }

  static fromRoman(roman: string): ConversionResult {
    const steps: ConversionStep[] = [];
    let result = 0;
    let stepNum = 1;
    
    const upperRoman = roman.toUpperCase();
    
    for (let i = 0; i < upperRoman.length; i++) {
      const current = this.symbolValue(upperRoman[i]);
      const next = i + 1 < upperRoman.length ? this.symbolValue(upperRoman[i + 1]) : 0;
      
      if (current < next) {
        result -= current;
        steps.push({
          step: stepNum++,
          description: `${upperRoman[i]} before ${upperRoman[i+1]} means subtraction`,
          operation: `${result + current} - ${current} = ${result}`,
          result: result.toString()
        });
      } else {
        result += current;
        steps.push({
          step: stepNum++,
          description: `Add value of ${upperRoman[i]}`,
          operation: `${result - current} + ${current} = ${result}`,
          result: result.toString()
        });
      }
    }

    return {
      input: roman,
      output: result,
      system: 'roman',
      steps,
      explanation: `Converted Roman numeral ${roman} by adding values, applying subtraction rule where smaller symbols precede larger ones.`
    };
  }

  private static symbolValue(symbol: string): number {
    const map: { [key: string]: number } = {
      'I': 1, 'V': 5, 'X': 10, 'L': 50,
      'C': 100, 'D': 500, 'M': 1000
    };
    return map[symbol] || 0;
  }
}

// Mayan Numeral Converter
export class MayanConverter {
  static toMayan(num: number): ConversionResult {
    if (num < 0) {
      throw new Error('Number must be non-negative');
    }

    const steps: ConversionStep[] = [];
    const levels: number[] = [];
    let remaining = num;
    let stepNum = 1;

    // Convert to base-20 digits
    if (num === 0) {
      levels.push(0);
    } else {
      while (remaining > 0) {
        const digit = remaining % 20;
        levels.unshift(digit);
        
        steps.push({
          step: stepNum++,
          description: `Extract base-20 digit`,
          operation: `${remaining} mod 20 = ${digit}, then ${remaining} ÷ 20 = ${Math.floor(remaining / 20)}`,
          result: `Digit: ${digit}`
        });
        
        remaining = Math.floor(remaining / 20);
      }
    }

    // Convert each digit to Mayan symbols
    const mayanRepresentation = levels.map((digit, index) => {
      const symbol = this.digitToSymbol(digit);
      steps.push({
        step: stepNum++,
        description: `Convert digit ${digit} at position ${levels.length - index - 1} (×${Math.pow(20, levels.length - index - 1)})`,
        operation: `${digit} → ${symbol}`,
        result: symbol
      });
      return symbol;
    }).join(' | ');

    return {
      input: num,
      output: mayanRepresentation,
      system: 'mayan',
      steps,
      explanation: `Converted ${num} to Mayan base-20 system. Each level represents a power of 20, with dots (•) for 1 and bars (—) for 5.`
    };
  }

  private static digitToSymbol(digit: number): string {
    if (digit === 0) return '𝍠';
    
    const bars = Math.floor(digit / 5);
    const dots = digit % 5;
    
    return '—'.repeat(bars) + '•'.repeat(dots);
  }

  static fromMayan(mayan: string): ConversionResult {
    const steps: ConversionStep[] = [];
    const levels = mayan.split('|').map(s => s.trim());
    let result = 0;
    let stepNum = 1;

    for (let i = 0; i < levels.length; i++) {
      const power = levels.length - 1 - i;
      const digitValue = this.symbolToDigit(levels[i]);
      const contribution = digitValue * Math.pow(20, power);
      
      result += contribution;
      
      steps.push({
        step: stepNum++,
        description: `Level ${i + 1} (×${Math.pow(20, power)})`,
        operation: `${digitValue} × ${Math.pow(20, power)} = ${contribution}`,
        result: result.toString()
      });
    }

    return {
      input: mayan,
      output: result,
      system: 'mayan',
      steps,
      explanation: `Converted Mayan numerals by interpreting each level as a power of 20.`
    };
  }

  private static symbolToDigit(symbol: string): number {
    if (symbol === '𝍠') return 0;
    
    const bars = (symbol.match(/—/g) || []).length;
    const dots = (symbol.match(/•/g) || []).length;
    
    return bars * 5 + dots;
  }
}

// Chinese Numeral Converter
export class ChineseConverter {
  private static readonly DIGITS = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  private static readonly POWERS = [
    { char: '万', value: 10000 },
    { char: '千', value: 1000 },
    { char: '百', value: 100 },
    { char: '十', value: 10 }
  ];

  static toChinese(num: number): ConversionResult {
    if (num < 0 || num >= 100000) {
      throw new Error('Number must be between 0 and 99999');
    }

    const steps: ConversionStep[] = [];
    let result = '';
    let stepNum = 1;

    if (num === 0) {
      return {
        input: num,
        output: '〇',
        system: 'chinese',
        steps: [{ step: 1, description: 'Zero is represented as 〇', operation: '0 → 〇', result: '〇' }],
        explanation: 'Zero has a special symbol in Chinese numerals.'
      };
    }

    let remaining = num;
    let needZero = false;

    for (const { char, value } of this.POWERS) {
      const digit = Math.floor(remaining / value);
      
      if (digit > 0) {
        if (digit > 1 || value === 10) {
          result += this.DIGITS[digit];
          steps.push({
            step: stepNum++,
            description: `Add digit ${digit}`,
            operation: `${remaining} ÷ ${value} = ${digit}`,
            result: result
          });
        }
        
        result += char;
        steps.push({
          step: stepNum++,
          description: `Add power marker for ${value}`,
          operation: `Multiply ${digit} × ${value}`,
          result: result
        });
        
        remaining %= value;
        needZero = remaining > 0 && remaining < value / 10;
      } else if (needZero && remaining > 0) {
        result += '〇';
        steps.push({
          step: stepNum++,
          description: 'Add zero placeholder',
          operation: 'Insert 〇 for missing position',
          result: result
        });
        needZero = false;
      }
    }

    if (remaining > 0) {
      result += this.DIGITS[remaining];
      steps.push({
        step: stepNum++,
        description: `Add final digit ${remaining}`,
        operation: `${remaining} → ${this.DIGITS[remaining]}`,
        result: result
      });
    }

    return {
      input: num,
      output: result,
      system: 'chinese',
      steps,
      explanation: `Converted ${num} using Chinese multiplicative-additive system where digits multiply powers of 10.`
    };
  }

  static fromChinese(chinese: string): ConversionResult {
    const steps: ConversionStep[] = [];
    let result = 0;
    let currentNumber = 0;
    let stepNum = 1;

    for (let i = 0; i < chinese.length; i++) {
      const char = chinese[i];
      const digitIndex = this.DIGITS.indexOf(char);
      
      if (digitIndex !== -1) {
        currentNumber = digitIndex;
        steps.push({
          step: stepNum++,
          description: `Read digit`,
          operation: `${char} = ${digitIndex}`,
          result: currentNumber.toString()
        });
      } else {
        const power = this.POWERS.find(p => p.char === char);
        if (power) {
          if (currentNumber === 0) currentNumber = 1;
          const contribution = currentNumber * power.value;
          result += contribution;
          
          steps.push({
            step: stepNum++,
            description: `Multiply by ${power.value}`,
            operation: `${currentNumber} × ${power.value} = ${contribution}`,
            result: result.toString()
          });
          
          currentNumber = 0;
        }
      }
    }

    if (currentNumber > 0) {
      result += currentNumber;
      steps.push({
        step: stepNum++,
        description: 'Add final digit',
        operation: `${result - currentNumber} + ${currentNumber} = ${result}`,
        result: result.toString()
      });
    }

    return {
      input: chinese,
      output: result,
      system: 'chinese',
      steps,
      explanation: `Converted Chinese numerals by interpreting multiplicative-additive structure.`
    };
  }
}

// Egyptian Hieroglyphic Converter
export class EgyptianConverter {
  private static readonly SYMBOLS: [string, number][] = [
    ['𓁨', 1000000],
    ['𓃾', 100000],
    ['𓂭', 10000],
    ['𓆼', 1000],
    ['𓍢', 100],
    ['𓎆', 10],
    ['𓏺', 1]
  ];

  static toEgyptian(num: number): ConversionResult {
    if (num <= 0 || num >= 10000000) {
      throw new Error('Number must be between 1 and 9,999,999');
    }

    const steps: ConversionStep[] = [];
    let result = '';
    let remaining = num;
    let stepNum = 1;

    for (const [symbol, value] of this.SYMBOLS) {
      const count = Math.floor(remaining / value);
      if (count > 0) {
        const symbols = symbol.repeat(count);
        result += symbols;
        
        steps.push({
          step: stepNum++,
          description: `Add ${count} symbol(s) for ${value}`,
          operation: `${count} × ${value} = ${count * value}`,
          result: result
        });
        
        remaining %= value;
      }
    }

    return {
      input: num,
      output: result,
      system: 'egyptian',
      steps,
      explanation: `Converted ${num} to Egyptian hieroglyphics using additive system. Each power of 10 has its own symbol, repeated as needed.`
    };
  }

  static fromEgyptian(egyptian: string): ConversionResult {
    const steps: ConversionStep[] = [];
    let result = 0;
    let stepNum = 1;

    for (const [symbol, value] of this.SYMBOLS) {
      const count = (egyptian.match(new RegExp(symbol, 'g')) || []).length;
      if (count > 0) {
        const contribution = count * value;
        result += contribution;
        
        steps.push({
          step: stepNum++,
          description: `Count ${symbol} symbols`,
          operation: `${count} × ${value} = ${contribution}`,
          result: result.toString()
        });
      }
    }

    return {
      input: egyptian,
      output: result,
      system: 'egyptian',
      steps,
      explanation: `Converted Egyptian numerals by counting each hieroglyphic symbol and summing their values.`
    };
  }
}

// Main converter interface
export class NumeralConverter {
  static convert(input: number | string, systemId: string, toArabic: boolean = false): ConversionResult {
    switch (systemId) {
      case 'roman':
        return toArabic ? RomanConverter.fromRoman(input as string) : RomanConverter.toRoman(input as number);
      
      case 'mayan':
        return toArabic ? MayanConverter.fromMayan(input as string) : MayanConverter.toMayan(input as number);
      
      case 'chinese':
        return toArabic ? ChineseConverter.fromChinese(input as string) : ChineseConverter.toChinese(input as number);
      
      case 'egyptian':
        return toArabic ? EgyptianConverter.fromEgyptian(input as string) : EgyptianConverter.toEgyptian(input as number);
      
      default:
        throw new Error(`Converter not implemented for system: ${systemId}`);
    }
  }

  static getSupportedSystems(): string[] {
    return ['roman', 'mayan', 'chinese', 'egyptian'];
  }
}

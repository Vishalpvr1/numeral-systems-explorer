import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeftRight, AlertCircle, CheckCircle } from 'lucide-react';
import { NumeralConverter } from '../utils/converters';
import { ConversionResult } from '../types';

export default function Converter() {
  const [searchParams] = useSearchParams();
  const initialSystem = searchParams.get('system') || 'roman';

  const [selectedSystem, setSelectedSystem] = useState(initialSystem);
  const [inputValue, setInputValue] = useState('');
  const [toArabic, setToArabic] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState<string>('');

  const supportedSystems = [
    { id: 'roman', name: 'Roman Numerals' },
    { id: 'mayan', name: 'Mayan Numerals' },
    { id: 'chinese', name: 'Chinese Numerals' },
    { id: 'egyptian', name: 'Egyptian Numerals' }
  ];

  const handleConvert = () => {
    setError('');
    setResult(null);

    try {
      if (!inputValue.trim()) {
        setError('Please enter a value to convert');
        return;
      }

      if (toArabic) {
        const conversionResult = NumeralConverter.convert(inputValue, selectedSystem, true);
        setResult(conversionResult);
      } else {
        const number = parseInt(inputValue, 10);
        if (isNaN(number)) {
          setError('Please enter a valid number');
          return;
        }
        const conversionResult = NumeralConverter.convert(number, selectedSystem, false);
        setResult(conversionResult);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during conversion');
    }
  };

  const swapDirection = () => {
    setToArabic(!toArabic);
    setInputValue('');
    setResult(null);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">Numeral Converter</h1>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Convert between Arabic numerals and various cultural numeral systems with step-by-step explanations
        </p>
      </div>

      {/* Main Converter */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 space-y-6">
        {/* System Selection */}
        <div>
          <label className="block text-slate-400 mb-2 text-sm">Select Numeral System</label>
          <select
            value={selectedSystem}
            onChange={(e) => {
              setSelectedSystem(e.target.value);
              setResult(null);
              setError('');
            }}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            {supportedSystems.map(system => (
              <option key={system.id} value={system.id}>{system.name}</option>
            ))}
          </select>
        </div>

        {/* Conversion Direction */}
        <div className="flex items-center justify-center space-x-4">
          <div className="flex-1 text-center">
            <div className={`px-4 py-2 rounded-lg ${!toArabic ? 'bg-blue-600' : 'bg-slate-700'} text-white font-semibold`}>
              {!toArabic ? 'Arabic Numerals' : supportedSystems.find(s => s.id === selectedSystem)?.name}
            </div>
          </div>

          <button
            onClick={swapDirection}
            className="p-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
            title="Swap direction"
          >
            <ArrowLeftRight className="text-white" size={24} />
          </button>

          <div className="flex-1 text-center">
            <div className={`px-4 py-2 rounded-lg ${toArabic ? 'bg-blue-600' : 'bg-slate-700'} text-white font-semibold`}>
              {toArabic ? 'Arabic Numerals' : supportedSystems.find(s => s.id === selectedSystem)?.name}
            </div>
          </div>
        </div>

        {/* Input */}
        <div>
          <label className="block text-slate-400 mb-2 text-sm">
            Enter {toArabic ? 'Numeral' : 'Number'}
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={toArabic ? 'e.g., XIV or 三十五' : 'e.g., 42'}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            onKeyPress={(e) => e.key === 'Enter' && handleConvert()}
          />
        </div>

        {/* Convert Button */}
        <button
          onClick={handleConvert}
          className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
        >
          Convert
        </button>

        {/* Error Message */}
        {error && (
          <div className="flex items-center space-x-2 p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
            <AlertCircle className="text-red-400" size={20} />
            <span className="text-red-300">{error}</span>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="space-y-4 p-4 bg-green-900/20 border border-green-500/50 rounded-lg">
            <div className="flex items-center space-x-2">
              <CheckCircle className="text-green-400" size={24} />
              <h3 className="text-xl font-bold text-white">Conversion Result</h3>
            </div>

            <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 text-center">
              <div className="text-5xl font-bold text-blue-400 mb-2">
                {result.output.toString()}
              </div>
              <div className="text-slate-400">
                from: {result.input.toString()}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-700 rounded-lg p-4">
              <h4 className="text-white font-semibold mb-2">Explanation</h4>
              <p className="text-slate-300 text-sm">{result.explanation}</p>
            </div>

            {/* Steps */}
            {result.steps.length > 0 && (
              <div className="bg-slate-900 border border-slate-700 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-3">Step-by-Step Breakdown</h4>
                <div className="space-y-3">
                  {result.steps.map((step) => (
                    <div
                      key={step.step}
                      className="flex items-start space-x-3 p-3 bg-slate-800 rounded-lg"
                    >
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {step.step}
                      </div>
                      <div className="flex-1">
                        <p className="text-slate-300 text-sm mb-1">{step.description}</p>
                        <p className="text-blue-300 text-xs font-mono">{step.operation}</p>
                        <p className="text-slate-400 text-xs mt-1">Result: {step.result}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick Examples */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Quick Examples</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { num: 7, label: 'Seven' },
            { num: 23, label: 'Twenty-three' },
            { num: 99, label: 'Ninety-nine' },
            { num: 444, label: 'Four hundred forty-four' }
          ].map(({ num, label }) => (
            <button
              key={num}
              onClick={() => {
                setInputValue(num.toString());
                setToArabic(false);
                setError('');
                setResult(null);
              }}
              className="p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-center"
            >
              <div className="text-2xl font-bold text-blue-400">{num}</div>
              <div className="text-xs text-slate-400 mt-1">{label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

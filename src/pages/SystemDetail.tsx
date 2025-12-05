import { useParams, Link } from 'react-router-dom';
import { getNumeralSystemById } from '../data/numeralSystems';
import { ArrowLeft, BookOpen, List, ExternalLink } from 'lucide-react';

export default function SystemDetail() {
  const { systemId } = useParams<{ systemId: string }>();
  const system = systemId ? getNumeralSystemById(systemId) : undefined;

  if (!system) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-white mb-4">System Not Found</h2>
        <Link to="/library" className="text-blue-400 hover:underline">
          ← Back to Library
        </Link>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'advanced': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        to="/library"
        className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back to Library</span>
      </Link>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-800/50 rounded-xl p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">{system.name}</h1>
            <p className="text-xl text-slate-300">{system.culture}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getDifficultyColor(system.difficulty)}`}>
              {system.difficulty}
            </span>
            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/50">
              Base-{system.base}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <BookOpen className="text-blue-400" size={24} />
          <h2 className="text-2xl font-bold text-white">Overview</h2>
        </div>
        <p className="text-slate-300 text-lg leading-relaxed mb-4">{system.description}</p>
        
        <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
          <h3 className="text-white font-semibold mb-2">Historical Context</h3>
          <p className="text-slate-300">{system.historicalContext}</p>
        </div>
      </div>

      {/* Construction Rules */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <List className="text-purple-400" size={24} />
          <h2 className="text-2xl font-bold text-white">Construction Rules</h2>
        </div>
        <div className="space-y-4">
          {system.rules.map((rule, index) => (
            <div
              key={rule.id}
              className="bg-slate-900/50 border border-slate-700 rounded-lg p-4"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-2">{rule.description}</h3>
                  <p className="text-slate-400 text-sm mb-3">
                    <span className="font-mono bg-slate-800 px-2 py-1 rounded">
                      {rule.pattern}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {rule.examples.map((example, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-900/30 text-blue-300 rounded-md text-sm font-mono"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Examples */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Examples</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {system.examples.map((example, index) => (
            <div
              key={index}
              className="bg-slate-900/50 border border-slate-700 rounded-lg p-4"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-3xl font-bold text-blue-400">{example.arabic}</span>
                <span className="text-3xl font-bold text-white">=</span>
                <span className="text-3xl font-bold text-purple-400 font-serif">
                  {example.representation}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-slate-400">Breakdown: </span>
                  <span className="text-slate-300 font-mono">{example.breakdown}</span>
                </div>
                <div>
                  <span className="text-slate-400">Explanation: </span>
                  <span className="text-slate-300">{example.explanation}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Symbols Reference */}
      {system.symbols.length > 0 && (
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Symbol Reference</h2>
          <div className="flex flex-wrap gap-3">
            {system.symbols.map((symbol, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-center min-w-[60px]"
              >
                <div className="text-3xl mb-1">{symbol}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-3">Tags</h2>
        <div className="flex flex-wrap gap-2">
          {system.tags.map(tag => (
            <span
              key={tag}
              className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to={`/converter?system=${system.id}`}
          className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          <ExternalLink size={20} />
          <span>Try Converter</span>
        </Link>
        <Link
          to="/practice"
          className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
        >
          <span>Practice Puzzles</span>
        </Link>
      </div>
    </div>
  );
}

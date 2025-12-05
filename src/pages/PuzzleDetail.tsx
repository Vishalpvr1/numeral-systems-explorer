import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPuzzleById } from '../data/puzzles';
import { ArrowLeft, Lightbulb, CheckCircle, Eye, EyeOff } from 'lucide-react';
import { Puzzle } from '../types';

export default function PuzzleDetail() {
  const { puzzleId } = useParams<{ puzzleId: string }>();
  const puzzle = puzzleId ? getPuzzleById(puzzleId) : undefined;

  const [userAnswer, setUserAnswer] = useState('');
  const [showHints, setShowHints] = useState<boolean[]>([]);
  const [showSolution, setShowSolution] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  if (!puzzle) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-white mb-4">Puzzle Not Found</h2>
        <Link to="/practice" className="text-blue-400 hover:underline">
          ← Back to Practice Zone
        </Link>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: Puzzle['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'hard': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      case 'olympiad': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  };

  const revealHint = (index: number) => {
    const newShowHints = [...showHints];
    newShowHints[index] = true;
    setShowHints(newShowHints);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        to="/practice"
        className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back to Practice Zone</span>
      </Link>

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-800/50 rounded-xl p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <h1 className="text-3xl font-bold text-white">{puzzle.title}</h1>
          <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getDifficultyColor(puzzle.difficulty)}`}>
            {puzzle.difficulty}
          </span>
        </div>
        <p className="text-slate-300">{puzzle.description}</p>
      </div>

      {/* Problem Statement */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Problem</h2>
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
          <pre className="text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
            {puzzle.problem}
          </pre>
        </div>
      </div>

      {/* Answer Input */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Your Answer</h2>
        <textarea
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Type your answer here..."
          rows={4}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
        />
        <p className="text-slate-400 text-sm mt-2">
          Work through the problem step by step. Use the hints if you get stuck!
        </p>
      </div>

      {/* Hints */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Lightbulb className="text-yellow-400" size={24} />
          <h2 className="text-2xl font-bold text-white">Hints</h2>
          <span className="text-slate-400 text-sm">({puzzle.hints.length} available)</span>
        </div>

        <div className="space-y-3">
          {puzzle.hints.map((hint, index) => (
            <div key={index} className="bg-slate-900 border border-slate-700 rounded-lg p-4">
              {showHints[index] ? (
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  <p className="text-slate-300 flex-1">{hint}</p>
                </div>
              ) : (
                <button
                  onClick={() => revealHint(index)}
                  className="w-full flex items-center justify-between text-left hover:bg-slate-800 transition-colors rounded p-2"
                >
                  <span className="text-slate-400">Hint {index + 1}</span>
                  <span className="text-blue-400 text-sm flex items-center space-x-1">
                    <Eye size={16} />
                    <span>Reveal</span>
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Solution Toggle */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="w-full flex items-center justify-between p-4 bg-slate-900 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
        >
          <div className="flex items-center space-x-3">
            <CheckCircle className="text-green-400" size={24} />
            <span className="text-xl font-bold text-white">Solution</span>
          </div>
          <div className="flex items-center space-x-2">
            {showSolution ? (
              <>
                <EyeOff size={20} className="text-slate-400" />
                <span className="text-slate-400">Hide</span>
              </>
            ) : (
              <>
                <Eye size={20} className="text-blue-400" />
                <span className="text-blue-400">Show</span>
              </>
            )}
          </div>
        </button>

        {showSolution && (
          <div className="mt-4 space-y-4">
            <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2 text-lg">Answer:</h3>
              <div className="text-green-300 text-xl font-mono">
                {puzzle.solution}
              </div>
            </div>

            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              {showExplanation ? 'Hide Explanation' : 'Show Detailed Explanation'}
            </button>

            {showExplanation && (
              <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-3 text-lg">Detailed Explanation:</h3>
                <pre className="text-slate-300 whitespace-pre-wrap font-sans leading-relaxed">
                  {puzzle.explanation}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Related System */}
      {puzzle.system && (
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
          <h3 className="text-white font-semibold mb-3">Related Numeral System</h3>
          <Link
            to={`/library/${puzzle.system}`}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <span>Learn more about {puzzle.system.charAt(0).toUpperCase() + puzzle.system.slice(1)} numerals</span>
            <ArrowLeft className="rotate-180" size={16} />
          </Link>
        </div>
      )}

      {/* Tags */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-3">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {puzzle.tags.map(tag => (
            <span
              key={tag}
              className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

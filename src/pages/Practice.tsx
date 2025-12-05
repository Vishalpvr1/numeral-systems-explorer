import { useState } from 'react';
import { Link } from 'react-router-dom';
import { puzzles } from '../data/puzzles';
import { Trophy, Filter, ChevronRight, Star } from 'lucide-react';
import { Puzzle } from '../types';

export default function Practice() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredPuzzles = puzzles.filter(puzzle => {
    const matchesDifficulty = 
      selectedDifficulty === 'all' || puzzle.difficulty === selectedDifficulty;
    
    const matchesType = 
      selectedType === 'all' || puzzle.type === selectedType;

    return matchesDifficulty && matchesType;
  });

  const getDifficultyColor = (difficulty: Puzzle['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'hard': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      case 'olympiad': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  };

  const getTypeIcon = (type: Puzzle['type']) => {
    const icons: { [key: string]: string } = {
      'pattern-identification': '🔍',
      'number-construction': '🔨',
      'conversion': '🔄',
      'rule-inference': '🧩',
      'olympiad-style': '🏆'
    };
    return icons[type] || '📝';
  };

  const getTypeLabel = (type: Puzzle['type']) => {
    return type.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <Trophy className="text-yellow-400" size={64} />
        </div>
        <h1 className="text-4xl font-bold text-white">Practice Zone</h1>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Challenge yourself with Linguistics Olympiad-style puzzles featuring pattern recognition,
          number construction, and cross-cultural analysis
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Puzzles', value: puzzles.length, color: 'blue' },
          { label: 'Easy', value: puzzles.filter(p => p.difficulty === 'easy').length, color: 'green' },
          { label: 'Medium', value: puzzles.filter(p => p.difficulty === 'medium').length, color: 'yellow' },
          { label: 'Hard+', value: puzzles.filter(p => p.difficulty === 'hard' || p.difficulty === 'olympiad').length, color: 'red' }
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-4 text-center"
          >
            <div className={`text-3xl font-bold text-${stat.color}-400 mb-1`}>
              {stat.value}
            </div>
            <div className="text-slate-400 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="text-blue-400" size={20} />
          <h3 className="text-lg font-bold text-white">Filter Puzzles</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-400 mb-2 text-sm">Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
              <option value="olympiad">Olympiad</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 mb-2 text-sm">Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="pattern-identification">Pattern Identification</option>
              <option value="number-construction">Number Construction</option>
              <option value="conversion">Conversion</option>
              <option value="rule-inference">Rule Inference</option>
              <option value="olympiad-style">Olympiad Style</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="text-slate-400 text-sm">
        Showing {filteredPuzzles.length} of {puzzles.length} puzzles
      </div>

      {/* Puzzles Grid */}
      <div className="grid gap-4">
        {filteredPuzzles.map((puzzle) => (
          <Link
            key={puzzle.id}
            to={`/practice/${puzzle.id}`}
            className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 card-hover group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3 flex-1">
                <div className="text-3xl">{getTypeIcon(puzzle.type)}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                    {puzzle.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-3">{puzzle.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(puzzle.difficulty)}`}>
                      {puzzle.difficulty}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/50">
                      {getTypeLabel(puzzle.type)}
                    </span>
                    {puzzle.system && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/50">
                        {puzzle.system}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <ChevronRight className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all flex-shrink-0" />
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">
                {puzzle.hints.length} hints available
              </span>
              <span className="text-blue-400 font-semibold group-hover:underline">
                Solve Puzzle →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filteredPuzzles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 text-lg">No puzzles match your criteria</p>
          <button
            onClick={() => {
              setSelectedDifficulty('all');
              setSelectedType('all');
            }}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Tips Section */}
      <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-800/50 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-3">
          <Star className="text-yellow-400" size={24} />
          <h3 className="text-xl font-bold text-white">Puzzle-Solving Tips</h3>
        </div>
        <ul className="space-y-2 text-slate-300">
          <li>• Look for patterns in how numbers are constructed</li>
          <li>• Pay attention to base systems and positional notation</li>
          <li>• Consider linguistic structure - how do words combine?</li>
          <li>• Use hints strategically when you're stuck</li>
          <li>• Compare multiple examples to identify rules</li>
        </ul>
      </div>
    </div>
  );
}

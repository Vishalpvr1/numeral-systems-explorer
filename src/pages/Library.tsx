import { useState } from 'react';
import { Link } from 'react-router-dom';
import { numeralSystems } from '../data/numeralSystems';
import { Search, Filter, ChevronRight } from 'lucide-react';

export default function Library() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const allTags = Array.from(
    new Set(numeralSystems.flatMap(system => system.tags))
  ).sort();

  const filteredSystems = numeralSystems.filter(system => {
    const matchesSearch = 
      system.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      system.culture.toLowerCase().includes(searchTerm.toLowerCase()) ||
      system.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDifficulty = 
      selectedDifficulty === 'all' || system.difficulty === selectedDifficulty;
    
    const matchesTag = 
      selectedTag === 'all' || system.tags.includes(selectedTag);

    return matchesSearch && matchesDifficulty && matchesTag;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'advanced': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  };

  const getMorphologyLabel = (morphology: string) => {
    const labels: { [key: string]: string } = {
      additive: 'Additive',
      positional: 'Positional',
      multiplicative: 'Multiplicative',
      subtractive: 'Subtractive',
      vigesimal: 'Base-20',
      mixed: 'Mixed',
      verbal: 'Linguistic'
    };
    return labels[morphology] || morphology;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">Numeral System Library</h1>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Explore {numeralSystems.length} numeral systems from around the world, each with unique
          structural rules and cultural significance
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search by name, culture, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="flex items-center space-x-2 text-slate-400 mb-2">
              <Filter size={16} />
              <span className="text-sm">Difficulty</span>
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="flex-1">
            <label className="flex items-center space-x-2 text-slate-400 mb-2">
              <Filter size={16} />
              <span className="text-sm">Tag</span>
            </label>
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-slate-400 text-sm">
        Showing {filteredSystems.length} of {numeralSystems.length} systems
      </div>

      {/* Systems Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredSystems.map((system) => (
          <Link
            key={system.id}
            to={`/library/${system.id}`}
            className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 card-hover group"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                  {system.name}
                </h3>
                <p className="text-slate-400 text-sm">{system.culture}</p>
              </div>
              <ChevronRight className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </div>

            <p className="text-slate-300 mb-4 line-clamp-2">
              {system.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(system.difficulty)}`}>
                {system.difficulty}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/50">
                Base-{system.base}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/50">
                {getMorphologyLabel(system.morphology)}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">
                {system.rules.length} rules • {system.examples.length} examples
              </span>
              <span className="text-blue-400 font-semibold group-hover:underline">
                Learn More →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filteredSystems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 text-lg">No systems match your search criteria</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedDifficulty('all');
              setSelectedTag('all');
            }}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

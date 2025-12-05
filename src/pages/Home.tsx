import { Link } from 'react-router-dom';
import { Book, ArrowLeftRight, Trophy, Globe, Brain, Sparkles } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Book,
      title: 'Numeral System Library',
      description: 'Explore 8+ numeral systems from Roman to Yoruba, with detailed rules and cultural context',
      link: '/library',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: ArrowLeftRight,
      title: 'Smart Converter',
      description: 'Convert between Arabic numerals and cultural systems with step-by-step explanations',
      link: '/converter',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Trophy,
      title: 'Practice Zone',
      description: 'Solve Olympiad-style puzzles featuring pattern recognition and linguistic analysis',
      link: '/practice',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  const systems = [
    { name: 'Roman', culture: 'Ancient Rome', flag: '🏛️' },
    { name: 'Mayan', culture: 'Mesoamerica', flag: '🗿' },
    { name: 'Chinese', culture: 'China', flag: '🏮' },
    { name: 'Egyptian', culture: 'Ancient Egypt', flag: '🐪' },
    { name: 'Yoruba', culture: 'West Africa', flag: '🌍' },
    { name: 'Greek', culture: 'Ancient Greece', flag: '🏺' },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <div className="inline-block">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Globe className="text-blue-400" size={48} />
            <Brain className="text-purple-400" size={48} />
            <Sparkles className="text-yellow-400" size={48} />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
          Discover How Cultures
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Count the World
          </span>
        </h1>
        
        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
          Explore the fascinating intersection of mathematics and linguistics through
          numeral systems from ancient civilizations to modern cultures
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link
            to="/library"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            Explore Library
          </Link>
          <Link
            to="/practice"
            className="px-8 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-all"
          >
            Try Puzzles
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              to={feature.link}
              className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 card-hover group"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </Link>
          );
        })}
      </section>

      {/* System Preview */}
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-2">Featured Numeral Systems</h2>
          <p className="text-slate-400">From additive to vigesimal, discover diverse counting methods</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {systems.map((system) => (
            <div
              key={system.name}
              className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-4 text-center hover:border-blue-500 transition-colors"
            >
              <div className="text-4xl mb-2">{system.flag}</div>
              <h4 className="text-white font-semibold">{system.name}</h4>
              <p className="text-xs text-slate-400 mt-1">{system.culture}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-800/50 rounded-xl p-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">Why Study Numeral Systems?</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="space-y-2">
              <div className="text-3xl">🧮</div>
              <h3 className="text-white font-semibold">Mathematical Logic</h3>
              <p className="text-slate-300 text-sm">
                Understand base systems, positional notation, and arithmetic patterns
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">🗣️</div>
              <h3 className="text-white font-semibold">Linguistic Structure</h3>
              <p className="text-slate-300 text-sm">
                Explore how language encodes mathematical concepts through morphology
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">🌏</div>
              <h3 className="text-white font-semibold">Cultural Context</h3>
              <p className="text-slate-300 text-sm">
                Discover how civilizations shaped their counting systems
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-white mb-4">
          Ready to Begin Your Journey?
        </h2>
        <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
          Whether you're preparing for linguistics olympiads, exploring mathematics,
          or simply curious about how humans count, start exploring now!
        </p>
        <Link
          to="/library"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
        >
          <Book size={20} />
          <span>Browse Numeral Systems</span>
        </Link>
      </section>
    </div>
  );
}

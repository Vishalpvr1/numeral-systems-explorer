import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Library from './pages/Library';
import SystemDetail from './pages/SystemDetail';
import Converter from './pages/Converter';
import Practice from './pages/Practice';
import PuzzleDetail from './pages/PuzzleDetail';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<Library />} />
        <Route path="/library/:systemId" element={<SystemDetail />} />
        <Route path="/converter" element={<Converter />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/practice/:puzzleId" element={<PuzzleDetail />} />
      </Routes>
    </Layout>
  );
}

export default App;

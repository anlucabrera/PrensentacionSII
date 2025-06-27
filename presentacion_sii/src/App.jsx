// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import CarouselSection from './components/CarouselSection';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/carrusel" element={<CarouselSection />} />
      </Routes>
    </Router>
  );
}

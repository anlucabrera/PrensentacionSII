import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Modules from './pages/modules';
import Tools from './pages/tools';

function App() {
  return (
    <Router>
      <Routes>
        {/* Página que se carga por defecto al acceder a "/" */}
        <Route path="/" element={<Home />} />

        {/* Página de módulos */}
        <Route path="/modules" element={<Modules />} />
        <Route path="/tools/:moduleId" element={<Tools />} />

        {/* Ruta no encontrada: redirige a Home opcionalmente */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;


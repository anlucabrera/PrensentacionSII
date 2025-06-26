import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ToolDetail from "./pages/ToolDetail.jsx"; // crea este componente

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tools/:toolId" element={<ToolDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

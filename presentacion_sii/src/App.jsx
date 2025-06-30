// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ModuloPage from "./pages/ModuloPage";
import HerramientaPage from "./pages/HerramientaPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modulo/:modId" element={<ModuloPage />} />
        <Route path="/herramienta/:toolId" element={<HerramientaPage />} />
      </Routes>
    </BrowserRouter>
  );
}

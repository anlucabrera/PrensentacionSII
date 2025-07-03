// src/App.jsx
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import ModuloHerramientaPage from "./pages/ModuloHerramientaPage";
import PageTransition from "./components/PageTransition";

function AppRoutes() {
  const location = useLocation();
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<Home />} />

      {/* Ruta unificada de módulo + herramienta */}
      <Route
        path="/modulo/:modId"
        element={
          <PageTransition>
            <ModuloHerramientaPage />
          </PageTransition>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

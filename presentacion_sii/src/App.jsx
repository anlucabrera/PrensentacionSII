// Importa herramientas de React Router para manejar rutas
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
// Importa las páginas de la aplicación
import Home from "./pages/Home";
import ModulesPage from "./pages/ModuloPage.jsx";          
import ModuloHerramientaPage from "./pages/ModuloHerramientaPage";
// Componente que envuelve el contenido y aplica animaciones de transición
import PageTransition from "./components/PageTransition";

// Define las rutas principales de la aplicación
function AppRoutes() {
  const location = useLocation();
  return (
    // AnimatePresence permite animar la salida y entrada de componentes al cambiar de ruta
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        {/* Ruta principal (Inicio) */}
        <Route path="/" element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        {/* Ruta de la página de módulos */}
        <Route path="/modulos" element={
            <PageTransition>
              <ModulesPage />
            </PageTransition>
          }
        />
        {/* Ruta dinámica para cada módulo (usa parámetro :modId) */}
        <Route path="/modulo/:modId" element={
            <PageTransition>
              <ModuloHerramientaPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    // BrowserRouter habilita la navegación con rutas en la aplicación
    <BrowserRouter basename="/Presentacion_sii">
      <AppRoutes />
    </BrowserRouter>
  );
}

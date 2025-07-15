// src/App.jsx
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Home from "./pages/Home";
import ModulesPage from "./pages/ModuloPage.jsx";          // ✚ importar la nueva página
import ModuloHerramientaPage from "./pages/ModuloHerramientaPage";
import PageTransition from "./components/PageTransition";

function AppRoutes() {
  const location = useLocation();
  return (
    // AnimatePresence gestiona las animaciones de salida al cambiar de ruta
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/modulos"                              // ✚ ruta para el listado de módulos
          element={
            <PageTransition>
              <ModulesPage />
            </PageTransition>
          }
        />
        <Route
          path="/modulo/:modId"
          element={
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
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

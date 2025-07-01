import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./pages/Home";
import ModuloPage from "./pages/ModuloPage";
import HerramientaPage from "./pages/HerramientaPage";
import { PageTransition } from "./components/PageTransition";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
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
          path="/modulo/:modId"
          element={
            <PageTransition>
              <ModuloPage />
            </PageTransition>
          }
        />
        <Route
          path="/herramienta/:toolId"
          element={
            <PageTransition>
              <HerramientaPage />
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
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

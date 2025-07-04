// src/App.jsx
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./pages/Home";
import ModuloHerramientaPage from "./pages/ModuloHerramientaPage";
import PageTransition from "./components/PageTransition";

function AppRoutes() {
  const location = useLocation();
  return (
    // AnimatePresence handles exit animations when route changes
    <AnimatePresence mode="wait" initial={false} >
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

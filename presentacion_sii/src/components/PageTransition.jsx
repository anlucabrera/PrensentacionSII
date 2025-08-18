// Importa motion de framer-motion para manejar animaciones
import { motion } from "framer-motion";

export function PageTransition({ children }) {
  // Configuración de la animación (duración y curva de movimiento)
  const transition = { duration: 0.6, ease: [0.83, 0, 0.17, 1] };

  // Variantes para el overlay (pantalla de transición)
  const overlayVariants = {
    initial: {
      // Al inicio cubre toda la pantalla
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
    },
    animate: {
      // Al entrar, el overlay se colapsa hacia la derecha y desaparece
      clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)"
    },
    exit: {
      // Al salir, vuelve a cubrir toda la pantalla de izquierda a derecha
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
    }
  };

  return (
    <>
      {/* Overlay que aparece encima de todo durante la transición */}
      <motion.div
        className="fixed inset-0 bg-primary z-50"
        variants={overlayVariants}   // Variantes definidas arriba
        initial="initial"           // Estado inicial
        animate="animate"           // Estado cuando está activo
        exit="exit"                 // Estado al salir
        transition={transition}     // Configuración de animación
      />

      {/* Contenido de la página, que aparece debajo del overlay */}
      <motion.div
        className="relative z-0"
        initial={{ opacity: 0 }}     // Empieza invisible
        animate={{ opacity: 1 }}     // Se hace visible
        exit={{ opacity: 0 }}        // Desaparece al salir
        transition={{ delay: 0.4, duration: 0.4 }} // Tiempo de animación
      >
        {children}
      </motion.div>
    </>
  );
}

export default PageTransition;

import { motion } from "framer-motion";

export function PageTransition({ children }) {
  const transition = { duration: 0.6, ease: [0.83, 0, 0.17, 1] };

  const overlayVariants = {
    initial: {
      // cubre toda la pantalla
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
    },
    animate: {
      // se colapsa todo hacia la derecha (oculto)
      clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)"
    },
    exit: {
      // vuelve a cubrir de izquierda a derecha
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
    }
  };

  return (
    <>
      {/* Overlay delante de todo */}
      <motion.div
        className="fixed inset-0 bg-primary z-50"
        variants={overlayVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={transition}
      />

      {/* Tu contenido, siempre por debajo del overlay */}
      <motion.div
        className="relative z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        {children}
      </motion.div>
    </>
  );
}

export default PageTransition;
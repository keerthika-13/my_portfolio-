import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

// Thin gradient bar along the top edge showing how far down the page you are.
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
    />
  );
};

// Floating "back to top" button that appears once you've scrolled a screen down.
export const BackToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#home"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-surface/80 text-accent shadow-xl backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-accent/60 sm:bottom-8 sm:right-8"
          aria-label="Back to top"
        >
          <FiArrowUp size={18} />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

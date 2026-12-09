import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

const R = 21;

// Round "back to top" button whose ring fills up as you scroll down the page.
export const BackToTop = () => {
  const [show, setShow] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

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
          className="group fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-surface/85 text-fg shadow-xl shadow-black/20 backdrop-blur-xl sm:bottom-8 sm:right-8"
          aria-label="Back to top"
        >
          <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="24" cy="24" r={R} fill="none" strokeWidth="2.5" className="stroke-line" />
            <motion.circle
              cx="24"
              cy="24"
              r={R}
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="stroke-accent"
              style={{ pathLength: progress }}
            />
          </svg>
          <FiArrowUp size={17} className="relative transition-transform group-hover:-translate-y-0.5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;

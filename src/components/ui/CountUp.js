import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

// Counts from 0 up to `value` (e.g. "8.3") the first time it scrolls into view.
// Screen readers get the final value straight away.
const CountUp = ({ value, duration = 1.4 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduce = useReducedMotion();
  const decimals = (String(value).split('.')[1] || '').length;
  const target = parseFloat(value);
  const [display, setDisplay] = useState(reduce ? String(value) : (0).toFixed(decimals));

  useEffect(() => {
    if (reduce) {
      setDisplay(String(value));
      return undefined;
    }
    if (!inView) return undefined;
    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, reduce, target, decimals, duration, value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
};

export default CountUp;

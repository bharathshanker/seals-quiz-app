"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ value, duration = 1000, className = "" }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const startAnimation = async () => {
      await controls.start({ scale: 1.1 });
      setDisplayValue(value);
      await controls.start({ scale: 1 });
    };

    startAnimation();
  }, [value, controls]);

  return (
    <motion.span
      className={`font-bold tabular-nums ${className}`}
      animate={controls}
      initial={{ scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      {displayValue.toLocaleString()}
    </motion.span>
  );
}

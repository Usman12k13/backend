import React, { useState, useEffect, useRef } from "react";
import { animate } from "framer-motion";

export function CountUp({
  value,
  duration = 2,
  decimals = 0,
  prefix = "",
  suffix = "",
  separator = ",",
  triggerOnView = true,
  className = "",
  numberClassName = "",
  onAnimationComplete,
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef(null);
  const animationRef = useRef(null);

  // Format number with commas
  const formatNumber = (num) =>
    Number(num).toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, separator);

  const startAnimation = () => {
    if (hasAnimated) return;
    setHasAnimated(true);

    animationRef.current = animate(displayValue, value, {
      duration,
      onUpdate: (latest) => setDisplayValue(latest),
      onComplete: () => {
        setDisplayValue(value); // Ensure final value is exact
        if (onAnimationComplete) onAnimationComplete();
      },
    });
  };

  useEffect(() => {
    if (!triggerOnView) {
      startAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) startAnimation();
      },
      { threshold: 0.3 } // 30% of element visible triggers
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      if (animationRef.current) animationRef.current.stop();
    };
  }, [value, duration, triggerOnView]);

  return (
    <div
      ref={containerRef}
      className={`inline-flex items-center justify-center text-4xl font-bold ${className}`}
    >
      <div className={`${numberClassName}`}>
        {prefix && <span className="mr-1">{prefix}</span>}
        {formatNumber(displayValue)}
        {suffix && <span className="ml-1">{suffix}</span>}
      </div>
    </div>
  );
}

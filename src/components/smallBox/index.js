import React, { useState, useEffect, useRef } from "react";

const SmallBox = ({ title, numericValue, suffix = "", description }) => {
  const target = Number.isFinite(numericValue)
    ? numericValue
    : parseInt(title, 10) || 0;
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const node = boxRef.current;
    if (!node || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.unobserve(node);
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let frame = 0;
    const totalFrames = 45;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress >= 1) {
        clearInterval(timer);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [hasAnimated, target]);

  return (
    <div
      ref={boxRef}
      className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-soft"
    >
      <div className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {hasAnimated ? count : target}
        {suffix && <span className="text-rose-600">{suffix}</span>}
      </div>
      <p className="mt-2 text-sm font-medium text-slate-500">{description}</p>
    </div>
  );
};

export default SmallBox;

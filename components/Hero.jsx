"use client";

import { useEffect, useState } from "react";

const lines = [
  "I design and develop scalable web applications focused on performance.",
  "I turn complex problems into clean, intuitive user experiences.",
  "I craft pixel-perfect UIs backed by solid engineering.",
];

function TypewriterLines() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const current = lines[lineIndex];

    if (!erasing && charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 35);
      return () => clearTimeout(t);
    } else if (!erasing && charIndex === current.length) {
      const t = setTimeout(() => setErasing(true), 2000);
      return () => clearTimeout(t);
    } else if (erasing && charIndex > 0) {
      const t = setTimeout(() => setCharIndex((c) => c - 1), 18);
      return () => clearTimeout(t);
    } else if (erasing && charIndex === 0) {
      setErasing(false);
      setLineIndex((l) => (l + 1) % lines.length);
    }
  }, [charIndex, erasing, lineIndex]);

  return (
    <p className="mt-8 text-xl md:text-2xl text-gray-400 tracking-wide h-8">
      {lines[lineIndex].slice(0, charIndex)}
      <span className="animate-pulse">|</span>
    </p>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-5xl font-bold md:text-7xl">
        Building Real World Web Applications
      </h1>
      <TypewriterLines />
    </section>
  );
}
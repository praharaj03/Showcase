"use client";

import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

export default function Hero() {
  return (
    <BackgroundGradientAnimation>
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold">
          Building Real World Web Applications
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl">
          I design and develop scalable web applications focused on performance.
        </p>
      </section>
    </BackgroundGradientAnimation>
  );
}
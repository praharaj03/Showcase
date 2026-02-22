"use client";

import { motion } from "framer-motion";

export function BackgroundGradientAnimation({ children }) {
  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden flex items-center justify-center">
      <motion.div
        className="absolute inset-0 opacity-30 blur-3xl"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, #7c3aed, transparent 40%)",
            "radial-gradient(circle at 80% 70%, #ec4899, transparent 40%)",
            "radial-gradient(circle at 40% 60%, #3b82f6, transparent 40%)",
            "radial-gradient(circle at 20% 30%, #7c3aed, transparent 40%)",
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
"use client";

import { motion } from "framer-motion";
import { ArrowRight, DollarSign } from "lucide-react";
import { SceneProps } from "@/lib/video";

export function OutroScene({ sceneTime }: SceneProps) {
  const headlineVisible = sceneTime > 0;
  const ctaVisible = sceneTime > 1500;
  const logoVisible = sceneTime > 3000;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* Background effects */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-gradient-radial from-primary-500/25 to-transparent rounded-full blur-3xl"
      />

      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={
          headlineVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 30 }
        }
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
        }}
        className="text-4xl md:text-5xl font-bold text-white text-center mb-8 max-w-3xl"
      >
        Stop Chasing Invoices.{" "}
        <span className="text-primary-400">Start Collecting Them.</span>
      </motion.h2>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={
          ctaVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 20 }
        }
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
        }}
      >
        <motion.button
          animate={{
            boxShadow: [
              "0 0 20px rgba(59, 130, 246, 0.4)",
              "0 0 40px rgba(59, 130, 246, 0.6)",
              "0 0 20px rgba(59, 130, 246, 0.4)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="px-8 py-4 bg-primary-500 text-white rounded-xl text-lg font-semibold flex items-center gap-3 hover:bg-primary-600 transition-colors"
        >
          Book a 15-min Call
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Logo and URL */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={logoVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute bottom-16 flex flex-col items-center gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-semibold text-white">
            CashFlow<span className="text-primary-400">AI</span>
          </span>
        </div>
        <p className="text-white/50 text-sm">cashflowai.com</p>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-4 h-4 bg-primary-400 rounded-full opacity-40"
      />
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-amber-400 rounded-full opacity-50"
      />
    </div>
  );
}

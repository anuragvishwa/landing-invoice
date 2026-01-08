"use client";

import { motion } from "framer-motion";
import { DollarSign } from "lucide-react";
import { SceneProps } from "@/lib/video";

export function IntroScene({ sceneTime }: SceneProps) {
  const logoVisible = sceneTime > 0;
  const taglineVisible = sceneTime > 2000;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* Animated background gradient orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-primary-500/30 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-radial from-indigo-500/20 to-transparent rounded-full blur-3xl"
      />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={
          logoVisible
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.8, y: 20 }
        }
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
          duration: 0.8,
        }}
        className="flex items-center gap-4 mb-8"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-glow"
        >
          <DollarSign className="w-10 h-10 text-white" />
        </motion.div>
        <div>
          <h1 className="text-5xl font-bold text-white tracking-tight">
            CashFlow<span className="text-primary-400">AI</span>
          </h1>
        </div>
      </motion.div>

      {/* Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={
          taglineVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 20 }
        }
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
          delay: 0.2,
        }}
        className="text-center"
      >
        <p className="text-2xl text-white/80 font-medium">
          Get Paid Faster.{" "}
          <span className="text-primary-400">Avoid Cash Surprises.</span>
        </p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={taglineVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-lg text-white/50"
        >
          Automated invoice follow-ups + cash-gap early warnings
        </motion.p>
      </motion.div>

      {/* Decorative floating elements */}
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-1/4 w-4 h-4 bg-primary-400 rounded-full opacity-40"
      />
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-amber-400 rounded-full opacity-50"
      />
    </div>
  );
}

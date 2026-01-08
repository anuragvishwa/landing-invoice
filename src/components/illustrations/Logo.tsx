"use client";

import { motion } from "framer-motion";

interface LogoProps {
  variant?: "default" | "light";
  size?: "sm" | "md" | "lg";
}

export function Logo({ variant = "default", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  const primaryColor = variant === "light" ? "#60a5fa" : "#3b82f6";
  const secondaryColor = variant === "light" ? "#93c5fd" : "#2563eb";

  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={sizeClasses[size]}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Background circle */}
      <circle cx="20" cy="20" r="18" fill={primaryColor} />

      {/* Dollar sign */}
      <motion.path
        d="M20 8V10M20 30V32M20 10C23.3137 10 26 12.6863 26 16C26 19.3137 23.3137 22 20 22C16.6863 22 14 24.6863 14 28C14 31.3137 16.6863 32 20 32"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />

      {/* Arrow indicating flow/growth */}
      <motion.path
        d="M30 14L34 10M34 10V14M34 10H30"
        stroke={secondaryColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
      />
    </motion.svg>
  );
}

"use client";

import { motion } from "framer-motion";

interface IntegrationLogoProps {
  name: "quickbooks" | "stripe" | "square" | "gmail" | "outlook" | "slack";
  size?: "sm" | "md" | "lg";
}

const logoSizes = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
};

export function QuickBooksLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={logoSizes[size]}>
      <circle cx="24" cy="24" r="22" fill="#2CA01C" />
      <path
        d="M14 24C14 18.477 18.477 14 24 14V34C18.477 34 14 29.523 14 24Z"
        fill="white"
      />
      <path
        d="M24 14C29.523 14 34 18.477 34 24C34 29.523 29.523 34 24 34"
        stroke="white"
        strokeWidth="4"
      />
      <circle cx="24" cy="24" r="4" fill="#2CA01C" />
    </svg>
  );
}

export function StripeLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={logoSizes[size]}>
      <rect width="48" height="48" rx="8" fill="#635BFF" />
      <path
        d="M22.5 19.5C22.5 18.1193 23.6193 17 25 17H27.5C28.8807 17 30 18.1193 30 19.5V20.5H22.5V19.5Z"
        fill="white"
      />
      <path
        d="M18 28.5C18 29.8807 19.1193 31 20.5 31H23C24.3807 31 25.5 29.8807 25.5 28.5V27.5H18V28.5Z"
        fill="white"
      />
      <path d="M22.5 20.5H30V24H22.5V20.5Z" fill="white" />
      <path d="M18 24H25.5V27.5H18V24Z" fill="white" />
    </svg>
  );
}

export function SquareLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={logoSizes[size]}>
      <rect width="48" height="48" rx="8" fill="#000000" />
      <rect x="12" y="12" width="24" height="24" rx="4" fill="white" />
      <rect x="18" y="18" width="12" height="12" rx="2" fill="#000000" />
    </svg>
  );
}

export function GmailLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={logoSizes[size]}>
      <rect width="48" height="48" rx="8" fill="white" />
      <path d="M8 14L24 26L40 14V34C40 35.1 39.1 36 38 36H10C8.9 36 8 35.1 8 34V14Z" fill="#EA4335" />
      <path d="M40 14L24 26L8 14V34L24 22L40 34V14Z" fill="#FBBC05" />
      <path d="M8 14H40L24 26L8 14Z" fill="#34A853" />
      <path d="M8 14V34L24 22L8 14Z" fill="#4285F4" />
      <path d="M40 14V34L24 22L40 14Z" fill="#C5221F" />
    </svg>
  );
}

export function OutlookLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={logoSizes[size]}>
      <rect width="48" height="48" rx="8" fill="#0078D4" />
      <path d="M12 14H36V34H12V14Z" fill="#0078D4" />
      <ellipse cx="20" cy="24" rx="6" ry="8" fill="white" />
      <path d="M28 16L36 20V28L28 32V16Z" fill="#0078D4" />
      <path d="M28 16L36 20V28L28 32V16Z" fill="white" fillOpacity="0.6" />
    </svg>
  );
}

export function SlackLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={logoSizes[size]}>
      <rect width="48" height="48" rx="8" fill="white" />
      <path d="M18 28C16.3431 28 15 26.6569 15 25C15 23.3431 16.3431 22 18 22H21V25C21 26.6569 19.6569 28 18 28Z" fill="#E01E5A" />
      <path d="M18 21H25V18C25 16.3431 23.6569 15 22 15C20.3431 15 19 16.3431 19 18V21H18Z" fill="#36C5F0" />
      <path d="M30 20C31.6569 20 33 21.3431 33 23C33 24.6569 31.6569 26 30 26H27V23C27 21.3431 28.3431 20 30 20Z" fill="#2EB67D" />
      <path d="M30 27H23V30C23 31.6569 24.3431 33 26 33C27.6569 33 29 31.6569 29 30V27H30Z" fill="#ECB22E" />
    </svg>
  );
}

interface IntegrationLogosGridProps {
  size?: "sm" | "md" | "lg";
}

export function IntegrationLogosGrid({ size = "md" }: IntegrationLogosGridProps) {
  const logos = [
    { Component: QuickBooksLogo, name: "QuickBooks" },
    { Component: StripeLogo, name: "Stripe" },
    { Component: SquareLogo, name: "Square" },
    { Component: GmailLogo, name: "Gmail" },
    { Component: OutlookLogo, name: "Outlook" },
    { Component: SlackLogo, name: "Slack" },
  ];

  return (
    <div className="flex items-center gap-4 flex-wrap justify-center">
      {logos.map(({ Component, name }, index) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="p-3 bg-white rounded-xl shadow-soft border border-secondary-100 hover:shadow-card-hover transition-shadow">
            <Component size={size} />
          </div>
          <span className="text-xs text-secondary-500">{name}</span>
        </motion.div>
      ))}
    </div>
  );
}

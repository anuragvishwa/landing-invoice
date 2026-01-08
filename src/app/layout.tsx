import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CashFlowAI - Get Paid Faster. Avoid Cash Surprises.",
  description: "Automated invoice follow-ups + cash-gap early warnings connected to QuickBooks. Recover cash earlier without sounding pushy.",
  keywords: ["invoice follow-up", "cash flow", "QuickBooks", "accounts receivable", "collections automation"],
  authors: [{ name: "CashFlowAI" }],
  openGraph: {
    title: "CashFlowAI - Get Paid Faster. Avoid Cash Surprises.",
    description: "Automated invoice follow-ups + cash-gap early warnings connected to QuickBooks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

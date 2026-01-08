import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "@/components/illustrations/Logo";

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Integrations", href: "#integrations" },
    { label: "Security", href: "#security" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Contact", href: "mailto:founder@yourdomain.com" },
    { label: "Terms", href: "#" },
    { label: "Privacy", href: "#" },
  ],
  resources: [
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
    { label: "Blog", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-secondary-900 text-white py-16">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo variant="light" />
              <span className="font-bold text-lg">
                CashFlow<span className="text-primary-400">AI</span>
              </span>
            </Link>
            <p className="text-secondary-400 text-sm leading-relaxed">
              Get paid faster with automated follow-ups and avoid cash surprises with early warnings.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-secondary-400 mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-secondary-300 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-secondary-400 mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-secondary-300 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-secondary-400 mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-secondary-300 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-secondary-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary-400 text-sm">
            &copy; {new Date().getFullYear()} CashFlowAI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-secondary-400 text-sm">
              Connected to QuickBooks
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

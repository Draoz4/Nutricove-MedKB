const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "MedKB", href: "#medkb" },
  { label: "How It Works", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#e8d3c0] py-12 px-4 sm:px-6 lg:px-8 bg-[#f6f0e9]">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="https://nutricove.co" className="flex items-center gap-2 mb-4">
              <span className="text-xl font-bold text-[#2b180a]">NutriCove</span>
              <span className="text-xs font-medium text-[#ad4e00] uppercase tracking-widest">
                Telehealth
              </span>
            </a>
            <p className="text-sm text-[#94877c]">
              End-to-end telehealth infrastructure for healthcare entrepreneurs.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#2b180a] uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#94877c] hover:text-[#2b180a] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#2b180a] uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#94877c] hover:text-[#2b180a] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#2b180a] uppercase tracking-wider mb-4">
              Compliance
            </h4>
            <p className="text-sm text-[#94877c]">
              HIPAA-compliant operations
            </p>
            <p className="text-sm text-[#94877c]">
              All services include BAA execution
            </p>
          </div>
        </div>

        <div className="border-t border-[#e8d3c0] pt-8 text-center">
          <p className="text-sm text-[#94877c]">
            &copy; {new Date().getFullYear()} NutriCove. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Hero() {
  const stats = [
    { value: "4-8", label: "Weeks to Launch" },
    { value: "$500B", label: "Telehealth Market by 2030" },
    { value: "42-84", label: "Weeks Saved vs DIY" },
    { value: "$87K+", label: "Minimum Savings" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#faf6f2]" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 30% 20%, rgba(173, 78, 0, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(0, 158, 34, 0.06) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto text-center pt-24 pb-16">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#e8d3c0] bg-[#efe7dd]/50 mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#ad4e00]">
            Telehealth Infrastructure
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#2b180a] leading-tight tracking-tight mb-6">
          We Build Telehealth
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ad4e00] to-[#c45a00]">
            Companies.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-[#94877c] leading-relaxed mb-12">
          End-to-end infrastructure for healthcare entrepreneurs. Legal,
          technology, providers, pharmacy, compliance, and AI — launched in
          weeks, not years.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="#process"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-[#2b180a] border border-[#dab697] hover:border-[#ad4e00] rounded-lg transition-colors"
          >
            See How It Works
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-[#ad4e00] hover:bg-[#c45a00] rounded-lg transition-colors"
          >
            Book a Strategy Call
          </a>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#ad4e00] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[#94877c] uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f6f0e9] to-transparent" />
    </section>
  );
}

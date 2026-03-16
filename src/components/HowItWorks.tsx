const steps = [
  {
    number: "01",
    title: "Discovery",
    desc: "We define your niche, assess the regulatory landscape, and scope your launch",
  },
  {
    number: "02",
    title: "Foundation",
    desc: "Legal entities, compliance filings, insurance, and corporate structure",
  },
  {
    number: "03",
    title: "Build",
    desc: "Technology deployment, provider network, pharmacy partnerships, all connected",
  },
  {
    number: "04",
    title: "Intelligence",
    desc: "AI knowledge base, SOPs, clinical protocols, chatbot training data",
  },
  {
    number: "05",
    title: "Launch",
    desc: "Marketing activation, soft launch, QA, and ongoing support",
  },
];

export function HowItWorks() {
  return (
    <section id="process" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#f6f0e9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#ad4e00] mb-4 block">
            The Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            From Concept to Launch in Weeks
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-[#94877c]">
            Our proven framework covers every phase of your telehealth startup —
            so nothing falls through the cracks.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6 animate-on-scroll">
          {steps.map((step, i) => (
            <div key={step.number} className="relative group">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-[#dab697] to-transparent z-0" />
              )}
              <div className="relative bg-white border border-[#e8d3c0] rounded-xl p-6 h-full hover:border-[#ad4e00]/50 transition-colors">
                <div className="text-sm font-mono text-[#ad4e00] mb-3">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-[#2b180a] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#94877c]">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-on-scroll">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#ad4e00] hover:text-[#c45a00] font-medium transition-colors"
          >
            See what&apos;s included — Schedule a call
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

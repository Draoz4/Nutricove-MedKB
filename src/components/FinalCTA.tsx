export function FinalCTA() {
  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background warmth */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 50%, rgba(173, 78, 0, 0.06) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#009e22] mb-4 block">
            Get Started
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            Ready to Launch?
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-[#94877c]">
            Whether you&apos;re building a telehealth company from scratch or
            need a knowledge base for your healthcare operation — we&apos;ll show
            you exactly how it works.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 animate-on-scroll">
          <div className="bg-white border border-[#ad4e00]/20 rounded-xl p-8 text-center hover:border-[#ad4e00]/40 transition-colors">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#ad4e00] mb-4">
              Telehealth Launch
            </div>
            <h3 className="text-xl font-bold text-[#2b180a] mb-4">
              Complete Company Infrastructure
            </h3>
            <ul className="text-[#94877c] text-sm space-y-2 mb-8">
              <li>Complete company infrastructure</li>
              <li>4-8 week implementation</li>
              <li>Legal, tech, providers, pharmacy, compliance</li>
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center justify-center w-full px-6 py-3 text-sm font-semibold text-white bg-[#ad4e00] hover:bg-[#c45a00] rounded-lg transition-colors"
            >
              Book a Launch Strategy Call
            </a>
          </div>

          <div className="bg-white border border-[#009e22]/20 rounded-xl p-8 text-center hover:border-[#009e22]/40 transition-colors">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#009e22] mb-4">
              MedKB Automator
            </div>
            <h3 className="text-xl font-bold text-[#2b180a] mb-4">
              Healthcare Knowledge Base in Days
            </h3>
            <ul className="text-[#94877c] text-sm space-y-2 mb-8">
              <li>Healthcare knowledge base in days</li>
              <li>Starting at pilot-scale projects</li>
              <li>HIPAA-compliant, QA tested, multi-platform</li>
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center justify-center w-full px-6 py-3 text-sm font-semibold text-white bg-[#009e22] hover:bg-[#00b828] rounded-lg transition-colors"
            >
              Book a MedKB Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const stats = [
  { value: "95%", label: "Time Reduction" },
  { value: "60-85%", label: "Cost Savings" },
  { value: "142", label: "Cards in 3 Days (Case Study)" },
  { value: "97%", label: "QA Pass Rate" },
];

export function MedKBAutomator() {
  return (
    <section id="medkb" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#009e22] mb-4 block">
            Healthcare Platform
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            MedKB Automator
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-[#94877c]">
            If you&apos;re running a healthcare company — telehealth, pharmacy,
            clinic, health app — you need a knowledge base. Building one
            manually takes 600+ hours and $50,000+. MedKB does it in 3 days for
            a fraction of the cost.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-on-scroll">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center bg-white border border-[#e8d3c0] rounded-xl p-6"
            >
              <div className="text-3xl sm:text-4xl font-bold text-[#009e22] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[#94877c]">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="animate-on-scroll rounded-xl bg-gradient-to-r from-[#009e22]/10 to-[#009e22]/5 border border-[#009e22]/20 p-8 sm:p-10 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#2b180a] mb-3">
            Convert 600+ Hours of Manual Work Into 24-72 Hour Delivery
          </h3>
          <p className="text-[#94877c]">
            Built-in HIPAA compliance · Quality assurance testing · Multi-platform
            export
          </p>
        </div>
      </div>
    </section>
  );
}

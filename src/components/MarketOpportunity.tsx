const points = [
  {
    title: "$500B Telehealth Market by 2030",
    desc: "The global telehealth market is projected to reach half a trillion dollars within the decade.",
  },
  {
    title: "DEA Flexibility Extended Through Dec 2026",
    desc: "Telehealth prescribing flexibility is a historic window — this won't last forever.",
  },
  {
    title: "GLP-1 Is the Fastest-Growing Vertical",
    desc: "Weight management telehealth is exploding. First movers capture market share.",
  },
  {
    title: "First-Mover Advantage Is Massive",
    desc: "Companies that build compliant infrastructure now will dominate their niches.",
  },
  {
    title: "Regulatory Landscape Is Shifting",
    desc: "Launching now with proper compliance is critical before the window narrows.",
  },
];

export function MarketOpportunity() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#f6f0e9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#ad4e00] mb-4 block">
            The Window
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            The Telehealth Window Is Open
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 animate-on-scroll">
          {points.map((point) => (
            <div
              key={point.title}
              className="bg-white border border-[#e8d3c0] rounded-xl p-6 hover:border-[#ad4e00]/30 transition-colors"
            >
              <h3 className="text-[#2b180a] font-semibold mb-2">{point.title}</h3>
              <p className="text-sm text-[#94877c]">{point.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center animate-on-scroll">
          <p className="text-lg text-[#3e2407] font-medium">
            Don&apos;t build from scratch. Launch with infrastructure that&apos;s
            already proven.
          </p>
        </div>
      </div>
    </section>
  );
}

const problems = [
  {
    title: "Too Slow",
    desc: "Building 100-150 cards manually takes 400-600 hours. That's 3-6 months. By the time it's done, information is already outdated.",
  },
  {
    title: "Too Expensive",
    desc: "At consulting rates ($85-185/hr), that's $52,000-$112,000 just in labor. Agencies charge $35K-$80K. Pharma documentation services? $75K-$200K+.",
  },
  {
    title: "Compliance Risks",
    desc: "A single HIPAA violation costs $50,000-$1,500,000. Manual review misses edge cases.",
  },
  {
    title: "Bad Chatbot Advice",
    desc: "Without proper knowledge bases, chatbots give unsafe medical advice. Liability exposure is massive.",
  },
];

const deliverables = [
  { item: "Medication cards", output: "Complete drug info" },
  { item: "FAQ entries", output: "Q&A pairs" },
  { item: "Workflow SOPs", output: "Step-by-step scripts" },
  { item: "Compliance audit", output: "HIPAA checked" },
  { item: "QA testing", output: "1500+ test questions" },
  { item: "Platform export", output: "Guru, Intercom, Zendesk" },
];

export function WhatIsKB() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#f6f0e9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#ad4e00] mb-4 block">
            Simple Explanation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            What is a Healthcare Knowledge Base?
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-[#94877c]">
            Think of it like a super-organized library that everyone in your
            company uses. When a customer service rep needs to answer a question
            about a medication, they look it up in the knowledge base. When your
            chatbot needs to help a patient, it pulls from the knowledge base.
            It&apos;s the single source of truth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="animate-on-scroll">
            <h3 className="text-xl font-semibold text-[#ad4e00] mb-6">
              The Problem
            </h3>
            <div className="space-y-4">
              {problems.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#e8d3c0] rounded-xl p-5"
                >
                  <h4 className="text-[#2b180a] font-semibold mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#94877c]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-on-scroll">
            <h3 className="text-xl font-semibold text-[#009e22] mb-6">
              The MedKB Solution
            </h3>
            <p className="text-[#3e2407] mb-6">
              We built proprietary software — 8 specialized modules working
              together — that generates complete, HIPAA-compliant knowledge
              bases in days instead of months.
            </p>

            <div className="bg-white border border-[#e8d3c0] rounded-xl overflow-hidden">
              <div className="grid grid-cols-2 border-b border-[#e8d3c0] px-5 py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#94877c]">
                  Deliverable
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#94877c]">
                  Output
                </span>
              </div>
              {deliverables.map((d) => (
                <div
                  key={d.item}
                  className="grid grid-cols-2 border-b border-[#e8d3c0] last:border-b-0 px-5 py-3"
                >
                  <span className="text-[#2b180a] text-sm">{d.item}</span>
                  <span className="text-[#009e22] text-sm">{d.output}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-[#94877c]">
              Perfect for: Telehealth platforms, pharmacies, health insurance,
              digital health apps, healthcare BPOs, anyone building
              patient-facing AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

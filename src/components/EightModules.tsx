const modules = [
  {
    number: 1,
    name: "Knowledge Ingestion",
    desc: "Analyzes raw documents, classifies content type, detects risk levels, routes to appropriate generators",
  },
  {
    number: 2,
    name: "Medication Generator",
    desc: "Creates complete drug info cards with indications, contraindications, side effects, safety warnings",
  },
  {
    number: 3,
    name: "FAQ Generator",
    desc: "Produces Q&A content pairs with key points, warnings, and customer-friendly language",
  },
  {
    number: 4,
    name: "Workflow Builder",
    desc: "Generates SOPs with step-by-step scripts, escalation rules, and decision trees",
  },
  {
    number: 5,
    name: "HIPAA Auditor",
    desc: "Scans all content for compliance violations, auto-corrects issues, generates audit reports",
  },
  {
    number: 6,
    name: "QA Testing Engine",
    desc: "Stress-tests content with 1500+ synthetic questions, catches errors before launch",
  },
  {
    number: 7,
    name: "Chatbot Optimizer",
    desc: "Converts content to chatbot-ready format with atomic Q&A entries and routing logic",
  },
  {
    number: 8,
    name: "Format Converter",
    desc: "Exports to platform specs — Guru, Intercom, Zendesk, JSON, HTML, or custom formats",
  },
];

export function EightModules() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#009e22] mb-4 block">
            The System
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            8 Specialized Modules
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-[#94877c]">
            Each module handles one part of the knowledge base creation process.
            Content flows through the pipeline automatically, with each module
            building on previous outputs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-on-scroll">
          {modules.map((mod) => (
            <div
              key={mod.number}
              className="relative bg-white border border-[#e8d3c0] rounded-xl p-6 hover:border-[#009e22]/40 transition-colors group overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#009e22] to-[#009e22]/60" />
              <div className="text-sm font-mono text-[#94877c] mb-2">
                {String(mod.number).padStart(2, "0")}
              </div>
              <h3 className="text-[#009e22] font-semibold mb-2">{mod.name}</h3>
              <p className="text-sm text-[#94877c]">{mod.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

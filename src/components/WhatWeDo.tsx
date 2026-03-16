import { CheckCircleIcon } from "@/components/icons";

const components = [
  { title: "Legal & Corporate", desc: "MSO/PC structure, contracts, HIPAA BAAs" },
  { title: "Regulatory", desc: "Multi-state compliance, DEA, PDMP integration" },
  { title: "Technology", desc: "EMR, video, scheduling, patient portal" },
  { title: "Provider Network", desc: "Clinician networks, credentialing, protocols" },
  { title: "Pharmacy", desc: "Compounding partnerships, fulfillment, routing" },
  { title: "Insurance", desc: "Malpractice, cyber liability, risk mitigation" },
  { title: "Marketing", desc: "Website, SEO, lead capture, compliance" },
  { title: "AI Knowledge Base", desc: "MedKB Automator (available on select packages)" },
];

const audiences = [
  { title: "Healthcare Entrepreneurs", desc: "First-time telehealth founders" },
  { title: "Existing Practices", desc: "Clinics expanding to virtual care" },
  { title: "Wellness Brands", desc: "Adding prescription services" },
  { title: "PE/VC Portfolio", desc: "Rapid compliant infrastructure" },
  { title: "Health Systems", desc: "D2C telehealth service lines" },
  { title: "Pharmacies", desc: "Vertical integration with prescribers" },
];

const categories = [
  "Weight Loss/GLP-1",
  "Men's Health",
  "Women's Health",
  "Mental Health",
  "Dermatology",
  "Peptides & Wellness",
];

export function WhatWeDo() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#ad4e00] mb-4 block">
            What We Build
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            Complete Telehealth Platform Development
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-[#94877c]">
            Everything needed to launch a compliant telehealth/telepharmacy
            business — not consulting, not templates, but a complete operational
            company.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white border border-[#e8d3c0] rounded-xl p-6 sm:p-8 animate-on-scroll">
            <h3 className="text-xl font-semibold text-[#2b180a] mb-6">
              8 Components Included:
            </h3>
            <div className="space-y-4">
              {components.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-[#009e22] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#2b180a] font-medium">{item.title}</span>
                    <span className="text-[#94877c]"> — {item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#e8d3c0] rounded-xl p-6 sm:p-8 animate-on-scroll">
            <h3 className="text-xl font-semibold text-[#2b180a] mb-6">
              Who This Is For:
            </h3>
            <div className="space-y-4">
              {audiences.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-[#009e22] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#2b180a] font-medium">{item.title}</span>
                    <span className="text-[#94877c]"> — {item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 text-center animate-on-scroll">
          <p className="text-[#94877c] mb-4">High-growth categories:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <span
                key={cat}
                className="px-4 py-2 text-sm text-[#3e2407] bg-[#efe7dd] border border-[#e8d3c0] rounded-full"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

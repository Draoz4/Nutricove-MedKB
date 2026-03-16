const competitors = [
  {
    approach: "Manual In-House Build",
    cost: "$52K - $112K",
    timeline: "3-6 months",
    notes: "600 hours at $85-185/hr",
  },
  {
    approach: "Support Ninja / BPO",
    cost: "$18K - $45K",
    timeline: "2-4 months",
    notes: "Outsourced, variable quality",
  },
  {
    approach: "Healthcare Content Agencies",
    cost: "$35K - $80K",
    timeline: "2-4 months",
    notes: "Specialized medical writers",
  },
  {
    approach: "Pharma Documentation Services",
    cost: "$75K - $200K+",
    timeline: "4-6 months",
    notes: "Full MLR review",
  },
];

export function Results() {
  return (
    <section id="results" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#f6f0e9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#ad4e00] mb-4 block">
            Results
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            What Others Charge vs. What We Deliver
          </h2>
        </div>

        <div className="overflow-x-auto animate-on-scroll mb-16">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-[#dab697]">
                <th className="text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider text-[#94877c]">
                  Approach
                </th>
                <th className="text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider text-[#94877c]">
                  Typical Cost
                </th>
                <th className="text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider text-[#94877c]">
                  Timeline
                </th>
                <th className="text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider text-[#94877c]">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((row) => (
                <tr key={row.approach} className="border-b border-[#e8d3c0]">
                  <td className="py-4 px-4 text-[#3e2407]">{row.approach}</td>
                  <td className="py-4 px-4 text-[#ad4e00] font-medium">
                    {row.cost}
                  </td>
                  <td className="py-4 px-4 text-[#3e2407]">{row.timeline}</td>
                  <td className="py-4 px-4 text-[#94877c] text-sm">
                    {row.notes}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#009e22]/10 border border-[#009e22]/20 rounded-lg">
                <td className="py-4 px-4 text-[#2b180a] font-bold">
                  MedKB Automator
                </td>
                <td className="py-4 px-4 text-[#009e22] font-bold">
                  Fraction of the cost
                </td>
                <td className="py-4 px-4 text-[#009e22] font-bold">
                  3-5 days
                </td>
                <td className="py-4 px-4 text-[#009e22] text-sm font-medium">
                  Full generation + compliance + testing
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="animate-on-scroll rounded-xl bg-gradient-to-r from-[#009e22]/10 to-[#009e22]/5 border border-[#009e22]/20 p-8 sm:p-10 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#2b180a] mb-3">
            Case Study: 142 Cards in 3 Days
          </h3>
          <p className="text-[#3e2407] max-w-2xl mx-auto">
            Client expected 3-6 months and $75K+ budget. 97% QA pass rate.
            Compliance audit caught issues they would have missed.
          </p>
        </div>
      </div>
    </section>
  );
}

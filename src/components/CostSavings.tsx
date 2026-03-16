const diyCosts = [
  { component: "Healthcare Attorney", cost: "$15K-$40K" },
  { component: "Compliance Consultant", cost: "$10K-$25K" },
  { component: "Technology Development", cost: "$40K-$150K" },
  { component: "Knowledge Base (Manual)", cost: "$52K-$112K" },
];

export function CostSavings() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#ad4e00] mb-4 block">
            The Math
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2b180a] mb-4">
            The Cost of Doing It Yourself
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-[#94877c]">
            Most founders don&apos;t realize how much time and money goes into
            launching a compliant telehealth company until they&apos;re already
            deep in it.
          </p>
        </div>

        <div className="animate-on-scroll bg-white border border-[#e8d3c0] rounded-xl overflow-hidden mb-8">
          {diyCosts.map((item) => (
            <div
              key={item.component}
              className="flex justify-between items-center border-b border-[#e8d3c0] last:border-b-0 px-6 py-4"
            >
              <span className="text-[#3e2407]">{item.component}</span>
              <span className="text-[#ad4e00] font-semibold">{item.cost}</span>
            </div>
          ))}
          <div className="flex justify-between items-center bg-[#efe7dd] px-6 py-5 border-t border-[#dab697]">
            <span className="text-[#2b180a] font-bold text-lg">DIY Total</span>
            <span className="text-[#ad4e00] font-bold text-lg">
              $162K-$432K
            </span>
          </div>
        </div>

        <div className="animate-on-scroll text-center">
          <p className="text-[#3e2407] text-lg mb-6">
            We include all of this — and more — at a fraction of the DIY cost.{" "}
            <strong className="text-[#2b180a]">
              Schedule a call to get a custom quote.
            </strong>
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-[#ad4e00] hover:bg-[#c45a00] rounded-lg transition-colors"
          >
            Book a Strategy Call
          </a>
        </div>
      </div>
    </section>
  );
}

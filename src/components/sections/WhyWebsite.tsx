import { CheckCircle2 } from "lucide-react";

export function WhyWebsite() {
  const reasons = [
    "Customers search Google before they visit. If you're not there, they go to competitors.",
    "Stop losing 20-30% of your revenue to third-party delivery and booking apps.",
    "A professional website builds instant credibility and trust with new customers.",
    "Control your own story, menu, and pricing without relying on social media algorithms."
  ];

  return (
    <section className="py-24 bg-paper blueprint-divider">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-navy mb-6">
              Why your business needs more than just an Instagram page.
            </h2>
            <p className="text-slate text-lg mb-8">
              Social media is great for sharing updates, but it&apos;s not a storefront. A dedicated website is your 24/7 digital property where you control the entire customer experience.
            </p>
            <ul className="space-y-4">
              {reasons.map((reason, index) => (
                <li key={index} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-blueprint-teal shrink-0 mt-0.5" />
                  <span className="text-slate">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-blueprint-teal/5 rounded-lg -rotate-3" />
            <div className="bg-white border border-slate/10 p-8 rounded-lg relative shadow-lg">
              <div className="font-mono text-sm text-slate/50 mb-4 pb-4 border-b border-slate/10 flex justify-between">
                <span>ANALYSIS</span>
                <span>FIG 01.</span>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-ink-navy">Direct Website Bookings</span>
                    <span className="text-signal-green font-mono">0% Commission</span>
                  </div>
                  <div className="w-full bg-slate/10 rounded-full h-2">
                    <div className="bg-signal-green h-2 rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-ink-navy">Third-Party Apps</span>
                    <span className="text-red-500 font-mono">20-30% Commission</span>
                  </div>
                  <div className="w-full bg-slate/10 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '70%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

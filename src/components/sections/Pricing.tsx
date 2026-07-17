import { pricingData } from "@/data/pricing";
import { Check } from "lucide-react";
import clsx from "clsx";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-slate/5 blueprint-divider">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-navy mb-4">
            Transparent Pricing
          </h2>
          <p className="text-slate text-lg">
            No hidden fees. Just clear, upfront costs for professional engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingData.map((plan, index) => (
            <div
              key={index}
              className={clsx(
                "relative p-8 rounded-lg border bg-paper flex flex-col",
                plan.highlighted
                  ? "border-blueprint-teal shadow-xl md:-translate-y-4"
                  : "border-slate/10"
              )}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blueprint-teal text-paper font-mono text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Recommended
                </div>
              )}

              <div className="mb-8">
                <h3 className="font-display text-xl font-bold text-ink-navy mb-2">
                  {plan.tier}
                </h3>
                <div className="font-display text-3xl font-bold text-ink-navy mb-4">
                  {plan.price}
                </div>
                <p className="text-sm text-slate/80 h-16">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3 text-sm text-slate">
                    <Check className="w-4 h-4 text-blueprint-teal shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={clsx(
                  "w-full py-3 rounded text-center font-medium transition-colors block font-mono text-sm",
                  plan.highlighted
                    ? "bg-blueprint-teal text-paper hover:bg-blueprint-teal/90"
                    : "bg-ink-navy text-paper hover:bg-ink-navy/90"
                )}
              >
                SELECT PLAN
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-slate/60 max-w-2xl mx-auto">
          *Note: Pricing covers design and development. Domain registration and yearly hosting costs are separate. We can help you secure the best rates for these.
        </div>
      </div>
    </section>
  );
}

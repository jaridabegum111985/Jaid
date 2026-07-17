import { servicesData } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate/5 blueprint-divider">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-navy mb-4">
            Everything you need to succeed online.
          </h2>
          <p className="text-slate text-lg">
            We don&apos;t just build pages. We build functional tools designed to bring you more customers and streamline your operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-paper p-8 rounded-lg border border-slate/10 hover:border-blueprint-teal/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-blueprint-teal/10 rounded flex items-center justify-center mb-6 group-hover:bg-blueprint-teal/20 transition-colors">
                  <Icon className="w-6 h-6 text-blueprint-teal" />
                </div>
                <h3 className="font-display text-xl font-bold text-ink-navy mb-3">
                  {service.title}
                </h3>
                <p className="text-slate/80 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

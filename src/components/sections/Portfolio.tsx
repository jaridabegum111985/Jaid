import { portfolioData } from "@/data/portfolio";

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-paper blueprint-divider">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-navy mb-4">
              Our Blueprint Register
            </h2>
            <p className="text-slate text-lg">
              Recent projects engineered for local businesses. Fast, functional, and built to convert.
            </p>
          </div>
          <div className="font-mono text-sm text-slate/50 border border-slate/20 px-3 py-1">
            VIEWING ALL RECORDS
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white border border-slate/10 p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Blueprint Register Styling */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink-navy/20 m-2" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-ink-navy/20 m-2" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-ink-navy/20 m-2" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink-navy/20 m-2" />

              <div className="flex justify-between items-start mb-8">
                <div className="font-mono text-xs text-blueprint-teal font-medium tracking-wider bg-blueprint-teal/10 px-2 py-1">
                  {project.type}
                </div>
                <div className="font-mono text-xs text-slate/40">
                  FIG. {project.id}
                </div>
              </div>

              {/* Placeholder for project image/mockup */}
              <div className="aspect-[4/3] bg-slate/5 mb-6 rounded flex items-center justify-center border border-slate/10 overflow-hidden group-hover:border-blueprint-teal/30 transition-colors">
                <div className="font-mono text-sm text-slate/30">MOCKUP PREVIEW</div>
              </div>

              <h3 className="font-display text-xl font-bold text-ink-navy mb-2">
                {project.name}
              </h3>
              <p className="text-slate/80 text-sm">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

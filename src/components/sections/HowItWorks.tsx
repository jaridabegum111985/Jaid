export function HowItWorks() {
  const phases = [
    {
      id: "01",
      title: "SURVEY",
      description: "We learn about your business, your goals, and your target audience in a quick discovery call."
    },
    {
      id: "02",
      title: "DRAFT",
      description: "We create a wireframe and design concept tailored specifically to your brand identity."
    },
    {
      id: "03",
      title: "BUILD",
      description: "Our developers bring the design to life with clean, fast, and responsive code."
    },
    {
      id: "04",
      title: "HANDOVER",
      description: "We launch your site, test everything, and train you on how to manage it."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-ink-navy text-paper blueprint-divider relative overflow-hidden">
      {/* Decorative blueprint grid background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(var(--color-blueprint-teal) 1px, transparent 1px), linear-gradient(90deg, var(--color-blueprint-teal) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            The Blueprint Process
          </h2>
          <p className="text-paper/70 text-lg max-w-2xl">
            A clear, structured approach from initial concept to final launch. No guesswork, just results.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {phases.map((phase, index) => (
            <div key={index} className="relative">
              {/* Connection line for desktop */}
              {index < phases.length - 1 && (
                <div className="hidden md:block absolute top-4 left-[80%] w-[40%] h-[1px] bg-blueprint-teal/30 border-t border-dashed" />
              )}

              <div className="font-mono text-sm text-blueprint-teal mb-4 tracking-wider">
                PHASE {phase.id} — {phase.title}
              </div>
              <div className="w-8 h-8 rounded bg-blueprint-teal/20 border border-blueprint-teal/50 flex items-center justify-center mb-6">
                <div className="w-2 h-2 rounded-full bg-blueprint-teal" />
              </div>
              <p className="text-paper/80 text-sm leading-relaxed">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

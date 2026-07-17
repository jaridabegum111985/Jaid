export function TrustBar() {
  const stats = [
    { value: "50+", label: "Businesses Launched" },
    { value: "14 Days", label: "Average Build Time" },
    { value: "100%", label: "Mobile Optimized" },
    { value: "24/7", label: "Local Support" },
  ];

  return (
    <section className="bg-ink-navy py-12 border-y border-blueprint-teal/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-blueprint-teal/20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center px-4 first:border-l-0">
              <div className="font-display text-3xl sm:text-4xl font-bold text-paper mb-2">
                {stat.value}
              </div>
              <div className="font-mono text-xs sm:text-sm text-blueprint-teal tracking-wider uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

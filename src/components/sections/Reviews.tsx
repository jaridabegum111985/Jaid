import { testimonialsData } from "@/data/testimonials";
import { Quote } from "lucide-react";

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-ink-navy text-paper blueprint-divider">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Client Testimonials
          </h2>
          <p className="text-paper/70 text-lg">
            Don&apos;t just take our word for it. Here is what local business owners have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonialsData.map((review, index) => (
            <div
              key={index}
              className="bg-paper/5 border border-blueprint-teal/20 p-8 rounded relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-blueprint-teal/20" />
              <p className="text-paper/90 text-lg mb-6 relative z-10 leading-relaxed italic">
                &quot;{review.quote}&quot;
              </p>
              <div>
                <div className="font-display font-bold text-paper">{review.author}</div>
                <div className="font-mono text-xs text-blueprint-teal mt-1">{review.business}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

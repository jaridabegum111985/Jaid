"use client";

import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-slate/5 blueprint-divider">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">

          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-navy mb-6">
              Let&apos;s draft your new digital storefront.
            </h2>
            <p className="text-slate text-lg mb-8">
              Fill out the form to get a detailed quote within 24 hours, or chat with us directly on WhatsApp for an immediate response.
            </p>

            <a
              href="https://wa.me/910000000000" // Replace with actual WhatsApp link
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-lg font-medium hover:bg-[#20bd5a] transition-colors mb-12 w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-6 h-6" />
              Chat on WhatsApp
            </a>

            <div className="space-y-6 text-sm text-slate">
              <div>
                <strong className="font-mono text-xs text-blueprint-teal block mb-1 uppercase">Email</strong>
                <a href="mailto:hello@webarchitects.in" className="hover:text-blueprint-teal transition-colors text-lg">hello@webarchitects.in</a>
              </div>
              <div>
                <strong className="font-mono text-xs text-blueprint-teal block mb-1 uppercase">Location</strong>
                <p className="text-lg">Guwahati, Assam</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg border border-slate/10 shadow-sm relative">
            {/* Form decorative corners */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blueprint-teal/30 -translate-x-1 -translate-y-1" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-blueprint-teal/30 translate-x-1 -translate-y-1" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-blueprint-teal/30 -translate-x-1 translate-y-1" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blueprint-teal/30 translate-x-1 translate-y-1" />

            <h3 className="font-display text-2xl font-bold text-ink-navy mb-6">Request a Quote</h3>

            {isSuccess ? (
              <div className="bg-signal-green/10 border border-signal-green/20 text-signal-green p-6 rounded text-center">
                <p className="font-medium mb-2">Inquiry Received!</p>
                <p className="text-sm">We&apos;ll review your details and get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="font-mono text-xs text-slate/70 uppercase">Your Name</label>
                    <input type="text" id="name" required className="w-full bg-slate/5 border border-slate/20 rounded px-4 py-2.5 focus:outline-none focus:border-blueprint-teal focus:ring-1 focus:ring-blueprint-teal transition-shadow" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="business" className="font-mono text-xs text-slate/70 uppercase">Business Name</label>
                    <input type="text" id="business" required className="w-full bg-slate/5 border border-slate/20 rounded px-4 py-2.5 focus:outline-none focus:border-blueprint-teal focus:ring-1 focus:ring-blueprint-teal transition-shadow" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="type" className="font-mono text-xs text-slate/70 uppercase">Business Type</label>
                  <select id="type" required className="w-full bg-slate/5 border border-slate/20 rounded px-4 py-2.5 focus:outline-none focus:border-blueprint-teal focus:ring-1 focus:ring-blueprint-teal transition-shadow appearance-none">
                    <option value="">Select an option</option>
                    <option value="cafe">Cafe / Restaurant</option>
                    <option value="homestay">Homestay / Hotel</option>
                    <option value="retail">Local Retail</option>
                    <option value="service">Service Business</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="font-mono text-xs text-slate/70 uppercase">Phone / WhatsApp Number</label>
                  <input type="tel" id="phone" required className="w-full bg-slate/5 border border-slate/20 rounded px-4 py-2.5 focus:outline-none focus:border-blueprint-teal focus:ring-1 focus:ring-blueprint-teal transition-shadow" />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="requirements" className="font-mono text-xs text-slate/70 uppercase">Project Requirements</label>
                  <textarea id="requirements" rows={4} required className="w-full bg-slate/5 border border-slate/20 rounded px-4 py-2.5 focus:outline-none focus:border-blueprint-teal focus:ring-1 focus:ring-blueprint-teal transition-shadow" placeholder="Tell us a bit about what you need..."></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-ink-navy text-paper py-3.5 rounded font-medium flex items-center justify-center gap-2 hover:bg-ink-navy/90 transition-colors disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

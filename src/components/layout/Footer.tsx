import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink-navy text-paper py-12 border-t border-blueprint-teal/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="font-display text-2xl font-bold tracking-tight text-paper">
              Web<span className="text-blueprint-teal">Architects</span>
            </Link>
            <p className="mt-4 text-paper/70 max-w-xs text-sm">
              Building professional, high-converting websites for small businesses in Assam and across India.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-sm text-blueprint-teal font-semibold tracking-wider uppercase mb-4">Nav</h3>
            <ul className="space-y-2">
              {['Services', 'Portfolio', 'Pricing', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-sm text-paper/80 hover:text-paper transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-sm text-blueprint-teal font-semibold tracking-wider uppercase mb-4">Location</h3>
            <address className="text-sm text-paper/80 not-italic space-y-2">
              <p>Guwahati, Assam</p>
              <p>India</p>
              <p className="pt-2">
                <a href="mailto:hello@webarchitects.in" className="hover:text-paper transition-colors">
                  hello@webarchitects.in
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-paper/10 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-paper/50">
            &copy; {new Date().getFullYear()} WebArchitects. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex gap-4">
            <a href="#" className="text-paper/50 hover:text-paper transition-colors text-xs">Privacy Policy</a>
            <a href="#" className="text-paper/50 hover:text-paper transition-colors text-xs">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

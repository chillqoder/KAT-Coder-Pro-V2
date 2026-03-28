import { FOOTER } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12">
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="text-2xl font-bold text-white tracking-tighter">
              VIBE<span className="text-primary">.DEV</span>
            </a>
            <p className="mt-4 text-white/50 text-sm leading-relaxed">
              {FOOTER.tagline}
            </p>
            <div className="flex gap-4 mt-6">
              {FOOTER.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-white/40 hover:text-white transition-colors text-sm"
                  aria-label={social.name}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4">
              {FOOTER.services.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/50 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              {FOOTER.company.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/50 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              {FOOTER.legal.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/50 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <a
              href={`mailto:${FOOTER.email}`}
              className="text-white/50 hover:text-primary transition-colors text-sm"
            >
              {FOOTER.email}
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} VIBE.DEV. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Crafted with AI & human expertise
          </p>
        </div>
      </div>
    </footer>
  );
}

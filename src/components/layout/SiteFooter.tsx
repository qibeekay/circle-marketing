import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { BRAND_INFO, OFFICES, SERVICES } from "@/data/siteConfig";
import { CircleLogo } from "@/components/ui/CircleLogo";
import { CircleLink } from "@/context/RouterContext";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FooterWireframeWordmark } from "@/components/visuals/FooterWireframeWordmark";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#0B0B0A] text-[#F2F0EC] border-t border-white/10 overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-12 pt-14 md:pt-20 pb-8 md:pb-10">
        {/* TOP ROW: Tagline + Newsletter on left | Oversized Oval Contact Button on right */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-12 md:pb-16 border-b border-white/12">
          <div className="space-y-5 max-w-md">
            <div className="flex items-center gap-3">
              <CircleLogo size={30} />
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                {BRAND_INFO.tagline}
              </span>
            </div>

            <form onSubmit={handleSubscribe} noValidate className="space-y-2">
              {status === "subscribed" ? (
                <div className="flex items-center gap-2 text-sm text-white py-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#FF0000] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </span>
                  <span>You’re on the studio notes list.</span>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <input
                    id="footer-dispatch"
                    type="email"
                    value={email}
                    aria-label="Email address for studio updates"
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="name@company.com"
                    className="flex-1 h-11 px-4 rounded-lg bg-white/4 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF0000] transition-colors"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-lg bg-[#FF0000] text-white text-sm font-medium hover:bg-[#d60000] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
              {status === "error" && (
                <p role="alert" className="text-xs text-[#FF4D4D]">
                  Enter a valid email address.
                </p>
              )}
            </form>
          </div>

          {/* Oversized Oval Hairline Contact Button */}
          <div className="shrink-0 self-start lg:self-center">
            <MagneticButton strength={0.2}>
              <CircleLink
                to="/contact"
                data-cursor="Talk"
                className="inline-flex items-center justify-center px-10 sm:px-14 h-16 sm:h-22 rounded-full border border-white/45 text-2xl sm:text-4xl font-display font-normal tracking-[-0.035em] text-white hover:bg-[#FF0000] hover:border-[#FF0000] transition-colors duration-300"
              >
                Let’s Work Together
              </CircleLink>
            </MagneticButton>
          </div>
        </div>

        {/* MIDDLE DIRECTORY: Clean Retool-inspired hairline-separated columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 py-12 md:py-14">
          {/* Column 1: Services */}
          <div className="space-y-4 lg:border-l lg:border-white/12 lg:pl-6">
            <p className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-white/45">
              Services
            </p>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <CircleLink
                    to={`/services/${srv.slug}`}
                    className="text-white/75 hover:text-[#FF4D4D] transition-colors"
                  >
                    {srv.shortTitle}
                  </CircleLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Company */}
          <div className="space-y-4 lg:border-l lg:border-white/12 lg:pl-6">
            <p className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-white/45">
              Company
            </p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "Services", to: "/services" },
                { label: "Our Work", to: "/work" },
                {
                  label: "Energy Hack Case Study",
                  to: "/work/the-energy-hack-podcast",
                },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <CircleLink
                    to={link.to}
                    className="text-white/75 hover:text-[#FF4D4D] transition-colors"
                  >
                    {link.label}
                  </CircleLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="space-y-4 lg:border-l lg:border-white/12 lg:pl-6">
            <p className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-white/45">
              Connect
            </p>
            <ul className="space-y-2.5 text-sm">
              {BRAND_INFO.socialLinks.map((social) => (
                <li key={social.label}>
                  <CircleLink
                    to="/contact"
                    className="text-white/75 hover:text-[#FF4D4D] transition-colors"
                  >
                    {social.label}
                  </CircleLink>
                </li>
              ))}
            </ul>
            <div className="pt-2 space-y-1 font-mono-data text-[11px] text-white/55">
              <p>{BRAND_INFO.email}</p>
              <p>{BRAND_INFO.phone}</p>
            </div>
          </div>

          {/* Column 4: Studio & Legal */}
          <div className="space-y-4 lg:border-l lg:border-white/12 lg:pl-6 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-white/45">
                Studio
              </p>
              {OFFICES.map((office) => (
                <div key={office.city} className="space-y-1">
                  <p className="text-sm font-medium text-white">
                    {office.city}, Nigeria
                  </p>
                  <p className="text-xs text-white/60 leading-relaxed">
                    {office.address}
                  </p>
                </div>
              ))}
              <p className="font-mono-data text-[10px] text-white/45 pt-1">
                {BRAND_INFO.hours}
              </p>
            </div>

            <div className="pt-6 space-y-1 font-mono-data text-[10px] uppercase tracking-[0.08em] text-white/40">
              <p>
                © {year} {BRAND_INFO.shortName}
              </p>
              <p>{BRAND_INFO.tagline}</p>
            </div>
          </div>
        </div>

        {/* BOTTOM MONUMENTAL CONTINUOUS-LINE WORDMARK ("CIRCLEHQ.") — full viewport bleed */}
      </div>
      <div className="w-full px-4 sm:px-8 md:px-12 pb-8 md:pb-10">
        <FooterWireframeWordmark />
      </div>
    </footer>
  );
}

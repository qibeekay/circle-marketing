import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, ArrowRight, RotateCcw } from "lucide-react";
import { BRAND_INFO, OFFICES, SERVICES } from "@/data/siteConfig";
import { useRouter } from "@/context/RouterContext";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ContactTelephoneWireframe } from "@/components/visuals/ContactTelephoneWireframe";
import { smoothScrollTo } from "@/utils/smoothScroll";

const BUDGETS = [
  "Under £10k",
  "£10k – £25k",
  "£25k – £60k",
  "£60k+ / Retainer",
];
const TIMELINES = [
  "Under 4 weeks",
  "1 – 2 months",
  "Quarter launch",
  "Exploratory",
];

interface FormErrors {
  name?: string;
  email?: string;
  services?: string;
  message?: string;
}

export function ContactPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { preselectedService, clearPreselectedService } = useRouter();
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "branding-and-strategy",
  ]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService)
          ? prev
          : [...prev, preselectedService],
      );
      clearPreselectedService();
    }
  }, [preselectedService, clearPreselectedService]);

  const toggleService = (slug: string) => {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
    setErrors((e) => ({ ...e, services: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid work email.";
    }
    if (selectedServices.length === 0) {
      nextErrors.services = "Select at least one service.";
    }
    if (message.trim().length < 15) {
      nextErrors.message = "Share a brief overview (15+ characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    smoothScrollTo(0);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setCompany("");
    setEmail("");
    setMessage("");
    setSelectedServices([]);
    setErrors({});
  };

  const pickedLabels = SERVICES.filter((s) =>
    selectedServices.includes(s.slug),
  ).map((s) => s.title);

  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".contact-hero-meta", {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
      })
        .from(
          ".contact-hero-word",
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.92,
            stagger: 0.1,
          },
          "-=0.45",
        )
        .from(
          ".contact-hero-wireframe",
          {
            scale: 0.92,
            opacity: 0,
            duration: 1.15,
            ease: "power3.out",
          },
          "-=0.85",
        )
        .from(
          ".contact-hero-bottom",
          {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          "-=0.65",
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToBrief = () => {
    smoothScrollTo("#project-brief-section", { offset: -96 });
  };

  return (
    <div
      ref={rootRef}
      className="bg-canvas text-primary min-h-screen overflow-x-clip"
    >
      {/* CONTACT HERO — Editorial Geist Type + Interactive Classic Telephone Wireframe */}
      <section className="relative min-h-[90svh] flex flex-col justify-between pt-28 md:pt-32 pb-14 md:pb-20 px-6 md:px-12 overflow-hidden border-b border-hairline">
        <ContactTelephoneWireframe className="contact-hero-wireframe absolute inset-0 w-full h-full z-0" />

        <span
          aria-hidden="true"
          className="contact-hero-meta hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono-data text-[10px] tracking-[0.16em] text-muted/70 whitespace-nowrap select-none pointer-events-none z-10"
        >
          06.4541° N · 03.3947° E — LAGOS
        </span>

        <div className="relative z-10 max-w-380 w-full mx-auto flex items-center justify-between">
          <span className="contact-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
            ( Contact · Project brief )
          </span>
          <button
            type="button"
            onClick={handleScrollToBrief}
            className="contact-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted hover:text-brand-red-safe transition-colors"
          >
            ( Scroll )
          </button>
        </div>

        <div className="relative z-10 max-w-380 w-full mx-auto py-12 md:py-16">
          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.85rem,9.2vw,8.6rem)] text-primary select-none">
            <span className="block overflow-hidden">
              <span className="contact-hero-word block">Start a</span>
            </span>
            <span className="block overflow-hidden md:pl-[12vw]">
              <span className="contact-hero-word block">
                conversation<span className="text-[#FF0000]">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 max-w-380 w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <p className="contact-hero-bottom text-base sm:text-lg text-primary/85 leading-[1.52] max-w-[42ch]">
            Tell us what you are building, launching, or planning in Lagos or
            beyond. We reply directly within one business day with honest next
            steps.
          </p>

          <div className="contact-hero-bottom shrink-0 self-start sm:self-end">
            <MagneticButton>
              <button
                type="button"
                onClick={handleScrollToBrief}
                className="inline-flex items-center gap-3 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Open project brief</span>
                <ArrowRight size={15} />
              </button>
            </MagneticButton>
          </div>
        </div>
      </section>

      <section
        id="project-brief-section"
        className="max-w-380 mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-16 scroll-mt-24"
      >
        {/* Left Desks */}
        <aside className="lg:col-span-4 space-y-10 lg:sticky lg:top-28 lg:self-start">
          <p className="text-base text-secondary leading-relaxed">
            Select every discipline your launch needs. We reply within one
            business day with honest scope options and next steps.
          </p>

          <div className="space-y-6 pt-6 border-t border-hairline">
            <div>
              <p className="font-mono-data text-[11px] text-muted mb-1">
                Direct
              </p>
              <p className="text-base font-medium text-primary">
                {BRAND_INFO.email}
              </p>
              <p className="font-mono-data text-xs text-secondary mt-1">
                {BRAND_INFO.phone}
              </p>
            </div>
            {OFFICES.map((o) => (
              <div key={o.city}>
                <p className="font-mono-data text-[11px] text-muted mb-1">
                  {o.city}
                </p>
                <p className="text-sm text-secondary leading-relaxed">
                  {o.address}
                </p>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Editorial Brief Form */}
        <div className="lg:col-span-8">
          {submitted ? (
            <div className="py-10 space-y-8 border-t-2 border-[#FF0000]">
              <div className="w-12 h-12 rounded-full bg-[#FF0000] text-white flex items-center justify-center">
                <Check size={22} />
              </div>
              <div className="space-y-3">
                <p className="font-mono-data text-xs text-brand-red-safe">
                  Brief received · Demo preview
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
                  Thank you, {name.split(" ")[0]}.
                </h2>
                <p className="text-base text-secondary max-w-xl leading-relaxed">
                  On a live deployment this routes straight to the{" "}
                  {BRAND_INFO.legalName} producers with confirmation sent to{" "}
                  <strong className="text-primary font-medium">{email}</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-hairline text-sm">
                <div>
                  <p className="font-mono-data text-[11px] text-muted mb-2">
                    Selected services
                  </p>
                  <ul className="space-y-1.5">
                    {pickedLabels.map((title) => (
                      <li
                        key={title}
                        className="flex items-center gap-2 text-primary"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000]" />
                        <span>{title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="font-mono-data text-[11px] text-muted">
                      Budget
                    </p>
                    <p className="text-primary mt-0.5">{budget}</p>
                  </div>
                  <div>
                    <p className="font-mono-data text-[11px] text-muted">
                      Timeline
                    </p>
                    <p className="text-primary mt-0.5">{timeline}</p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary border-b border-hairline-strong pb-1"
              >
                <RotateCcw size={14} />
                <span>Send another brief</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-14">
              {/* 01 Services */}
              <fieldset className="space-y-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                  <legend className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em]">
                    01. Select disciplines
                  </legend>
                  <span className="font-mono-data text-xs text-muted">
                    {selectedServices.length} / {SERVICES.length}
                  </span>
                </div>
                <div className="divide-y divide-hairline">
                  {SERVICES.map((srv) => {
                    const active = selectedServices.includes(srv.slug);
                    return (
                      <button
                        key={srv.slug}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleService(srv.slug)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left group transition-colors"
                      >
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span
                            className={`font-mono-data text-xs shrink-0 ${
                              active
                                ? "text-brand-red-safe font-medium"
                                : "text-muted"
                            }`}
                          >
                            {srv.index}
                          </span>
                          <span
                            className={`text-base sm:text-lg font-medium transition-transform ${
                              active
                                ? "text-brand-red-safe translate-x-1"
                                : "text-primary group-hover:translate-x-1"
                            }`}
                          >
                            {srv.title}
                          </span>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? "bg-[#FF0000] border-[#FF0000] text-white"
                              : "border-hairline-strong group-hover:border-[#FF0000]"
                          }`}
                        >
                          {active && <Check size={13} strokeWidth={2.75} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.services && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-brand-red-safe"
                  >
                    {errors.services}
                  </p>
                )}
              </fieldset>

              {/* 02 Budget & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <fieldset className="space-y-4">
                  <legend className="font-display text-lg font-bold tracking-[-0.02em]">
                    02. Budget range
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {BUDGETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        aria-pressed={budget === b}
                        onClick={() => setBudget(b)}
                        className={`px-4 h-9 rounded-full text-xs font-medium border transition-colors ${
                          budget === b
                            ? "bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] border-transparent"
                            : "border-hairline-strong text-secondary hover:text-primary"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="space-y-4">
                  <legend className="font-display text-lg font-bold tracking-[-0.02em]">
                    03. Timeline
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={timeline === t}
                        onClick={() => setTimeline(t)}
                        className={`px-4 h-9 rounded-full text-xs font-medium border transition-colors ${
                          timeline === t
                            ? "bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] border-transparent"
                            : "border-hairline-strong text-secondary hover:text-primary"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              {/* 03 Underline Inputs */}
              <div className="space-y-8">
                <p className="font-display text-lg font-bold tracking-[-0.02em]">
                  04. Tell us about it
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block font-mono-data text-[11px] text-muted"
                    >
                      Your name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((er) => ({ ...er, name: undefined }));
                      }}
                      placeholder="Alex Morgan"
                      className="editorial-input"
                    />
                    {errors.name && (
                      <p
                        role="alert"
                        className="text-xs text-brand-red-safe mt-1.5"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-company"
                      className="block font-mono-data text-[11px] text-muted"
                    >
                      Brand or company
                    </label>
                    <input
                      id="brief-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your brand or company"
                      className="editorial-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-email"
                    className="block font-mono-data text-[11px] text-muted"
                  >
                    Work email *
                  </label>
                  <input
                    id="brief-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((er) => ({ ...er, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className="editorial-input"
                  />
                  {errors.email && (
                    <p
                      role="alert"
                      className="text-xs text-brand-red-safe mt-1.5"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brief-message"
                    className="block font-mono-data text-[11px] text-muted"
                  >
                    Project goals &amp; context *
                  </label>
                  <textarea
                    id="brief-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setErrors((er) => ({ ...er, message: undefined }));
                    }}
                    placeholder="What are you launching, who needs to care, and what does success look like?"
                    className="editorial-input resize-y"
                  />
                  {errors.message && (
                    <p
                      role="alert"
                      className="text-xs text-brand-red-safe mt-1.5"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <MagneticButton
                  type="submit"
                  cursorLabel="Send"
                  className="px-9 h-14 rounded-full bg-[#FF0000] text-white text-sm font-semibold hover:bg-[#cc0000] transition-colors gap-2.5"
                >
                  <span>Send brief</span>
                  <ArrowRight size={17} />
                </MagneticButton>
                <span className="font-mono-data text-xs text-muted">
                  Reply within 1 business day
                </span>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, ArrowRight, RotateCcw } from 'lucide-react';
import { BRAND_INFO, SERVICES } from '@/data/siteConfig';
import { useRouter } from '@/context/RouterContext';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ContactTelephoneWireframe } from '@/components/visuals/ContactTelephoneWireframe';
import { smoothScrollTo } from '@/utils/smoothScroll';

const TIMELINES = [
  'Immediate (Under 4 weeks)',
  '1 – 2 months',
  'Upcoming quarter',
  'Ongoing retainer / Flexible',
];

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  services?: string;
  message?: string;
}

export function ContactPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { preselectedService, clearPreselectedService } = useRouter();
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'social-media-management',
  ]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices([preselectedService]);
      clearPreselectedService();
    }
  }, [preselectedService, clearPreselectedService]);

  const toggleService = (slug: string) => {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
    setErrors((e) => ({ ...e, services: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    }
    if (selectedServices.length === 0) {
      nextErrors.services = 'Select at least one service you are interested in.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Tell us a little about your project (10+ characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    smoothScrollTo('#project-brief-section', { offset: -96 });
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setTimeline('');
    setMessage('');
    setSelectedServices([]);
    setErrors({});
  };

  const pickedLabels = SERVICES.filter((s) => selectedServices.includes(s.slug)).map(
    (s) => s.title
  );

  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.contact-hero-meta', {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
      })
        .from(
          '.contact-hero-word',
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.92,
            stagger: 0.1,
          },
          '-=0.45'
        )
        .from(
          '.contact-hero-wireframe',
          {
            scale: 0.92,
            opacity: 0,
            duration: 1.15,
            ease: 'power3.out',
          },
          '-=0.85'
        )
        .from(
          '.contact-hero-bottom',
          {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          '-=0.65'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToBrief = () => {
    smoothScrollTo('#project-brief-section', { offset: -96 });
  };

  return (
    <div ref={rootRef} className="bg-canvas text-primary min-h-screen overflow-x-clip">
      {/* =================================================================
          1. CONTACT HERO — LET'S WORK TOGETHER
      ================================================================== */}
      <section className="relative min-h-[90svh] flex flex-col justify-between pt-28 md:pt-32 pb-14 md:pb-20 px-6 md:px-12 overflow-hidden border-b border-hairline">
        <ContactTelephoneWireframe className="contact-hero-wireframe absolute inset-0 w-full h-full z-0" />

        <span
          aria-hidden="true"
          className="contact-hero-meta hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono-data text-[10px] tracking-[0.16em] text-muted/70 whitespace-nowrap select-none pointer-events-none z-10"
        >
          06.4541° N · 03.3947° E — LAGOS
        </span>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto flex items-center justify-between">
          <span className="contact-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted">
            ( Contact · {BRAND_INFO.shortName} )
          </span>
          <button
            type="button"
            onClick={handleScrollToBrief}
            className="contact-hero-meta font-mono-data text-[11px] uppercase tracking-[0.12em] text-muted hover:text-brand-red-safe transition-colors"
          >
            ( Enquiry Form ↓ )
          </button>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto py-12 md:py-16">
          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.85rem,9.2vw,8.6rem)] text-primary select-none">
            <span className="block overflow-hidden">
              <span className="contact-hero-word block">Let’s work</span>
            </span>
            <span className="block overflow-hidden md:pl-[12vw]">
              <span className="contact-hero-word block">
                together<span className="text-[#FF0000]">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 max-w-[1520px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <p className="contact-hero-bottom text-base sm:text-lg text-primary/85 leading-[1.52] max-w-[46ch]">
            Have a brand, campaign, event or production project in mind? Tell us what you’re working on. Let’s discuss how we can help.
          </p>

          <div className="contact-hero-bottom shrink-0 self-start sm:self-end">
            <MagneticButton>
              <button
                type="button"
                onClick={handleScrollToBrief}
                className="inline-flex items-center gap-3 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Tell us about your project</span>
                <ArrowRight size={15} />
              </button>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. CONTACT DETAILS & ENQUIRY FORM
      ================================================================== */}
      <section
        id="project-brief-section"
        className="max-w-[1520px] mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-16 scroll-mt-24"
      >
        {/* Left Contact Details */}
        <aside className="lg:col-span-4 space-y-10 lg:sticky lg:top-28 lg:self-start">
          <div className="space-y-2">
            <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
              Contact Details
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em]">
              {BRAND_INFO.shortName}
            </h2>
            <p className="text-base text-secondary leading-relaxed">
              {BRAND_INFO.studioLocation}.
            </p>
          </div>

          <div className="space-y-6 pt-6 border-t border-hairline">
            <div>
              <p className="font-mono-data text-[11px] uppercase tracking-[0.1em] text-muted mb-1">
                Email
              </p>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="text-base font-medium text-primary hover:text-brand-red-safe transition-colors"
              >
                {BRAND_INFO.email}
              </a>
            </div>

            <div>
              <p className="font-mono-data text-[11px] uppercase tracking-[0.1em] text-muted mb-1">
                Location
              </p>
              <p className="text-sm text-secondary leading-relaxed">
                {BRAND_INFO.studioLocation}
              </p>
              <p className="font-mono-data text-[11px] text-muted mt-1">
                {BRAND_INFO.hours}
              </p>
            </div>

            <div>
              <p className="font-mono-data text-[11px] uppercase tracking-[0.1em] text-muted mb-2">
                Social
              </p>
              <div className="flex flex-wrap items-center gap-5">
                {BRAND_INFO.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary border-b border-hairline-strong pb-0.5 hover:border-[#FF0000] hover:text-brand-red-safe transition-colors"
                  >
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-md bg-surface border border-hairline space-y-1.5">
            <p className="font-display text-lg font-bold tracking-[-0.02em] text-primary">
              {BRAND_INFO.tagline}
            </p>
            <p className="text-sm text-secondary leading-relaxed">
              Let’s make your next marketing project count.
            </p>
          </div>
        </aside>

        {/* Right Enquiry Form */}
        <div className="lg:col-span-8">
          {submitted ? (
            <div className="py-10 space-y-8 border-t-2 border-[#FF0000]">
              <div className="w-12 h-12 rounded-full bg-[#FF0000] text-white flex items-center justify-center">
                <Check size={22} />
              </div>
              <div className="space-y-3">
                <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
                  Enquiry Received
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
                  Thank you, {name.split(' ')[0]}.
                </h2>
                <p className="text-base text-secondary max-w-xl leading-relaxed">
                  Your project enquiry for <strong className="text-primary font-medium">{BRAND_INFO.shortName}</strong> has been recorded. Our team will reach out via{' '}
                  <strong className="text-primary font-medium">{email}</strong> or{' '}
                  <strong className="text-primary font-medium">{phone}</strong> within one business day.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-hairline text-sm">
                <div>
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.1em] text-muted mb-2">
                    Services of interest
                  </p>
                  <ul className="space-y-1.5">
                    {pickedLabels.map((title) => (
                      <li key={title} className="flex items-center gap-2 text-primary">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000]" />
                        <span>{title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  {company && (
                    <div>
                      <p className="font-mono-data text-[11px] uppercase tracking-[0.1em] text-muted">
                        Company / Brand
                      </p>
                      <p className="text-primary mt-0.5">{company}</p>
                    </div>
                  )}
                  <div>
                    <p className="font-mono-data text-[11px] uppercase tracking-[0.1em] text-muted">
                      Expected Timeline
                    </p>
                    <p className="text-primary mt-0.5">{timeline || 'Flexible / To be discussed'}</p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary border-b border-hairline-strong pb-1"
              >
                <RotateCcw size={14} />
                <span>Send another enquiry</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-14">
              <div className="space-y-2">
                <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe">
                  Enquiry Form
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em]">
                  Tell us about your project.
                </h2>
              </div>

              {/* 01 What service are you interested in? */}
              <fieldset className="space-y-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                  <legend className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em]">
                    01. What service are you interested in? *
                  </legend>
                  <span className="font-mono-data text-xs text-muted">
                    {selectedServices.length} selected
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
                              active ? 'text-brand-red-safe font-medium' : 'text-muted'
                            }`}
                          >
                            {srv.index}
                          </span>
                          <span
                            className={`text-base sm:text-lg font-medium transition-transform ${
                              active
                                ? 'text-brand-red-safe translate-x-1'
                                : 'text-primary group-hover:translate-x-1'
                            }`}
                          >
                            {srv.title}
                          </span>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? 'bg-[#FF0000] border-[#FF0000] text-white'
                              : 'border-hairline-strong group-hover:border-[#FF0000]'
                          }`}
                        >
                          {active && <Check size={13} strokeWidth={2.75} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.services && (
                  <p role="alert" className="text-xs font-medium text-brand-red-safe">
                    {errors.services}
                  </p>
                )}
              </fieldset>

              {/* 02 Contact & Project Details */}
              <div className="space-y-8">
                <p className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em]">
                  02. Your details
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="brief-name" className="block font-mono-data text-[11px] text-muted">
                      Full name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((er) => ({ ...er, name: undefined }));
                      }}
                      placeholder="Your full name"
                      className="editorial-input"
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-brand-red-safe mt-1.5">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="brief-company" className="block font-mono-data text-[11px] text-muted">
                      Company / Brand name
                    </label>
                    <input
                      id="brief-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company or brand"
                      className="editorial-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="brief-email" className="block font-mono-data text-[11px] text-muted">
                      Email address *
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
                      <p role="alert" className="text-xs text-brand-red-safe mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="brief-phone" className="block font-mono-data text-[11px] text-muted">
                      Phone / WhatsApp number *
                    </label>
                    <input
                      id="brief-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((er) => ({ ...er, phone: undefined }));
                      }}
                      placeholder="+234 ..."
                      className="editorial-input"
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs text-brand-red-safe mt-1.5">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Expected project timeline (optional) */}
                <fieldset className="space-y-3 pt-2">
                  <legend className="font-mono-data text-[11px] text-muted">
                    Expected project timeline (optional)
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={timeline === t}
                        onClick={() => setTimeline((prev) => (prev === t ? '' : t))}
                        className={`px-4 h-9 rounded-full text-xs font-medium border transition-colors ${
                          timeline === t
                            ? 'bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] border-transparent'
                            : 'border-hairline-strong text-secondary hover:text-primary'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="brief-message" className="block font-mono-data text-[11px] text-muted">
                    Tell us a little about your project *
                  </label>
                  <textarea
                    id="brief-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setErrors((er) => ({ ...er, message: undefined }));
                    }}
                    placeholder="What are you working on, who are you trying to reach, and what goals matter most?"
                    className="editorial-input resize-y"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-brand-red-safe mt-1.5">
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
                  <span>Send Enquiry</span>
                  <ArrowRight size={17} />
                </MagneticButton>
                <span className="font-mono-data text-xs text-muted">
                  {BRAND_INFO.tagline} · Let’s make your next marketing project count.
                </span>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

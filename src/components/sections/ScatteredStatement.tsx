import { ArrowRight } from 'lucide-react';
import { CircleLink } from '@/context/RouterContext';

/**
 * Clean, high-impact static editorial statement section
 * (Design Note #2: "Remove the animation from the section where the new statement,
 * 'We believe marketing should deliver results, not just promises', appears").
 */
export function ScatteredStatement() {
  return (
    <section
      aria-label="Why Circle HQ Marketing"
      className="relative w-full bg-canvas border-b border-hairline px-5 sm:px-8 md:px-12 lg:px-16 py-24 md:py-32"
    >
      <div className="max-w-[1520px] w-full mx-auto">
        <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-brand-red-safe mb-6">
          Why Circle HQ?
        </p>

        <h2 className="font-display font-bold tracking-[-0.045em] leading-[1.03] text-[clamp(2.15rem,5.2vw,5.1rem)] text-primary max-w-5xl text-balance">
          We believe marketing should deliver{' '}
          <span className="text-[#FF0000]">results</span>, not just promises
          <span className="text-[#FF0000]">.</span>
        </h2>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-start-2 lg:col-span-6 space-y-5 text-[15px] sm:text-lg leading-[1.68] text-secondary">
            <p>
              We combine strategic thinking, creative execution and practical
              experience to deliver marketing that serves a clear purpose.
            </p>
            <p>
              We don’t believe in doing things simply because they look good. Every
              campaign, piece of content and marketing activity should have a reason
              behind it.
            </p>
          </div>

          <div className="lg:col-start-9 lg:col-span-4 flex lg:justify-end">
            <CircleLink
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 h-12 rounded-full bg-[#111110] text-[#F2F0EC] dark:bg-[#F2F0EC] dark:text-[#111110] text-sm font-medium hover:bg-[#FF0000] hover:text-white dark:hover:bg-[#FF0000] dark:hover:text-white transition-colors"
            >
              <span>Let’s Work Together</span>
              <ArrowRight size={15} />
            </CircleLink>
          </div>
        </div>
      </div>
    </section>
  );
}

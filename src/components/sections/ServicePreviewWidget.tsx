import { useState } from 'react';
import { Play, Pause, Check } from 'lucide-react';
import type { ServiceDefinition } from '@/types/site';

interface ServicePreviewWidgetProps {
  service: ServiceDefinition;
}

/**
 * Tactile, domain-authentic interactive preview rendered on each Service detail page.
 */
export function ServicePreviewWidget({ service }: ServicePreviewWidgetProps) {
  const [playing, setPlaying] = useState(true);
  const [budget, setBudget] = useState(25);
  const [checkedDays, setCheckedDays] = useState<number[]>([0, 2, 4]);
  const [rsvpState, setRsvpState] = useState<'idle' | 'confirmed'>('idle');

  if (service.previewType === 'audio-wave' || service.previewType === 'reel-frame') {
    return (
      <div className="bg-elevated p-6 sm:p-8 rounded-sm border border-hairline">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="font-mono-data text-xs text-muted">
              {service.previewType === 'audio-wave'
                ? 'Podcast master preview'
                : 'Sonic logo & cut preview'}
            </p>
            <h4 className="font-display text-lg font-semibold text-primary mt-1">
              {service.previewType === 'audio-wave'
                ? 'Episode 01 · Rhythm & Mix'
                : 'Studio Mix · 48kHz / 24-bit'}
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause waveform preview' : 'Play waveform preview'}
            className="w-11 h-11 rounded-full bg-[#FF0000] text-white flex items-center justify-center hover:bg-[#cc0000] transition-colors shrink-0"
          >
            {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
          </button>
        </div>

        <div className="h-24 flex items-end justify-between gap-1.5" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              style={{
                height: `${28 + ((i * 37) % 72)}%`,
                animationDelay: `${(i % 9) * 0.11}s`,
                animationPlayState: playing ? 'running' : 'paused',
              }}
              className="flex-1 rounded-full bg-[#0D0D0D]/80 dark:bg-white/80 animate-eq"
            />
          ))}
        </div>

        <p className="mt-5 text-xs text-muted font-mono-data">
          {playing ? 'Visual waveform active' : 'Preview paused'} · Full audio stems delivered per campaign
        </p>
      </div>
    );
  }

  if (service.previewType === 'media-split') {
    const searchPct = Math.round(32 + (budget > 50 ? 6 : 0));
    const socialPct = Math.round(48 - (budget > 50 ? 4 : 0));
    const displayPct = 100 - searchPct - socialPct;

    return (
      <div className="bg-elevated p-6 sm:p-8 rounded-sm border border-hairline space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono-data text-xs text-muted">Illustrative channel allocation</p>
          <span className="font-mono-data text-lg font-semibold text-primary">
            ₦{(budget * 20).toLocaleString()}k / campaign
          </span>
        </div>

        <label className="block">
          <span className="sr-only">Adjust monthly media budget example</span>
          <input
            type="range"
            min={5}
            max={100}
            step={5}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-[#FF0000]"
          />
        </label>

        <div className="space-y-3">
          {[
            { label: 'Meta Advertising (Facebook & Instagram)', pct: socialPct },
            { label: 'Google Search & YouTube Advertising', pct: searchPct },
            { label: 'LinkedIn & Funnel Retargeting', pct: displayPct },
          ].map((row) => (
            <div key={row.label} className="space-y-1.5">
              <div className="flex justify-between text-xs text-secondary">
                <span>{row.label}</span>
                <span className="font-mono-data text-primary">{row.pct}%</span>
              </div>
              <div className="h-1.5 w-full bg-canvas rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FF0000] transition-all duration-300"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (service.previewType === 'social-grid') {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const formats = ['Reel hook', 'Carousel', 'Founder note', 'Story poll', 'Proof clip'];
    return (
      <div className="bg-elevated p-6 sm:p-8 rounded-sm border border-hairline space-y-5">
        <div className="flex items-center justify-between text-xs font-mono-data text-muted">
          <span>Weekly publishing cadence</span>
          <span>{checkedDays.length} / 5 scheduled</span>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {days.map((day, idx) => {
            const active = checkedDays.includes(idx);
            return (
              <button
                key={day}
                type="button"
                onClick={() =>
                  setCheckedDays((prev) =>
                    prev.includes(idx) ? prev.filter((d) => d !== idx) : [...prev, idx]
                  )
                }
                className={`p-3 rounded-sm border text-left transition-colors ${
                  active
                    ? 'bg-[#FF0000] border-[#FF0000] text-white'
                    : 'bg-surface border-hairline text-primary hover:border-hairline-strong'
                }`}
              >
                <span className="block font-mono-data text-[11px] opacity-80">{day}</span>
                <span className="block text-[11px] font-medium mt-2 leading-tight">
                  {formats[idx]}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted">
          Tap any day to preview a balanced editorial publishing rhythm.
        </p>
      </div>
    );
  }

  if (service.previewType === 'rsvp-funnel') {
    return (
      <div className="bg-elevated p-6 sm:p-8 rounded-sm border border-hairline space-y-5">
        <p className="font-mono-data text-xs text-muted">Interactive guest flow sample</p>
        <div className="bg-surface p-5 border border-hairline rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-semibold text-primary">
              Autumn Product Preview
            </p>
            <p className="text-xs text-muted mt-1">
              Doors 18:30 · Gallery Hall · QR check-in enabled
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRsvpState((s) => (s === 'idle' ? 'confirmed' : 'idle'))}
            className={`px-5 h-10 rounded-full text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
              rsvpState === 'confirmed'
                ? 'bg-[#0D0D0D] dark:bg-white text-white dark:text-[#0D0D0D]'
                : 'bg-[#FF0000] text-white hover:bg-[#cc0000]'
            }`}
          >
            {rsvpState === 'confirmed' ? (
              <>
                <Check size={14} />
                <span>Pass Reserved</span>
              </>
            ) : (
              <span>Test RSVP</span>
            )}
          </button>
        </div>
        <p className="text-xs text-muted">
          {rsvpState === 'confirmed'
            ? 'Confirmation email, calendar hold and SMS reminder queued automatically.'
            : 'See how frictionless one-tap RSVP conversion feels for invited guests.'}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-elevated p-6 sm:p-8 rounded-sm border border-hairline space-y-4">
      <p className="font-mono-data text-xs text-muted">Core system swatches &amp; delivery rhythm</p>
      <div className="grid grid-cols-4 gap-2 h-16">
        <div className="bg-[#FF0000] rounded-sm" title="Circle Primary Red #FF0000" />
        <div className="bg-[#0D0D0D] rounded-sm" title="Obsidian Ink #0D0D0D" />
        <div className="bg-[#8F1111] rounded-sm" title="Lacquer Crimson #8F1111" />
        <div className="bg-[#F5F4F2] border border-hairline rounded-sm" title="Gallery Off-White #F5F4F2" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-secondary pt-2">
        <span>{service.typicalCadence}</span>
        <span className="font-mono-data text-brand-red-safe">Full handover included</span>
      </div>
    </div>
  );
}

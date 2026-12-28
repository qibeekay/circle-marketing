import { useEffect, useState } from 'react';

interface LiveLagosClockProps {
  className?: string;
}

function formatLagosTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Lagos',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return '12:00 PM';
  }
}

export function LiveLagosClock({ className = '' }: LiveLagosClockProps) {
  const [time, setTime] = useState(() => formatLagosTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatLagosTime(new Date()));
    }, 1000 * 15);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`flex items-center gap-3 font-mono-data text-[11px] sm:text-xs tracking-[0.04em] uppercase ${className}`}
    >
      <span className="text-muted">Lagos, NG</span>
      <span className="font-medium text-primary">{time}</span>
    </div>
  );
}

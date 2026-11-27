import { useEffect, useState } from 'react';

function getCairoTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '12:00:00';
  }
}

export function CairoClock({ showLabel = true }: { showLabel?: boolean }) {
  const [timeString, setTimeString] = useState<string>(() => getCairoTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeString(getCairoTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-ink-secondary tabular-nums">
      {showLabel && <span className="text-ink-muted">CAI</span>}
      <span className="text-ink">{timeString}</span>
      <span className="text-ink-muted">EET</span>
    </span>
  );
}

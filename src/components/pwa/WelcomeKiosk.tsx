import { useEffect, useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

interface WelcomeKioskProps {
  durationMs?: number;
  quote?: string;
  subline?: string;
}

export function WelcomeKiosk({
  durationMs,
  quote = "Walking beside others with grace, stillness, and hope in Jesus.",
  subline = "Peer-SST · 12-Week Peer Support Specialist Training,",
}: WelcomeKioskProps) {
  const durationS = 10;
  const resolvedDurationMs = durationMs ?? durationS * 1000;

  const [visible, setVisible] = useState(true);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    const enterFrame = requestAnimationFrame(() => {
      setAnimateIn(true);
    });

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, resolvedDurationMs);

    return () => {
      cancelAnimationFrame(enterFrame);
      window.clearTimeout(timer);
    };
  }, [resolvedDurationMs]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome to Peer-SST"
      className={`fixed inset-0 z-50 flex items-center justify-center p-6 bg-accent/95 backdrop-blur-xs text-white transition-opacity duration-500 ${
        animateIn ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="w-full max-w-lg rounded-3xl bg-surface-elevated text-ink border border-border p-8 sm:p-10 shadow-xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft text-accent text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{subline}</span>
        </div>

        {/* Logo Modal Showcase */}
        <div
          className={`mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-2 border-accent/25 bg-surface shadow-sm transition-all duration-700 ${
            animateIn ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          <img
            src="/Peer-SST.jpg"
            alt="Peer-SST logo"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Fly-In Inspirational Text */}
        <div
          className={`space-y-2 transition-all duration-700 delay-150 ${
            animateIn
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <p className="font-serif text-2xl sm:text-3xl leading-snug text-ink">
            “{quote}”
          </p>
        </div>

        <div className="pt-1 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-xs sm:text-sm font-medium hover:opacity-95 transition cursor-pointer"
          >
            <span>Enter Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
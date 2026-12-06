import { useState, type FormEvent } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, AlertCircle, Sparkles } from "lucide-react";
import { useAuth } from "./AuthContext";
import { BrandLogo } from "../../components/ui/BrandLogo";

export function LoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: { pathname?: string } })?.from?.pathname || "/";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (mode === "signin") {
        await signIn(email, password);
      } else {
        await signUp(email, password, displayName);
      }
      navigate(redirectTo, {
        replace: true,
        state: { justLoggedIn: true },
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message.replace("Firebase: ", "")
          : "Authentication failed. Please check your credentials.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-surface">
      {/* Left Editorial Panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-accent text-white">
        <div className="flex items-center gap-3">
          <img
            src="/Peer-SST.jpg"
            alt="Peer-SST logo"
            className="w-24 h-24 rounded-2xl object-cover border border-white/25 bg-white shrink-0"
          />
          <span className="text-sm font-medium tracking-wide uppercase text-white/90">
            Peer-SST Training Studio
          </span>
        </div>

        <div className="max-w-md space-y-5">
          <p className="font-serif text-4xl leading-tight">
            Grounded peer support built for presence, mutuality, and wisdom.
          </p>
          <p className="text-white/80 text-base leading-relaxed">
            Work through a structured 12-week curriculum, reflect on real-world
            scenarios, test your readiness with interactive quizzes, and track
            your growth in one calm space.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-white/75">
          <Sparkles className="w-3.5 h-3.5" />
          <span>12-Week Curriculum · Practice Quizzes · Cohort Progress</span>
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-surface-elevated border border-border rounded-2xl p-8 shadow-xs">
          <div className="mb-5 lg:hidden">
            <BrandLogo size="md" showSubtitle />
          </div>

          <h1 className="font-serif text-3xl text-ink">
            {mode === "signin" ? "Welcome back" : "Begin your training"}
          </h1>
          <p className="text-sm text-ink-muted mt-1.5">
            {mode === "signin"
              ? "Sign in to continue your 12-week peer support guide."
              : "Create your learner account to track lessons, notes, and quizzes."}
          </p>

          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-surface rounded-xl border border-border mt-6">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
              }}
              className={`py-2 text-xs font-medium rounded-lg transition cursor-pointer ${
                mode === "signin"
                  ? "bg-surface-elevated text-ink shadow-2xs"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError(null);
              }}
              className={`py-2 text-xs font-medium rounded-lg transition cursor-pointer ${
                mode === "signup"
                  ? "bg-surface-elevated text-ink shadow-2xs"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div className="mt-4 flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-medium text-ink mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Jordan Rivera"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent transition"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-ink mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-ink mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent transition"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-60 transition cursor-pointer"
            >
              <span>
                {submitting
                  ? "Please wait…"
                  : mode === "signin"
                  ? "Sign In"
                  : "Create Learner Account"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
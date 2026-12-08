import { BadgeCheck, HeartHandshake, Sparkles } from "lucide-react";

export function MeetDeveloperPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-accent text-white p-7 sm:p-8 shadow-xs space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/85">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Behind the Studio</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl leading-tight">
          Meet the Builder
        </h1>
        <p className="text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed">
          Built as a personal study companion for the 12-week Peer Support
          Specialist training journey—rooted in grace, mutuality, and service.
        </p>
      </section>

      <section className="bg-surface-elevated border border-border rounded-2xl p-6 sm:p-8 shadow-2xs grid md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 flex justify-center">
          <img
            src="/jpw-3.jpg"
            alt="John P. Walkenbach III"
            className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl object-cover border border-border shadow-2xs"
          />
        </div>

        <div className="md:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft text-accent text-xs font-medium">
            <BadgeCheck className="w-3.5 h-3.5" />
            <span>Peer Support Trainee · Creator of Peer-SST</span>
          </div>

          <h2 className="font-serif text-2xl text-ink">
            John P. Walkenbach III
          </h2>

          <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
            I created Peer-SST while going through Peer Support training to keep
            weekly lessons, curated talks, scenario checks, and Christ-centered
            reflections in one calm place. My hope is that what helps me study
            and grow can also encourage others walking the road of recovery and
            peer support.
          </p>

          <div className="p-4 rounded-xl bg-surface border border-border flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted">
            <HeartHandshake className="w-4 h-4 text-accent shrink-0 mt-0.5" />
            <span>
              <strong className="text-ink">Peer Support Note:</strong>{" "}
              Lived experience is a gift when paired with humility, healthy
              boundaries, active listening, and pointing peers toward hope.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
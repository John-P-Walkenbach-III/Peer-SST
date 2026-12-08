import { useEffect, useMemo, useState } from "react";
import {
  Video,
  ExternalLink,
  Sparkles,
  HeartHandshake,
  Clock,
  Save,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import { SEED_VIDEOS } from "../../data/videosSeed";
import { WEEKS_META } from "../../data/curriculumSeed";
import type { CurriculumVideo } from "../../types/training";
import { useStudentProgress } from "../curriculum/useStudentProgress";

export function VideosPage() {
  const [selectedWeek, setSelectedWeek] = useState<number | "all">("all");
  const [expandedVideoId, setExpandedVideoId] = useState<string | null>(
    SEED_VIDEOS[0]?.id ?? null
  );
  const [reflectionDrafts, setReflectionDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const { progress, saveVideoReflection } = useStudentProgress();

  useEffect(() => {
    if (progress?.videoReflections) {
      setReflectionDrafts((prev) => ({
        ...progress.videoReflections,
        ...prev,
      }));
    }
  }, [progress?.videoReflections]);

  const filteredVideos = useMemo(() => {
    if (selectedWeek === "all") return SEED_VIDEOS;
    return SEED_VIDEOS.filter(
      (v) =>
        v.weekNumber === selectedWeek || v.secondaryWeekNumber === selectedWeek
    );
  }, [selectedWeek]);

  const handleSaveReflection = async (video: CurriculumVideo) => {
    const text =
      reflectionDrafts[video.id] ?? progress?.videoReflections?.[video.id] ?? "";
    setSavingId(video.id);
    await saveVideoReflection(video.id, text);
    setSavingId(null);
    setSavedId(video.id);
    setTimeout(() => setSavedId(null), 2200);
  };

  return (
    <div className="space-y-6">
      {/* Editorial Hero Banner */}
      <section className="rounded-2xl bg-accent text-white p-7 sm:p-8 shadow-xs space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/85">
          <Video className="w-3.5 h-3.5" />
          <span>12-Week Curated Video Curriculum</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl leading-tight">
          TED &amp; TEDx Talks for Peer Support
        </h1>
        <p className="text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed">
          Carefully vetted talks paired with weekly peer-support framing notes,
          Christ-centered reflection, and a personal reflection box synced to
          your progress.
        </p>
      </section>

      {/* Week Filter Pills */}
      <div className="bg-surface-elevated border border-border rounded-2xl p-4 shadow-2xs">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedWeek("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium shrink-0 transition cursor-pointer ${
              selectedWeek === "all"
                ? "bg-accent text-white shadow-2xs"
                : "bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            All Weeks ({SEED_VIDEOS.length})
          </button>

          {WEEKS_META.map((week) => {
            const active = selectedWeek === week.weekNumber;
            return (
              <button
                key={week.weekNumber}
                type="button"
                onClick={() => setSelectedWeek(week.weekNumber)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 transition cursor-pointer ${
                  active
                    ? "bg-accent text-white shadow-2xs"
                    : "bg-surface text-ink-muted hover:text-ink"
                }`}
              >
                Wk {week.weekNumber}
              </button>
            );
          })}
        </div>
      </div>

      {/* Video Cards List */}
      <div className="space-y-5">
        {filteredVideos.map((video) => {
          const isExpanded = expandedVideoId === video.id;
          const draft =
            reflectionDrafts[video.id] ??
            progress?.videoReflections?.[video.id] ??
            "";
          const hasSavedReflection =
            (progress?.videoReflections?.[video.id] ?? "").trim().length > 0;

          return (
            <article
              key={video.id}
              className="bg-surface-elevated border border-border rounded-2xl p-6 sm:p-7 space-y-5 shadow-2xs"
            >
              {/* Top Meta & Title */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono px-2.5 py-0.5 rounded-lg bg-accent-soft text-accent font-medium">
                      Week {video.weekNumber}
                      {video.secondaryWeekNumber
                        ? ` & Week ${video.secondaryWeekNumber}`
                        : ""}
                    </span>
                    <span className="font-mono text-ink-muted">
                      {video.eventLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="w-3.5 h-3.5" />
                      {video.durationLabel}
                    </span>
                    {hasSavedReflection && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-soft/70 text-accent text-[11px] font-medium">
                        <CheckCircle2 className="w-3 h-3" />
                        Reflected
                      </span>
                    )}
                  </div>

                  <h2 className="font-serif text-2xl text-ink leading-snug">
                    {video.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-ink-muted">
                    Speaker: {video.speaker} · {video.topicLabel}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedVideoId(isExpanded ? null : video.id)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-surface hover:bg-white text-xs font-medium text-ink transition cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4 text-accent" />
                    <span>{isExpanded ? "Hide Player" : "Watch Here"}</span>
                  </button>

                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-medium hover:opacity-95 transition"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Optional Embedded Player */}
              {isExpanded && (
                <div className="rounded-xl overflow-hidden border border-border bg-black aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}`}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {/* Summary */}
              <p className="text-sm text-ink/90 leading-relaxed">
                {video.summary}
              </p>

              {/* Framing Notes Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface border border-border space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
                    <HeartHandshake className="w-4 h-4 text-accent" />
                    <span>In Peer Support</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {video.peerFramingNote}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-accent-soft/60 border border-accent/20 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                    <Sparkles className="w-4 h-4" />
                    <span>Christ-Centered Thread</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                    {video.christCenteredNote}
                  </p>
                </div>
              </div>

              {/* Reflection Prompt & Saved Note */}
              <div className="pt-3 border-t border-border space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-ink">
                  Reflection Prompt
                </div>
                <p className="font-serif italic text-sm sm:text-base text-ink">
                  “{video.reflectionPrompt}”
                </p>

                <textarea
                  rows={3}
                  value={draft}
                  onChange={(e) =>
                    setReflectionDrafts((prev) => ({
                      ...prev,
                      [video.id]: e.target.value,
                    }))
                  }
                  placeholder="Write your reflection or prayer response for this talk…"
                  className="w-full p-3 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent transition"
                />

                <div className="flex items-center justify-between">
                  <span className="text-xs text-accent font-medium">
                    {savedId === video.id ? "Reflection saved to Firestore" : ""}
                  </span>
                  <button
                    type="button"
                    disabled={savingId === video.id}
                    onClick={() => handleSaveReflection(video)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-medium hover:opacity-95 disabled:opacity-50 transition cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>
                      {savingId === video.id ? "Saving…" : "Save Reflection"}
                    </span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
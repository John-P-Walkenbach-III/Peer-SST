import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import {
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Save,
  Search,
  HeartHandshake,
} from "lucide-react";
import { db } from "../../lib/firebase";
import { SEED_LESSONS, WEEKS_META } from "../../data/curriculumSeed";
import { WEEKLY_CHRIST_THREADS } from "../../data/spiritualTheme";
import type { Lesson } from "../../types/training";
import { useStudentProgress } from "./useStudentProgress";

export function CurriculumPage() {
  const [lessons, setLessons] = useState<Lesson[]>(SEED_LESSONS);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(SEED_LESSONS[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [noteDraft, setNoteDraft] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  const { progress, toggleLessonComplete, saveLessonNote } = useStudentProgress();

  useEffect(() => {
    const q = query(collection(db, "lessons"), orderBy("weekNumber"), orderBy("order"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const remote = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Lesson));
          setLessons(remote);
        }
      },
      () => {
        // Fallback silently to SEED_LESSONS if collection is not yet populated
      }
    );
    return unsub;
  }, []);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return lessons;
    return lessons.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q) ||
        l.themeTags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [lessons, searchQuery]);

  const currentLesson = useMemo(
    () =>
      lessons.find((l) => l.id === selectedLessonId) ??
      filteredLessons[0] ??
      lessons[0],
    [lessons, filteredLessons, selectedLessonId]
  );

  const currentIndex = lessons.findIndex((l) => l.id === currentLesson?.id);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < lessons.length - 1
      ? lessons[currentIndex + 1]
      : null;

  const weekMeta = WEEKS_META.find(
    (w) => w.weekNumber === currentLesson?.weekNumber
  );
  const christThread = WEEKLY_CHRIST_THREADS.find(
    (c) => c.weekNumber === currentLesson?.weekNumber
  );

  useEffect(() => {
    if (currentLesson) {
      setNoteDraft(progress?.lessonNotes?.[currentLesson.id] ?? "");
      setNoteSavedToast(false);
    }
  }, [currentLesson, progress?.lessonNotes]);

  const isCompleted = currentLesson
    ? progress?.completedLessonIds?.includes(currentLesson.id) ?? false
    : false;

  const handleSaveNote = async () => {
    if (!currentLesson) return;
    setSavingNote(true);
    await saveLessonNote(currentLesson.id, noteDraft);
    setSavingNote(false);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Editorial Header Banner */}
      <section className="rounded-2xl bg-accent text-white p-7 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/85">
            <BookOpen className="w-3.5 h-3.5" />
            <span>12-Week Knowledge Base</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl leading-tight">
            Peer Support Curriculum
          </h1>
          <p className="text-white/80 text-sm max-w-xl leading-relaxed">
            Christ-centered peer support rooted in grace, Scripture wisdom,
            prayer, and servant humility—with space for personal reflection and
            notes.
          </p>
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons or themes…"
            className="w-full pl-9 pr-3.5 py-2.5 text-sm rounded-xl border border-white/20 bg-white text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-white/40"
          />
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* 12-Week Syllabus Rail */}
        <aside className="lg:col-span-4 bg-surface-elevated border border-border rounded-2xl p-4 max-h-[75vh] overflow-y-auto space-y-4 shadow-2xs">
          {WEEKS_META.map((week) => {
            const weekLessons = filteredLessons.filter(
              (l) => l.weekNumber === week.weekNumber
            );
            if (weekLessons.length === 0) return null;

            return (
              <div key={week.weekNumber} className="space-y-1.5">
                <div className="px-2 pt-1">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Week {week.weekNumber}
                  </div>
                  <div className="text-xs font-semibold text-ink">
                    {week.title}
                  </div>
                </div>

                <div className="space-y-1">
                  {weekLessons.map((lesson) => {
                    const active = lesson.id === currentLesson?.id;
                    const done =
                      progress?.completedLessonIds?.includes(lesson.id) ?? false;

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setSelectedLessonId(lesson.id)}
                        className={`w-full text-left flex items-start gap-2.5 px-3 py-2.5 rounded-xl text-xs transition cursor-pointer ${
                          active
                            ? "bg-accent text-white font-medium shadow-2xs"
                            : "text-ink-muted hover:text-ink hover:bg-surface"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              active ? "text-white" : "text-accent"
                            }`}
                          />
                        ) : (
                          <Circle className="w-4 h-4 opacity-50 shrink-0 mt-0.5" />
                        )}
                        <span className="leading-snug">{lesson.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </aside>

        {/* Editorial Lesson Reader */}
        {currentLesson && (
          <article className="lg:col-span-8 bg-surface-elevated border border-border rounded-2xl p-6 sm:p-8 space-y-7 shadow-2xs">
            {/* Week & Christ-Centered Spiritual Anchor */}
            {(weekMeta || christThread) && (
              <div className="p-5 rounded-xl bg-accent-soft/70 border border-accent/20 space-y-3">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-accent uppercase tracking-wider">
                      {christThread
                        ? `Week ${christThread.weekNumber} · ${christThread.christTheme}`
                        : `Week ${weekMeta?.weekNumber}: ${weekMeta?.theme}`}
                    </div>
                    {christThread && (
                      <div className="font-mono text-xs font-medium text-ink">
                        Scripture Focus: {christThread.scriptureRef}
                      </div>
                    )}
                    <p className="text-sm text-ink/90 leading-relaxed">
                      {christThread
                        ? christThread.scriptureThemeNote
                        : weekMeta?.scriptureOrWisdomAnchor}
                    </p>
                  </div>
                </div>

                {christThread && (
                  <div className="pt-3 border-t border-accent/15 space-y-2 text-sm">
                    <div className="font-serif italic text-ink">
                      “{christThread.prayerToJesus}”
                    </div>
                    <div className="flex items-start gap-2 text-xs text-ink-muted">
                      <HeartHandshake className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-ink">In Peer Support:</strong>{" "}
                        {christThread.peerApplication}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Lesson Title & Metadata */}
            <header className="space-y-3 border-b border-border pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                <span className="font-mono px-2.5 py-0.5 rounded-lg bg-accent-soft text-accent font-medium">
                  Week {currentLesson.weekNumber} · Lesson {currentLesson.order}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {currentLesson.estimatedMinutes} min read
                </span>
                {currentLesson.themeTags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-surface border border-border text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="font-serif text-3xl text-ink leading-tight">
                {currentLesson.title}
              </h2>
              <p className="text-base text-ink-muted">{currentLesson.subtitle}</p>
            </header>

            {/* Sections */}
            <div className="space-y-6">
              {currentLesson.sections.map((sec, idx) => (
                <section key={idx} className="space-y-3">
                  <h3 className="font-serif text-xl text-ink">{sec.heading}</h3>
                  <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                    {sec.body}
                  </p>
                  {sec.reflectionPrompt && (
                    <blockquote className="p-4 rounded-xl bg-accent-soft/60 border-l-4 border-accent text-sm text-ink">
                      <div className="font-semibold text-xs uppercase tracking-wider text-accent mb-1">
                        Reflection Prompt
                      </div>
                      {sec.reflectionPrompt}
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {/* Key Takeaways */}
            {currentLesson.keyTakeaways.length > 0 && (
              <div className="p-5 rounded-xl bg-surface border border-border space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
                  <BookOpen className="w-4 h-4 text-accent" />
                  <span>Key Practice Takeaways</span>
                </div>
                <ul className="space-y-1.5 text-sm text-ink-muted list-disc pl-5">
                  {currentLesson.keyTakeaways.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Personal Reflection Journal */}
            <div className="pt-4 border-t border-border space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-ink">
                  Your Personal Reflection &amp; Prayer Notes
                </label>
                {noteSavedToast && (
                  <span className="text-xs text-accent font-medium">
                    Saved to your journal
                  </span>
                )}
              </div>
              <textarea
                rows={4}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Write your reflections, prayers to Jesus, or takeaways from this lesson…"
                className="w-full p-3.5 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent transition"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSaveNote}
                  disabled={savingNote}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-white text-xs font-medium text-ink transition cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 text-accent" />
                  <span>{savingNote ? "Saving…" : "Save Reflection"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleLessonComplete(currentLesson.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                    isCompleted
                      ? "bg-accent-soft text-accent border border-accent/25"
                      : "bg-accent text-white hover:opacity-95"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isCompleted ? "Completed" : "Mark Lesson Complete"}
                  </span>
                </button>
              </div>
            </div>

            {/* Next / Previous Lesson Footer */}
            <footer className="pt-4 border-t border-border flex items-center justify-between gap-3">
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => setSelectedLessonId(prevLesson.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous: {prevLesson.title}</span>
                </button>
              ) : (
                <span />
              )}

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => setSelectedLessonId(nextLesson.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline cursor-pointer"
                >
                  <span>Next: {nextLesson.title}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </footer>
          </article>
        )}
      </div>
    </div>
  );
}
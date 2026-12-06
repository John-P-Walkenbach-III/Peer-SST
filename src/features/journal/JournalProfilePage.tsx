import { useEffect, useMemo, useState, type FormEvent } from "react";
import { doc, updateDoc } from "firebase/firestore";
import {
  BadgeCheck,
  BookOpen,
  UserCheck,
  Save,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { db } from "../../lib/firebase";
import { useAuth } from "../auth/AuthContext";
import { useStudentProgress } from "../curriculum/useStudentProgress";
import { SEED_LESSONS, WEEKS_META } from "../../data/curriculumSeed";

export function JournalProfilePage() {
  const { user, profile } = useAuth();
  const { progress, saveLessonNote } = useStudentProgress();

  const [displayNameDraft, setDisplayNameDraft] = useState("");
  const [cohortDraft, setCohortDraft] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  const [noteEdits, setNoteEdits] = useState<Record<string, string>>({});
  const [savingLessonId, setSavingLessonId] = useState<string | null>(null);
  const [savedLessonId, setSavedLessonId] = useState<string | null>(null);

  const savedPrayersText = progress?.lessonNotes?.["inspirations-log"] ?? "";
  const [prayerDraft, setPrayerDraft] = useState("");
  const [savingPrayer, setSavingPrayer] = useState(false);
  const [prayerSaved, setPrayerSaved] = useState(false);

  useEffect(() => {
    setPrayerDraft(savedPrayersText);
  }, [savedPrayersText]);

  const handleSavePrayers = async () => {
    if (!user) return;
    setSavingPrayer(true);
    await saveLessonNote("inspirations-log", prayerDraft);
    setSavingPrayer(false);
    setPrayerSaved(true);
    window.setTimeout(() => setPrayerSaved(false), 2200);
  };

  useEffect(() => {
    if (profile) {
      setDisplayNameDraft(profile.displayName || "");
      setCohortDraft(profile.cohortId || "");
    }
  }, [profile]);

  const savedEntries = useMemo(() => {
    const notes = progress?.lessonNotes ?? {};
    return SEED_LESSONS.filter((lesson) => {
      const val = notes[lesson.id];
      return typeof val === "string" && val.trim().length > 0;
    }).map((lesson) => {
      const week = WEEKS_META.find((w) => w.weekNumber === lesson.weekNumber);
      return {
        lesson,
        weekTitle: week?.title ?? `Week ${lesson.weekNumber}`,
        note: notes[lesson.id],
      };
    });
  }, [progress?.lessonNotes]);

  useEffect(() => {
    setNoteEdits((prev) => {
      const next = { ...prev };
      savedEntries.forEach(({ lesson, note }) => {
        if (next[lesson.id] === undefined) {
          next[lesson.id] = note;
        }
      });
      return next;
    });
  }, [savedEntries]);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !displayNameDraft.trim()) return;

    setSavingProfile(true);
    setProfileSaved(false);
    try {
      await updateDoc(doc(db, "users", user.uid), {
        displayName: displayNameDraft.trim(),
        cohortId: cohortDraft.trim(),
      });
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 2500);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveEntry = async (lessonId: string) => {
    const text = noteEdits[lessonId] ?? "";
    setSavingLessonId(lessonId);
    await saveLessonNote(lessonId, text);
    setSavingLessonId(null);
    setSavedLessonId(lessonId);
    setTimeout(() => setSavedLessonId(null), 2000);
  };

  const completedCount = progress?.completedLessonIds?.length ?? 0;
  const passedQuizzesCount = new Set(
    (progress?.quizAttempts ?? []).filter((a) => a.passed).map((a) => a.quizId)
  ).size;

  return (
    <div className="space-y-6">
      {/* Editorial Header Banner with Verified Member Badge */}
      <section className="rounded-2xl bg-accent text-white p-7 sm:p-8 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-medium text-white">
            <BadgeCheck className="w-3.5 h-3.5 text-white" />
            <span>Verified Member</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/80">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Member Journal &amp; Profile</span>
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl leading-tight">
          {profile?.displayName || "Peer Support Trainee"}
        </h1>
        <p className="text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed">
          Your personal reflection archive across the 12-week curriculum,
          alongside your training standing and learner profile.
        </p>
      </section>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Member Profile Card */}
        <section className="lg:col-span-5 bg-surface-elevated border border-border rounded-2xl p-6 space-y-5 shadow-2xs">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <UserCheck className="w-4 h-4 text-accent" />
              <span>Member Standing</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-soft text-accent text-xs font-medium">
              <BadgeCheck className="w-3.5 h-3.5" />
              Verified Member
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-surface border border-border">
              <div className="text-[11px] text-ink-muted">Lessons Completed</div>
              <div className="font-serif text-2xl mt-0.5">
                {completedCount} / {SEED_LESSONS.length}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-surface border border-border">
              <div className="text-[11px] text-ink-muted">Quizzes Passed</div>
              <div className="font-serif text-2xl mt-0.5">
                {passedQuizzesCount}
              </div>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Display Name
              </label>
              <input
                type="text"
                required
                value={displayNameDraft}
                onChange={(e) => setDisplayNameDraft(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Cohort / Group (Optional)
              </label>
              <input
                type="text"
                value={cohortDraft}
                onChange={(e) => setCohortDraft(e.target.value)}
                placeholder="e.g., Spring 2027 Cohort"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div className="text-xs text-ink-muted space-y-1 pt-1">
              <div>
                <span className="font-medium text-ink">Email:</span>{" "}
                {profile?.email || user?.email}
              </div>
              <div>
                <span className="font-medium text-ink">Role:</span>{" "}
                <span className="font-mono uppercase text-[11px] px-1.5 py-0.5 rounded bg-surface border border-border">
                  {profile?.role || "student"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-xs font-medium hover:opacity-95 disabled:opacity-50 transition cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savingProfile ? "Saving…" : "Save Profile"}</span>
              </button>

              {profileSaved && (
                <span className="inline-flex items-center gap-1 text-xs text-accent font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Profile updated</span>
                </span>
              )}
            </div>
          </form>
        </section>

        {/* Reflection Journal Archive */}
        <section className="lg:col-span-7 bg-surface-elevated border border-border rounded-2xl p-6 space-y-5 shadow-2xs">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <BookOpen className="w-4 h-4 text-accent" />
              <span>Saved Reflection Notes ({savedEntries.length})</span>
            </div>
          </div>

          {/* Saved Prayers & Inspirations Card */}
          <div className="p-4 rounded-xl bg-surface border border-border space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Spiritual Inspirations
                </div>
                <h2 className="font-serif text-lg text-ink">
                  Saved Prayers &amp; Reflections
                </h2>
              </div>
              {prayerSaved && (
                <span className="text-xs text-accent font-medium">Saved</span>
              )}
            </div>

            <textarea
              rows={5}
              value={prayerDraft}
              onChange={(e) => setPrayerDraft(e.target.value)}
              placeholder="Saved prayers from Spiritual Inspirations or personal prayers to Jesus appear here…"
              className="w-full p-3 text-sm rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
            />

            <div className="flex justify-end">
              <button
                type="button"
                disabled={savingPrayer}
                onClick={handleSavePrayers}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-accent text-white text-xs font-medium hover:opacity-95 disabled:opacity-50 transition cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savingPrayer ? "Saving…" : "Save Prayers"}</span>
              </button>
            </div>
          </div>

          {savedEntries.length === 0 ? (
            <div className="p-6 rounded-xl bg-surface border border-border text-center space-y-1.5">
              <p className="font-serif text-xl text-ink">
                Your reflection journal is ready
              </p>
              <p className="text-xs text-ink-muted max-w-md mx-auto">
                Open any lesson in the 12-Week Guide, write your thoughts or
                prayers in the reflection box, and click Save Reflection—they
                will collect right here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedEntries.map(({ lesson, weekTitle }) => (
                <div
                  key={lesson.id}
                  className="p-4 rounded-xl bg-surface border border-border space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        Week {lesson.weekNumber} · {weekTitle}
                      </div>
                      <h2 className="font-serif text-lg text-ink">
                        {lesson.title}
                      </h2>
                    </div>
                    {savedLessonId === lesson.id && (
                      <span className="text-xs text-accent font-medium">
                        Saved
                      </span>
                    )}
                  </div>

                  <textarea
                    rows={3}
                    value={noteEdits[lesson.id] ?? ""}
                    onChange={(e) =>
                      setNoteEdits((prev) => ({
                        ...prev,
                        [lesson.id]: e.target.value,
                      }))
                    }
                    className="w-full p-3 text-sm rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                  />

                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={savingLessonId === lesson.id}
                      onClick={() => handleSaveEntry(lesson.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-accent text-white text-xs font-medium hover:opacity-95 disabled:opacity-50 transition cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>
                        {savingLessonId === lesson.id ? "Saving…" : "Update Note"}
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
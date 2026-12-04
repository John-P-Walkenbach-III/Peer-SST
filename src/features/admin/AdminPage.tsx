import { useEffect, useState, type FormEvent } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import {
  Database,
  PlusCircle,
  Users,
  BookOpen,
  ClipboardCheck,
  CheckCircle2,
  ShieldCheck,
  Mail,
  Trash2,
  Pencil,
  X,
} from "lucide-react";
import { db } from "../../lib/firebase";
import { SEED_LESSONS, WEEKS_META } from "../../data/curriculumSeed";
import { SEED_QUIZZES } from "../../data/quizzesSeed";
import type {
  Lesson,
  Quiz,
  StudentProgress,
  UserProfile,
  UserRole,
} from "../../types/training";

type MemberStatus = "active" | "graduated" | "quit";

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<"curriculum" | "quizzes" | "learners">(
    "curriculum"
  );

  const [lessons, setLessons] = useState<Lesson[]>(SEED_LESSONS);
  const [quizzes, setQuizzes] = useState<Quiz[]>(SEED_QUIZZES);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, StudentProgress>>({});

  const [seeding, setSeeding] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Edit Member State
  const [editingMember, setEditingMember] = useState<UserProfile | null>(null);
  const [editName, setEditName] = useState("");
  const [editCohort, setEditCohort] = useState("");
  const [editRole, setEditRole] = useState<UserRole>("student");
  const [editMemberStatus, setEditMemberStatus] = useState<MemberStatus>("active");
  const [savingMember, setSavingMember] = useState(false);
  const [confirmDeleteUid, setConfirmDeleteUid] = useState<string | null>(null);
  const [deletingUid, setDeletingUid] = useState<string | null>(null);

  // New Lesson Form State
  const [weekNumber, setWeekNumber] = useState<number>(1);
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonSubtitle, setLessonSubtitle] = useState("");
  const [estimatedMinutes, setEstimatedMinutes] = useState<number>(12);
  const [sectionHeading, setSectionHeading] = useState("Core Practice");
  const [sectionBody, setSectionBody] = useState("");
  const [reflectionPrompt, setReflectionPrompt] = useState("");
  const [keyTakeaway, setKeyTakeaway] = useState("");
  const [themeTag, setThemeTag] = useState("Faith & Hope");
  const [creatingLesson, setCreatingLesson] = useState(false);

  // New Quiz Form State
  const [quizWeek, setQuizWeek] = useState<number>(1);
  const [quizTitle, setQuizTitle] = useState("");
  const [passingScore, setPassingScore] = useState<number>(75);
  const [questionPrompt, setQuestionPrompt] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [correctOption, setCorrectOption] = useState<"a" | "b" | "c">("a");
  const [explanation, setExplanation] = useState("");
  const [creatingQuiz, setCreatingQuiz] = useState(false);

  useEffect(() => {
    const unsubLessons = onSnapshot(
      query(collection(db, "lessons"), orderBy("weekNumber"), orderBy("order")),
      (snap) => {
        if (!snap.empty) {
          setLessons(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Lesson)));
        }
      },
      () => {}
    );

    const unsubQuizzes = onSnapshot(
      query(collection(db, "quizzes"), orderBy("weekNumber")),
      (snap) => {
        if (!snap.empty) {
          setQuizzes(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Quiz)));
        }
      },
      () => {}
    );

    const unsubUsers = onSnapshot(
      collection(db, "users"),
      (snap) => {
        const list = snap.docs.map((d) => d.data() as UserProfile);
        setUsers(list);
      },
      () => {}
    );

    const unsubProgress = onSnapshot(
      collection(db, "progress"),
      (snap) => {
        const map: Record<string, StudentProgress> = {};
        snap.docs.forEach((d) => {
          const data = d.data() as StudentProgress;
          map[data.userId || d.id] = data;
        });
        setProgressMap(map);
      },
      () => {}
    );

    return () => {
      unsubLessons();
      unsubQuizzes();
      unsubUsers();
      unsubProgress();
    };
  }, []);

  const openEditMember = (member: UserProfile) => {
    const currentStatus =
      ((member as UserProfile & { memberStatus?: MemberStatus }).memberStatus ??
        "active");
    setEditingMember(member);
    setEditName(member.displayName || "");
    setEditCohort(member.cohortId || "");
    setEditRole(member.role || "student");
    setEditMemberStatus(currentStatus);
    setConfirmDeleteUid(null);
  };

  const handleSaveMember = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingMember || !editName.trim()) return;

    setSavingMember(true);
    setStatusMessage(null);
    try {
      await updateDoc(doc(db, "users", editingMember.uid), {
        displayName: editName.trim(),
        cohortId: editCohort.trim(),
        role: editRole,
        memberStatus: editMemberStatus,
      });
      setStatusMessage(
        `Saved updates for ${editName.trim()} (${editMemberStatus}).`
      );
      setEditingMember(null);
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : "Failed to update member."
      );
    } finally {
      setSavingMember(false);
    }
  };

  const handleQuickStatusChange = async (
    uid: string,
    nextStatus: MemberStatus
  ) => {
    try {
      await updateDoc(doc(db, "users", uid), { memberStatus: nextStatus });
      if (editingMember?.uid === uid) {
        setEditMemberStatus(nextStatus);
      }
      setStatusMessage(`Member status updated to "${nextStatus}".`);
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : "Failed to update member status."
      );
    }
  };

  const handleDeleteMember = async (member: UserProfile) => {
    setDeletingUid(member.uid);
    setStatusMessage(null);
    try {
      await deleteDoc(doc(db, "users", member.uid));
      await deleteDoc(doc(db, "progress", member.uid)).catch(() => {});
      if (editingMember?.uid === member.uid) {
        setEditingMember(null);
      }
      setConfirmDeleteUid(null);
      setStatusMessage(
        `Removed "${member.displayName || member.email}" from the studio.`
      );
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : "Failed to remove member."
      );
    } finally {
      setDeletingUid(null);
    }
  };

  const handleSeedStarterContent = async () => {
    setSeeding(true);
    setStatusMessage(null);
    try {
      for (const lesson of SEED_LESSONS) {
        await setDoc(doc(db, "lessons", lesson.id), lesson, { merge: true });
      }
      for (const quiz of SEED_QUIZZES) {
        await setDoc(doc(db, "quizzes", quiz.id), quiz, { merge: true });
      }

      const freshLessons = await getDocs(collection(db, "lessons"));
      const freshQuizzes = await getDocs(collection(db, "quizzes"));
      if (!freshLessons.empty) {
        setLessons(
          freshLessons.docs.map((d) => ({ id: d.id, ...d.data() } as Lesson))
        );
      }
      if (!freshQuizzes.empty) {
        setQuizzes(
          freshQuizzes.docs.map((d) => ({ id: d.id, ...d.data() } as Quiz))
        );
      }

      setStatusMessage(
        `Published ${SEED_LESSONS.length} starter lessons and ${SEED_QUIZZES.length} starter quizzes to Firestore.`
      );
    } catch (err) {
      setStatusMessage(
        err instanceof Error
          ? err.message
          : "Unable to seed content. Check Firestore rules."
      );
    } finally {
      setSeeding(false);
    }
  };

  const handleCreateLesson = async (e: FormEvent) => {
    e.preventDefault();
    if (!lessonTitle.trim() || !sectionBody.trim()) return;

    setCreatingLesson(true);
    setStatusMessage(null);

    try {
      const sameWeekCount = lessons.filter(
        (l) => l.weekNumber === Number(weekNumber)
      ).length;
      const slug = lessonTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const id = `w${weekNumber}-${slug || Date.now()}`;

      const newLesson: Lesson = {
        id,
        weekNumber: Number(weekNumber),
        order: sameWeekCount + 1,
        title: lessonTitle.trim(),
        subtitle:
          lessonSubtitle.trim() || "Peer support formation & practical application",
        estimatedMinutes: Number(estimatedMinutes) || 12,
        summary: sectionBody.trim().slice(0, 160),
        sections: [
          {
            heading: sectionHeading.trim() || "Core Practice",
            body: sectionBody.trim(),
            reflectionPrompt: reflectionPrompt.trim() || undefined,
          },
        ],
        keyTakeaways: keyTakeaway.trim()
          ? [keyTakeaway.trim()]
          : ["Apply this principle with humility, clarity, and peer mutuality."],
        themeTags: themeTag.trim() ? [themeTag.trim()] : ["Curriculum"],
      };

      await setDoc(doc(db, "lessons", id), newLesson);
      setLessonTitle("");
      setLessonSubtitle("");
      setSectionBody("");
      setReflectionPrompt("");
      setKeyTakeaway("");
      setStatusMessage(`Added "${newLesson.title}" to Week ${newLesson.weekNumber}.`);
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : "Failed to save lesson."
      );
    } finally {
      setCreatingLesson(false);
    }
  };

  const handleCreateQuiz = async (e: FormEvent) => {
    e.preventDefault();
    if (!quizTitle.trim() || !questionPrompt.trim() || !optionA.trim() || !optionB.trim())
      return;

    setCreatingQuiz(true);
    setStatusMessage(null);

    try {
      const id = `quiz-w${quizWeek}-${Date.now()}`;
      const options = [
        { id: "a", label: optionA.trim() },
        { id: "b", label: optionB.trim() },
        ...(optionC.trim() ? [{ id: "c", label: optionC.trim() }] : []),
      ];

      const validCorrectId = options.some((o) => o.id === correctOption)
        ? correctOption
        : options[0].id;

      const newQuiz: Quiz = {
        id,
        weekNumber: Number(quizWeek),
        title: quizTitle.trim(),
        passingScorePercent: Number(passingScore) || 75,
        questions: [
          {
            id: `${id}-q1`,
            type: "single-choice",
            prompt: questionPrompt.trim(),
            options,
            correctOptionIds: [validCorrectId],
            explanation:
              explanation.trim() ||
              "Grounded peer support prioritizes safety, mutuality, and self-determination.",
          },
        ],
      };

      await setDoc(doc(db, "quizzes", id), newQuiz);
      setQuizTitle("");
      setQuestionPrompt("");
      setOptionA("");
      setOptionB("");
      setOptionC("");
      setExplanation("");
      setStatusMessage(`Published quiz "${newQuiz.title}" for Week ${newQuiz.weekNumber}.`);
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : "Failed to create quiz."
      );
    } finally {
      setCreatingQuiz(false);
    }
  };

  const handleRoleChange = async (uid: string, nextRole: UserRole) => {
    try {
      await updateDoc(doc(db, "users", uid), { role: nextRole });
      setStatusMessage(`Updated role for user ${uid.slice(0, 6)}… to ${nextRole}.`);
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : "Failed to update role."
      );
    }
  };

  const getStatusBadgeStyle = (status: MemberStatus) => {
    if (status === "graduated") {
      return "bg-accent-soft text-accent border-accent/25";
    }
    if (status === "quit") {
      return "bg-amber-50 text-amber-900 border-amber-200";
    }
    return "bg-surface text-ink-muted border-border";
  };

  return (
    <div className="space-y-6">
      {/* Editorial Header Banner */}
      <section className="rounded-2xl bg-accent text-white p-7 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/85">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Studio · Peer-SST</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl leading-tight">
            Curriculum, Quizzes &amp; Learners
          </h1>
          <p className="text-white/80 text-sm max-w-xl leading-relaxed">
            Seed starter content, publish new weekly lessons and scenario quizzes,
            and manage learner standing, outreach, and roles.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSeedStarterContent}
          disabled={seeding}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-accent text-xs font-semibold hover:bg-white/95 disabled:opacity-50 transition cursor-pointer shrink-0 self-start md:self-auto"
        >
          <Database className="w-4 h-4" />
          <span>
            {seeding ? "Syncing to Firestore…" : "Seed Starter Curriculum & Quizzes"}
          </span>
        </button>
      </section>

      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-accent-soft border border-accent/25 text-ink text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("curriculum")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
            activeTab === "curriculum"
              ? "bg-accent text-white shadow-2xs"
              : "text-ink-muted hover:text-ink hover:bg-surface-elevated"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Lessons ({lessons.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("quizzes")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
            activeTab === "quizzes"
              ? "bg-accent text-white shadow-2xs"
              : "text-ink-muted hover:text-ink hover:bg-surface-elevated"
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>Quizzes ({quizzes.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("learners")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
            activeTab === "learners"
              ? "bg-accent text-white shadow-2xs"
              : "text-ink-muted hover:text-ink hover:bg-surface-elevated"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Learners &amp; Roles ({users.length})</span>
        </button>
      </div>

      {/* Tab 1: Lessons */}
      {activeTab === "curriculum" && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleCreateLesson}
            className="lg:col-span-6 bg-surface-elevated border border-border rounded-2xl p-6 space-y-4 shadow-2xs"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <PlusCircle className="w-4 h-4 text-accent" />
              <span>Add New Lesson</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Week (1–12)</label>
                <select
                  value={weekNumber}
                  onChange={(e) => setWeekNumber(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                >
                  {WEEKS_META.map((w) => (
                    <option key={w.weekNumber} value={w.weekNumber}>
                      Week {w.weekNumber}: {w.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Read Time (min)</label>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={estimatedMinutes}
                  onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Lesson Title</label>
              <input
                type="text"
                required
                value={lessonTitle}
                onChange={(e) => setLessonTitle(e.target.value)}
                placeholder="e.g., Walking Beside Peers Through Grief"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Subtitle</label>
              <input
                type="text"
                value={lessonSubtitle}
                onChange={(e) => setLessonSubtitle(e.target.value)}
                placeholder="Short framing line for learners"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Section Heading</label>
                <input
                  type="text"
                  value={sectionHeading}
                  onChange={(e) => setSectionHeading(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Theme Tag</label>
                <input
                  type="text"
                  value={themeTag}
                  onChange={(e) => setThemeTag(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Lesson Body</label>
              <textarea
                rows={4}
                required
                value={sectionBody}
                onChange={(e) => setSectionBody(e.target.value)}
                placeholder="Write the core lesson teaching points…"
                className="w-full p-3 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                Reflection Prompt (Optional)
              </label>
              <input
                type="text"
                value={reflectionPrompt}
                onChange={(e) => setReflectionPrompt(e.target.value)}
                placeholder="Question or spiritual/personal reflection for the learner"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                Primary Key Takeaway
              </label>
              <input
                type="text"
                value={keyTakeaway}
                onChange={(e) => setKeyTakeaway(e.target.value)}
                placeholder="One clear takeaway to remember"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <button
              type="submit"
              disabled={creatingLesson}
              className="w-full py-2.5 px-4 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-50 transition cursor-pointer"
            >
              {creatingLesson ? "Publishing Lesson…" : "Publish Lesson"}
            </button>
          </form>

          <div className="lg:col-span-6 bg-surface-elevated border border-border rounded-2xl p-6 space-y-3 max-h-[75vh] overflow-y-auto shadow-2xs">
            <h2 className="font-serif text-xl">Published Lessons ({lessons.length})</h2>
            <div className="divide-y divide-border">
              {lessons.map((l) => (
                <div key={l.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] text-accent">
                      Week {l.weekNumber} · {l.estimatedMinutes} min
                    </div>
                    <div className="text-sm font-medium text-ink">{l.title}</div>
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted">{l.id}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Quizzes */}
      {activeTab === "quizzes" && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleCreateQuiz}
            className="lg:col-span-6 bg-surface-elevated border border-border rounded-2xl p-6 space-y-4 shadow-2xs"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <PlusCircle className="w-4 h-4 text-accent" />
              <span>Create Scenario Quiz</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Week</label>
                <select
                  value={quizWeek}
                  onChange={(e) => setQuizWeek(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                >
                  {WEEKS_META.map((w) => (
                    <option key={w.weekNumber} value={w.weekNumber}>
                      Week {w.weekNumber}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Pass Score (%)</label>
                <input
                  type="number"
                  min={50}
                  max={100}
                  value={passingScore}
                  onChange={(e) => setPassingScore(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Quiz Title</label>
              <input
                type="text"
                required
                value={quizTitle}
                onChange={(e) => setQuizTitle(e.target.value)}
                placeholder="e.g., Week 2 Check: Compassionate Listening"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Question Prompt</label>
              <textarea
                rows={3}
                required
                value={questionPrompt}
                onChange={(e) => setQuestionPrompt(e.target.value)}
                placeholder="Describe a peer support scenario or check question…"
                className="w-full p-3 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-medium">Answer Options</label>
              <input
                type="text"
                required
                value={optionA}
                onChange={(e) => setOptionA(e.target.value)}
                placeholder="Option A"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
              <input
                type="text"
                required
                value={optionB}
                onChange={(e) => setOptionB(e.target.value)}
                placeholder="Option B"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
              <input
                type="text"
                value={optionC}
                onChange={(e) => setOptionC(e.target.value)}
                placeholder="Option C (optional)"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Correct Option</label>
              <select
                value={correctOption}
                onChange={(e) => setCorrectOption(e.target.value as "a" | "b" | "c")}
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              >
                <option value="a">Option A</option>
                <option value="b">Option B</option>
                {optionC.trim() && <option value="c">Option C</option>}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Explanation</label>
              <input
                type="text"
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Why this response aligns with peer support practice"
                className="w-full px-3 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
              />
            </div>

            <button
              type="submit"
              disabled={creatingQuiz}
              className="w-full py-2.5 px-4 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-50 transition cursor-pointer"
            >
              {creatingQuiz ? "Saving Quiz…" : "Publish Quiz"}
            </button>
          </form>

          <div className="lg:col-span-6 bg-surface-elevated border border-border rounded-2xl p-6 space-y-3 shadow-2xs">
            <h2 className="font-serif text-xl">Active Quizzes ({quizzes.length})</h2>
            <div className="divide-y divide-border">
              {quizzes.map((q) => (
                <div key={q.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] text-accent">
                      Week {q.weekNumber} · {q.questions.length} Q · Pass {q.passingScorePercent}%
                    </div>
                    <div className="text-sm font-medium text-ink">{q.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Learners, Standing & Edit Member */}
      {activeTab === "learners" && (
        <div className="space-y-6">
          <div className="bg-surface-elevated border border-border rounded-2xl p-6 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span>Registered Members &amp; Progress</span>
            </div>

            {users.length === 0 ? (
              <p className="text-sm text-ink-muted">
                No learner profiles loaded yet. Once users sign up or sign in, they appear here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs text-ink-muted">
                      <th className="py-2.5 pr-4 font-medium">Member</th>
                      <th className="py-2.5 pr-4 font-medium">Standing</th>
                      <th className="py-2.5 pr-4 font-medium">Progress</th>
                      <th className="py-2.5 pr-4 font-medium">Role</th>
                      <th className="py-2.5 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {users.map((u) => {
                      const p = progressMap[u.uid];
                      const doneCount = p?.completedLessonIds?.length ?? 0;
                      const attemptCount = p?.quizAttempts?.length ?? 0;
                      const memberStatus: MemberStatus =
                        ((u as UserProfile & { memberStatus?: MemberStatus })
                          .memberStatus ?? "active");
                      const mailHref = `mailto:${encodeURIComponent(
                        u.email
                      )}?subject=${encodeURIComponent(
                        "Peer-SST Training Check-In"
                      )}`;

                      return (
                        <tr key={u.uid}>
                          <td className="py-3 pr-4">
                            <div className="font-medium text-ink">{u.displayName}</div>
                            <div className="text-xs text-ink-muted">{u.email}</div>
                          </td>
                          <td className="py-3 pr-4">
                            <select
                              value={memberStatus}
                              onChange={(e) =>
                                handleQuickStatusChange(
                                  u.uid,
                                  e.target.value as MemberStatus
                                )
                              }
                              className={`px-2.5 py-1 text-xs font-medium rounded-lg border capitalize focus:outline-none focus:ring-2 focus:ring-accent/25 ${getStatusBadgeStyle(
                                memberStatus
                              )}`}
                            >
                              <option value="active">active</option>
                              <option value="graduated">graduated</option>
                              <option value="quit">quit</option>
                            </select>
                          </td>
                          <td className="py-3 pr-4 font-mono text-xs text-ink-muted">
                            {doneCount}/{lessons.length} lessons · {attemptCount} quiz
                          </td>
                          <td className="py-3 pr-4">
                            <select
                              value={u.role}
                              onChange={(e) =>
                                handleRoleChange(u.uid, e.target.value as UserRole)
                              }
                              className="px-2.5 py-1 text-xs rounded-lg border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                            >
                              <option value="student">student</option>
                              <option value="instructor">instructor</option>
                              <option value="admin">admin</option>
                            </select>
                          </td>
                          <td className="py-3 text-right">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              {u.email && (
                                <a
                                  href={mailHref}
                                  title={`Email ${u.displayName}`}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-surface hover:bg-white text-xs font-medium text-ink transition"
                                >
                                  <Mail className="w-3.5 h-3.5 text-accent" />
                                  <span className="hidden sm:inline">Email</span>
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => openEditMember(u)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-accent-soft text-accent hover:opacity-90 text-xs font-medium transition cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                <span>Edit Member</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Edit Member Card */}
          {editingMember && (
            <section className="bg-surface-elevated border border-border rounded-2xl overflow-hidden shadow-2xs">
              <div className="bg-accent text-white px-6 py-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-white/80">
                    Edit Member · {editingMember.uid.slice(0, 8)}…
                  </div>
                  <h2 className="font-serif text-2xl">{editingMember.displayName}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition cursor-pointer"
                  aria-label="Close member editor"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveMember} className="p-6 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Display Name
                    </label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Cohort / Group
                    </label>
                    <input
                      type="text"
                      value={editCohort}
                      onChange={(e) => setEditCohort(e.target.value)}
                      placeholder="e.g., Winter 2027 Cohort"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Program Standing
                    </label>
                    <select
                      value={editMemberStatus}
                      onChange={(e) =>
                        setEditMemberStatus(e.target.value as MemberStatus)
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                    >
                      <option value="active">Active in Training</option>
                      <option value="graduated">Graduated</option>
                      <option value="quit">Quit / Withdrawn</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Studio Role
                    </label>
                    <select
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value as UserRole)}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-border bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent"
                    >
                      <option value="student">student</option>
                      <option value="instructor">instructor</option>
                      <option value="admin">admin</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {editingMember.email && (
                      <a
                        href={`mailto:${encodeURIComponent(
                          editingMember.email
                        )}?subject=${encodeURIComponent(
                          "Peer-SST Training Follow-Up"
                        )}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-white text-xs font-medium text-ink transition"
                      >
                        <Mail className="w-4 h-4 text-accent" />
                        <span>Email ({editingMember.email})</span>
                      </a>
                    )}

                    {confirmDeleteUid === editingMember.uid ? (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          disabled={deletingUid === editingMember.uid}
                          onClick={() => handleDeleteMember(editingMember)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-red-700 text-white text-xs font-medium hover:bg-red-800 disabled:opacity-50 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>
                            {deletingUid === editingMember.uid
                              ? "Removing…"
                              : "Confirm Remove"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteUid(null)}
                          className="px-3 py-2.5 rounded-xl border border-border text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteUid(editingMember.uid)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-red-200 bg-red-50 text-red-800 hover:bg-red-100 text-xs font-medium transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete from Studio</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={savingMember}
                    className="px-5 py-2.5 rounded-xl bg-accent text-white text-xs font-medium hover:opacity-95 disabled:opacity-50 transition cursor-pointer"
                  >
                    {savingMember ? "Saving…" : "Save Member Changes"}
                  </button>
                </div>
              </form>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
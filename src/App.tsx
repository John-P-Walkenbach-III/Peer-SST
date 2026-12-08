import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { BookOpen, ClipboardCheck, ArrowRight, Sparkles, Video } from "lucide-react";
import { AuthProvider, useAuth } from "./features/auth/AuthContext";
import { ProtectedRoute } from "./features/auth/ProtectedRoute";
import { LoginPage } from "./features/auth/LoginPage";
import { AppShell } from "./components/layout/AppShell";
import { CurriculumPage } from "./features/curriculum/CurriculumPage";
import { VideosPage } from "./features/videos/VideosPage";
import { QuizzesPage } from "./features/quizzes/QuizzesPage";
import { JournalProfilePage } from "./features/journal/JournalProfilePage";
import { AdminPage } from "./features/admin/AdminPage";
import { useStudentProgress } from "./features/curriculum/useStudentProgress";
import { SEED_LESSONS } from "./data/curriculumSeed";
import { MeetDeveloperPage } from "./features/developer/MeetDeveloperPage";

function DashboardHome() {
  const { profile } = useAuth();
  const { progress } = useStudentProgress();

  const completedCount = progress?.completedLessonIds?.length ?? 0;
  const totalLessons = SEED_LESSONS.length;
  const progressPercent =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const passedQuizzesCount = new Set(
    (progress?.quizAttempts ?? []).filter((a) => a.passed).map((a) => a.quizId)
  ).size;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-accent text-white p-7 sm:p-9 shadow-xs space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/85">
          <Sparkles className="w-3.5 h-3.5" />
          <span>12-Week Peer Support Specialist Studio</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl leading-tight">
          Welcome back, {profile?.displayName?.split(" ")[0] || "Friend"}
        </h1>
        <p className="text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed">
          Grounded peer support built for presence, mutuality, and wisdom. Read
          weekly lessons, watch curated talks, write reflections, and test
          scenario judgment at your own pace.
        </p>
      </section>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-surface-elevated border border-border rounded-2xl p-5">
          <div className="text-xs text-ink-muted">Lessons Completed</div>
          <div className="font-serif text-3xl mt-1">
            {completedCount} / {totalLessons}
          </div>
          <div className="mt-3 h-1.5 w-full rounded-full bg-surface overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="bg-surface-elevated border border-border rounded-2xl p-5">
          <div className="text-xs text-ink-muted">Quizzes Passed</div>
          <div className="font-serif text-3xl mt-1">{passedQuizzesCount}</div>
          <div className="text-xs text-ink-muted mt-2">
            Scenario &amp; knowledge checks
          </div>
        </div>

        <div className="bg-surface-elevated border border-border rounded-2xl p-5">
          <div className="text-xs text-ink-muted">Your Role</div>
          <div className="font-serif text-3xl mt-1 capitalize">
            {profile?.role || "student"}
          </div>
          <div className="text-xs text-ink-muted mt-2">
            Synced with Firestore
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Link
          to="/curriculum"
          className="bg-surface-elevated border border-border rounded-2xl p-6 hover:border-accent/50 transition flex items-center justify-between group"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <BookOpen className="w-4 h-4" />
              <span>12-Week Guide</span>
            </div>
            <h2 className="font-serif text-2xl">Open Knowledge Base</h2>
            <p className="text-xs text-ink-muted">
              Read weekly modules, reflection prompts, and save journal notes.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-ink-muted group-hover:text-accent transition shrink-0" />
        </Link>

        <Link
          to="/videos"
          className="bg-surface-elevated border border-border rounded-2xl p-6 hover:border-accent/50 transition flex items-center justify-between group"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <Video className="w-4 h-4" />
              <span>12-Week Talks</span>
            </div>
            <h2 className="font-serif text-2xl">Curated Videos</h2>
            <p className="text-xs text-ink-muted">
              Watch approved TED &amp; TEDx talks with peer &amp; Christ notes.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-ink-muted group-hover:text-accent transition shrink-0" />
        </Link>

        <Link
          to="/quizzes"
          className="bg-surface-elevated border border-border rounded-2xl p-6 hover:border-accent/50 transition flex items-center justify-between group"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <ClipboardCheck className="w-4 h-4" />
              <span>Interactive Quizzes · I.Q.</span>
            </div>
            <h2 className="font-serif text-2xl">Practice Scenarios</h2>
            <p className="text-xs text-ink-muted">
              Check your understanding with instant explanations and score tracking.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-ink-muted group-hover:text-accent transition shrink-0" />
        </Link>
      </div>
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppShell>
                  <DashboardHome />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/curriculum/*"
            element={
              <ProtectedRoute>
                <AppShell>
                  <CurriculumPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/videos/*"
            element={
              <ProtectedRoute>
                <AppShell>
                  <VideosPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/quizzes/*"
            element={
              <ProtectedRoute>
                <AppShell>
                  <QuizzesPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/journal/*"
            element={
              <ProtectedRoute>
                <AppShell>
                  <JournalProfilePage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/developer/*"
            element={
              <ProtectedRoute>
                <AppShell>
                  <MeetDeveloperPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute requireStaff>
                <AppShell>
                  <AdminPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
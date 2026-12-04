import { useState, type ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Compass,
  BadgeCheck
} from "lucide-react";
import { useAuth } from "../../features/auth/AuthContext";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { profile, isAdminOrInstructor, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const navItems = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/curriculum", label: "12-Week Guide", icon: BookOpen, end: false },
    { to: "/quizzes", label: "Quizzes", icon: ClipboardCheck, end: false },
    { to: "/journal", label: "Journal & Profile", icon: BadgeCheck, end: false },
    ...(isAdminOrInstructor
      ? [{ to: "/admin", label: "Admin Portal", icon: ShieldCheck, end: false }]
      : []),
  ];

  const renderNavLinks = () => (
    <nav className="space-y-1">
      {navItems.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={() => setMobileMenuOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
              isActive
                ? "bg-accent text-white shadow-2xs"
                : "text-ink-muted hover:text-ink hover:bg-surface"
            }`
          }
        >
          <Icon className="w-4 h-4 shrink-0" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-ink">
      {/* Mobile Topbar */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-surface-elevated border-b border-border sticky top-0 z-30">
        <div className="flex items-center gap-2 font-serif text-lg text-ink">
          <Compass className="w-5 h-5 text-accent" />
          <span>Peer-SST</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleSignOut}
            className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-surface transition cursor-pointer"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-surface transition cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-elevated border-b border-border px-4 py-3 space-y-3">
          {renderNavLinks()}
          <div className="pt-3 border-t border-border flex items-center justify-between">
            <div className="min-w-0">
              <div className="text-xs font-medium text-ink truncate">
                {profile?.displayName || "Trainee"}
                <div className="inline-flex items-center gap-1 text-[11px] text-accent font-medium mt-0.5">
  <BadgeCheck className="w-3.5 h-3.5" />
  <span>Verified Member</span>
</div>
              </div>
              <div className="text-[11px] text-ink-muted truncate">
                {profile?.email}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleSignOut();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-ink-muted hover:text-ink hover:bg-surface transition cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between bg-surface-elevated border-r border-border p-5 sticky top-0 h-screen">
        <div>
          <div className="flex items-center gap-2.5 px-2 pb-6 border-b border-border">
            <div className="w-8 h-8 rounded-xl bg-accent text-white flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif text-lg leading-none">Peer-SST</div>
              <div className="text-[11px] text-ink-muted mt-1">
                12-Week Training Guide
              </div>
            </div>
          </div>

          <div className="mt-5">{renderNavLinks()}</div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="px-2 mb-3">
            <div className="text-sm font-medium text-ink truncate">
              {profile?.displayName || "Trainee"}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-ink-muted truncate">
                {profile?.email}
              </span>
              {profile?.role && (
                <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded bg-accent-soft text-accent">
                  {profile.role}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-ink-muted hover:text-ink hover:bg-surface transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8">{children}</div>
      </main>
    </div>
  );
}
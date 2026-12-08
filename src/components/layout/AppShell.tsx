import { useState, type ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Video,
  ClipboardCheck,
  BadgeCheck,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  UserCheck
} from "lucide-react";
import { useAuth } from "../../features/auth/AuthContext";
import { BrandLogo } from "../ui/BrandLogo";
import { PwaStatusBanner } from "../pwa/PwaStatusBanner";


interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdminOrInstructor =
    profile?.role === "admin" || profile?.role === "instructor";

  const handleSignOut = async () => {
    await signOut();
    navigate("/login", { replace: true });
  };

 const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/curriculum", label: "12-Week Guide", icon: BookOpen, end: false },
  { to: "/videos", label: "Videos", icon: Video, end: false },
  { to: "/quizzes", label: "Quizzes", icon: ClipboardCheck, end: false },
  { to: "/developer", label: "Meet the Builder", icon: UserCheck, end: false },
  { to: "/journal", label: "Journal & Profile", icon: BadgeCheck, end: false },
  ...(isAdminOrInstructor
    ? [{ to: "/admin", label: "Admin Portal", icon: ShieldCheck, end: false }]
    : []),
];

  const renderNavLinks = () => (
    <nav className="space-y-1" aria-label="Primary navigation">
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
        <BrandLogo size="xl" />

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
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-elevated border-b border-border px-4 py-3 space-y-3">
          {renderNavLinks()}
          <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-medium text-ink truncate">
                {profile?.displayName || "Trainee"}
              </div>
              <div className="inline-flex items-center gap-1 text-[11px] text-accent font-medium mt-0.5">
                <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Verified Member</span>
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
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-surface-elevated border-r border-border p-5 justify-between sticky top-0 h-screen">
        <div className="space-y-6">
          <div className="pb-5 border-b border-border">
            <BrandLogo size="xl" showSubtitle />
          </div>

          {renderNavLinks()}
        </div>

        <div className="pt-4 border-t border-border space-y-3">
          <div className="px-2">
            <div className="text-xs font-medium text-ink truncate">
              {profile?.displayName || "Trainee"}
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] text-accent font-medium mt-0.5">
              <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Verified Member</span>
            </div>
            <div className="text-[11px] text-ink-muted truncate mt-0.5">
              {profile?.email}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-ink-muted hover:text-ink hover:bg-surface transition cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8">
          <PwaStatusBanner />
          {children}
        </div>
      </main>
    </div>
  );
}
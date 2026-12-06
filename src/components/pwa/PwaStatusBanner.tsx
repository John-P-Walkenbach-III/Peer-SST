import { useEffect, useState } from "react";
import { Download, WifiOff } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaStatusBanner() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") {
      setInstallPrompt(null);
    }
  };

  if (!isOffline && !installPrompt) return null;

  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-accent-soft border border-accent/25 text-ink text-xs">
      <div className="flex items-center gap-2.5">
        {isOffline ? (
          <>
            <WifiOff className="w-4 h-4 text-accent shrink-0" />
            <span>
              You are currently offline—cached lessons and study tools remain
              available.
            </span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4 text-accent shrink-0" />
            <span>
              Install <strong>Peer-SST</strong> for quick classroom access on this
              device.
            </span>
          </>
        )}
      </div>

      {installPrompt && (
        <button
          type="button"
          onClick={handleInstall}
          className="px-3 py-1.5 rounded-xl bg-accent text-white font-medium hover:opacity-95 transition cursor-pointer"
        >
          Install App
        </button>
      )}
    </div>
  );
}
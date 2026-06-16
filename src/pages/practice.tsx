import { useEffect } from "react";
import { useLocation } from "wouter";
import { legacyRedirectTarget } from "@/lib/routes";

export default function Practice() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const target = legacyRedirectTarget(window.location.pathname.replace(/\/practice\/?$/, "/command-temple"));
    setLocation(target, { replace: true });
  }, [setLocation]);

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center px-4 text-center">
      <div className="rounded-3xl border border-white/10 bg-card/30 px-6 py-8 max-w-xl">
        <p className="text-xs uppercase tracking-[0.24em] text-primary/70">Command Temple moved</p>
        <h1 className="mt-3 text-2xl font-serif text-foreground">This chamber now lives in the consolidated room</h1>
        <p className="mt-3 text-sm text-muted-foreground">You are being taken there now.</p>
      </div>
    </div>
  );
}

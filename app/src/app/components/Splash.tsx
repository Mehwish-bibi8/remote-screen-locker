import { useEffect } from "react";
import { useNavigate } from "react-router";
import logoImage from "../../imports/logo_remote_control.png";

export function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/welcome");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0E1A] via-[#121829] to-[#0B0E1A] dark flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.1),transparent_50%)]" />

      <div className="relative z-10 animate-pulse">
        <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-xl border border-primary/30 flex items-center justify-center shadow-[0_0_80px_rgba(0,212,255,0.4)]">
          <img
            src={logoImage}
            alt="Remote Screen Locker"
            className="w-32 h-32 object-contain rounded-2xl"
          />
        </div>
      </div>

      <h1 className="text-4xl mt-10 font-bold bg-gradient-to-r from-primary via-secondary-light to-primary bg-clip-text text-transparent tracking-tight relative z-10">
        Remote Screen Locker
      </h1>
      <p className="text-muted-foreground mt-3 text-base tracking-wide relative z-10">Secure. Monitor. Control.</p>

      <div className="mt-8 flex gap-2 relative z-10">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <div className="w-2 h-2 rounded-full bg-secondary animate-pulse delay-150" />
        <div className="w-2 h-2 rounded-full bg-accent-teal animate-pulse delay-300" />
      </div>
    </div>
  );
}

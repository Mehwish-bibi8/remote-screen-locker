import { Link, useLocation } from "react-router";
import { Home, Shield, User } from "lucide-react";

export function BottomNav() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/home") return location.pathname === "/home";
    if (path === "/home/devices") return location.pathname.startsWith("/home/devices") || location.pathname === "/home/add-device";
    if (path === "/home/profile") return location.pathname.startsWith("/home/profile") || location.pathname.startsWith("/home/settings") || location.pathname.startsWith("/home/about") || location.pathname.startsWith("/home/features") || location.pathname.startsWith("/home/contact") || location.pathname.startsWith("/home/activity");
    return false;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[rgba(18,24,41,0.95)] backdrop-blur-xl border-t border-primary/20 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-6">
        <Link
          to="/home"
          className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
            isActive("/home")
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Home className={`w-6 h-6 ${isActive("/home") ? "drop-shadow-[0_0_12px_rgba(0,212,255,0.8)]" : ""}`} />
          <span className="text-[11px] font-medium">{isActive("/home") ? "Home" : "Home"}</span>
        </Link>

        <Link
          to="/home/devices"
          className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
            isActive("/home/devices")
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Shield className={`w-6 h-6 ${isActive("/home/devices") ? "drop-shadow-[0_0_12px_rgba(0,212,255,0.8)]" : ""}`} />
          <span className="text-[11px] font-medium">Devices</span>
        </Link>

        <Link
          to="/home/profile"
          className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
            isActive("/home/profile")
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <User className={`w-6 h-6 ${isActive("/home/profile") ? "drop-shadow-[0_0_12px_rgba(0,212,255,0.8)]" : ""}`} />
          <span className="text-[11px] font-medium">Profile</span>
        </Link>
      </div>
    </nav>
  );
}

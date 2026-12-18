import { Outlet } from "react-router";
import { BottomNav } from "./BottomNav";
import { useInactivityLogout } from "../hooks/useInactivityLogout";

export function Root() {
  useInactivityLogout();
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0E1A] via-[#121829] to-[#0B0E1A] text-foreground dark pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,212,255,0.05),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(124,58,237,0.05),transparent_50%)] pointer-events-none" />
      <Outlet />
      <BottomNav />
    </div>
  );
}

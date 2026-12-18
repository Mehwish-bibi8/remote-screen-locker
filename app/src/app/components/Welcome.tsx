import { Link } from "react-router";
import { Shield, Lock, Monitor, Radio } from "lucide-react";
import logoImage from "../../imports/logo_remote_control.png";

export function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0E1A] via-[#121829] to-[#0B0E1A] dark flex flex-col px-6 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,212,255,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(124,58,237,0.08),transparent_50%)]" />

      <div className="flex-1 flex flex-col items-center justify-center relative z-10">
        <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-xl border border-primary/30 flex items-center justify-center shadow-[0_0_50px_rgba(0,212,255,0.3)] mb-6">
          <img
            src={logoImage}
            alt="Remote Screen Locker"
            className="w-24 h-24 object-contain rounded-xl"
          />
        </div>

        <h1 className="text-4xl text-center mb-3 font-bold bg-gradient-to-r from-primary via-secondary-light to-primary bg-clip-text text-transparent tracking-tight">
          Remote Screen Locker
        </h1>
        <p className="text-muted-foreground text-center text-base mb-12 max-w-sm leading-relaxed">
          Enterprise-grade security at your fingertips. Lock and monitor devices remotely with confidence.
        </p>

        <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-12">
          <div className="bg-[rgba(18,24,41,0.8)] backdrop-blur-xl rounded-xl p-5 border border-primary/20 hover:border-primary/40 transition-all shadow-lg hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]">
            <Lock className="w-7 h-7 text-primary mb-3" />
            <p className="text-xs text-foreground font-medium">Remote Lock</p>
          </div>
          <div className="bg-[rgba(18,24,41,0.8)] backdrop-blur-xl rounded-xl p-5 border border-secondary/20 hover:border-secondary/40 transition-all shadow-lg hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]">
            <Monitor className="w-7 h-7 text-secondary mb-3" />
            <p className="text-xs text-foreground font-medium">Real-time Monitor</p>
          </div>
          <div className="bg-[rgba(18,24,41,0.8)] backdrop-blur-xl rounded-xl p-5 border border-accent-teal/20 hover:border-accent-teal/40 transition-all shadow-lg hover:shadow-[0_0_20px_rgba(20,184,166,0.2)]">
            <Radio className="w-7 h-7 text-accent-teal mb-3" />
            <p className="text-xs text-foreground font-medium">Secure Comms</p>
          </div>
          <div className="bg-[rgba(18,24,41,0.8)] backdrop-blur-xl rounded-xl p-5 border border-secondary-light/20 hover:border-secondary-light/40 transition-all shadow-lg hover:shadow-[0_0_20px_rgba(167,139,250,0.2)]">
            <Shield className="w-7 h-7 text-secondary-light mb-3" />
            <p className="text-xs text-foreground font-medium">Multi-device</p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-sm mx-auto space-y-3 relative z-10">
        <Link
          to="/login"
          className="block w-full bg-gradient-to-r from-primary to-primary-dark text-primary-foreground font-semibold py-4 rounded-xl shadow-[0_0_30px_rgba(0,212,255,0.4)] hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all text-center hover:scale-[1.02]"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="block w-full bg-transparent border-2 border-primary text-primary font-semibold py-4 rounded-xl hover:bg-primary/10 transition-all text-center hover:scale-[1.02]"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}

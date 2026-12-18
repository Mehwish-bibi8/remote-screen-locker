import { Shield, Lock, Monitor, Server, Radio, FileText, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

export function About() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background dark pb-24">
      <div className="sticky top-0 bg-[rgba(10,10,15,0.95)] backdrop-blur-xl border-b border-[rgba(139,92,246,0.3)] z-10">
        <div className="flex items-center gap-4 px-6 py-4 max-w-md mx-auto">
          <button onClick={() => navigate("/home/profile")}
            className="w-10 h-10 rounded-xl bg-[rgba(20,20,30,0.7)] border border-[rgba(139,92,246,0.3)] flex items-center justify-center hover:bg-[rgba(139,92,246,0.1)] transition-all">
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <h1 className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">About</h1>
        </div>
      </div>
      <div className="px-6 py-6 max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary mb-4 shadow-[0_0_30px_rgba(139,92,246,0.5)]">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-xl mb-2">Remote Screen Locker</h2>
          <p className="text-sm text-muted-foreground">Version 1.0.0</p>
        </div>

        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-6">
          <h3 className="mb-3">About the System</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">Remote Screen Locker is a comprehensive cybersecurity solution designed to provide administrators with centralized control over device security across their network.</p>
          <p className="text-sm text-muted-foreground leading-relaxed">This application enables authorized administrators to remotely lock Windows workstations, monitor device status in real time, and keep an activity log of commands and sign-ins.</p>
        </div>

        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-6">
          <h3 className="mb-4">How It Works</h3>
          <div className="space-y-4">
            {[
              { icon: Monitor, title: "1. Admin Dashboard", desc: "Administrators access the secure mobile/web interface to view and manage all connected devices.", color: "from-primary to-secondary" },
              { icon: Server, title: "2. Backend Server", desc: "Lock commands are sent through Firebase, which authenticates the administrator and routes the request to the right device.", color: "from-secondary to-primary" },
              { icon: Radio, title: "3. Local Agent", desc: "A lightweight Python agent runs on each device, listening for authenticated commands.", color: "from-primary to-purple-600" },
              { icon: Lock, title: "4. System Lock", desc: "The agent triggers native OS lock commands (the Windows LockWorkStation call).", color: "from-secondary to-primary" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-1">{item.title}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
          <h3 className="mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            Security Purpose
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {["Immediate response to security incidents", "Protect sensitive data from unauthorized access", "Lock unattended workstations from anywhere", "Keep a record of lock commands and sign-ins", "Activity log you can export as CSV"].map((item, i) => (
              <li key={i} className="flex gap-2"><span className="text-secondary">•</span><span>{item}</span></li>
            ))}
          </ul>
        </div>
        <div className="text-center mt-6 text-xs text-muted-foreground">
          <p>Final Year Information Security Project</p>
          <p className="mt-1">© 2026 Remote Screen Locker. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
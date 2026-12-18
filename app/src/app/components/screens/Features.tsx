import { Lock, Monitor, Radio, FileText, Shield, Zap, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

const features = [
  { icon: Lock, title: "Remote Device Locking", description: "Lock any registered Windows PC with a single tap, or lock all online devices at once. The agent uses the native Windows LockWorkStation call.", color: "from-primary to-secondary" },
  { icon: Monitor, title: "Real-time Monitoring", description: "Track each device's online, locked and offline state and its last active time, updated live through Firestore.", color: "from-secondary to-primary" },
  { icon: Radio, title: "Secure Communication", description: "Commands travel over HTTPS through Firebase, and only signed-in administrators can send them.", color: "from-primary to-purple-600" },
  { icon: FileText, title: "Activity Logging", description: "A real activity log of lock commands, their results, user sign-ins and agent connections, filterable and exportable as CSV.", color: "from-secondary to-cyan-600" },
  { icon: Shield, title: "Multi-device Management", description: "Manage all your devices from a single dashboard. Filter by status and search by name.", color: "from-primary to-secondary" },
  { icon: Zap, title: "Instant Response", description: "The agent checks for new commands every few seconds, so a lock request takes effect almost immediately.", color: "from-secondary to-primary" },
];

export function Features() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background dark pb-24">
      <div className="sticky top-0 bg-[rgba(10,10,15,0.95)] backdrop-blur-xl border-b border-[rgba(139,92,246,0.3)] z-10">
        <div className="flex items-center gap-4 px-6 py-4 max-w-md mx-auto">
          <button onClick={() => navigate("/home/profile")}
            className="w-10 h-10 rounded-xl bg-[rgba(20,20,30,0.7)] border border-[rgba(139,92,246,0.3)] flex items-center justify-center hover:bg-[rgba(139,92,246,0.1)] transition-all">
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <h1 className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Features</h1>
        </div>
      </div>
      <div className="px-6 py-6 max-w-md mx-auto">
        <div className="space-y-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] hover:border-[rgba(139,92,246,0.5)] transition-all">
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(139,92,246,0.4)]`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { Lock, Unlock, AlertTriangle, Download, CheckCircle, WifiOff, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useActivity, type ActivityItem } from "../../hooks/useActivity";

export function Activity() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const { items } = useActivity();

  const now = Date.now();
  const startOfToday = new Date().setHours(0, 0, 0, 0);
  const activities = items.filter((a) => {
    if (filter === "today") return a.time.getTime() >= startOfToday;
    if (filter === "7days") return a.time.getTime() >= now - 7 * 24 * 3600 * 1000;
    return true;
  });

  const exportCsv = () => {
    if (activities.length === 0) {
      toast.error("No activity to export");
      return;
    }
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = [
      ["Time", "Device", "Action", "Status"],
      ...activities.map((a: ActivityItem) => [a.time.toLocaleString(), a.device, a.action, a.status]),
    ];
    const csv = rows.map((r) => r.map(escape).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `activity-log-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getIcon = (iconType: string, status: string) => {
    const iconClass = `w-5 h-5 ${status === "failed" ? "text-destructive" : "text-secondary"}`;
    switch (iconType) {
      case "lock": return <Lock className={iconClass} />;
      case "unlock": return <Unlock className={iconClass} />;
      case "alert": return <AlertTriangle className={iconClass} />;
      case "check": return <CheckCircle className={iconClass} />;
      default: return <WifiOff className={iconClass} />;
    }
  };

  return (
    <div className="min-h-screen bg-background dark pb-24">
      <div className="sticky top-0 bg-[rgba(10,10,15,0.95)] backdrop-blur-xl border-b border-[rgba(139,92,246,0.3)] z-10">
        <div className="flex items-center gap-4 px-6 py-4 max-w-md mx-auto">
          <button onClick={() => navigate("/home/profile")}
            className="w-10 h-10 rounded-xl bg-[rgba(20,20,30,0.7)] border border-[rgba(139,92,246,0.3)] flex items-center justify-center hover:bg-[rgba(139,92,246,0.1)] transition-all">
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <h1 className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Activity Logs</h1>
          <button onClick={exportCsv} aria-label="Export CSV" className="ml-auto p-2 rounded-xl bg-[rgba(20,20,30,0.7)] border border-[rgba(139,92,246,0.3)] hover:bg-[rgba(139,92,246,0.1)] transition-all">
            <Download className="w-5 h-5 text-primary" />
          </button>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto">
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {["all", "today", "7days"].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-all ${
                filter === f
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                  : "bg-[rgba(20,20,30,0.7)] backdrop-blur-xl border border-[rgba(139,92,246,0.3)] text-muted-foreground"
              }`}>
              {f === "all" ? "All" : f === "today" ? "Today" : "7 Days"}
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent" />
          <div className="space-y-4">
            {activities.length === 0 && (
              <div className="pl-14 text-sm text-muted-foreground">No activity for this period yet.</div>
            )}
            {activities.map((activity) => (
              <div key={activity.id} className="relative pl-14">
                <div className={`absolute left-[13px] w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.status === "failed"
                    ? "bg-gradient-to-br from-destructive to-red-600 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                    : "bg-gradient-to-br from-secondary to-primary shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                }`}>
                  {getIcon(activity.icon, activity.status)}
                </div>
                <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-4 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-medium mb-1">{activity.action}</div>
                      <div className="text-sm text-muted-foreground">{activity.device}</div>
                    </div>
                    <div className={`px-2 py-1 rounded-lg text-xs ${
                      activity.status === "failed" ? "bg-destructive/20 text-destructive" : "bg-secondary/20 text-secondary"
                    }`}>
                      {{ success: "Success", failed: "Failed", pending: "Pending", info: "Info" }[activity.status]}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">{activity.time.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
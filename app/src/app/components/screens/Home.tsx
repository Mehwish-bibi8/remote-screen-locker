import { Shield, Monitor, Lock, WifiOff, TrendingUp, Activity as ActivityIcon } from "lucide-react";
import { Link } from "react-router";
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { db } from "../../../firebase";
import { useDevices } from "../../hooks/useDevices";
import { useActivity } from "../../hooks/useActivity";

const STATUS_COLORS = { online: "#00D4FF", locked: "#7C3AED", offline: "#64748B" };

export function Home() {
  const { devices } = useDevices();
  const { items, commands } = useActivity();

  const online = devices.filter((d) => d.status === "online");
  const counts = {
    online: online.length,
    locked: devices.filter((d) => d.status === "locked").length,
    offline: devices.filter((d) => d.status === "offline").length,
  };

  const statusData = [
    { name: "Online", value: counts.online, color: STATUS_COLORS.online },
    { name: "Locked", value: counts.locked, color: STATUS_COLORS.locked },
    { name: "Offline", value: counts.offline, color: STATUS_COLORS.offline },
  ];
  // Recharts draws nothing for an all-zero dataset, so show a neutral ring instead.
  const pieData = devices.length > 0 ? statusData : [{ name: "No devices", value: 1, color: STATUS_COLORS.offline }];

  // Commands sent per 4-hour bucket over the last 24 hours
  const activityData = Array.from({ length: 6 }, (_, i) => {
    const bucketEnd = Date.now() - (5 - i) * 4 * 3600 * 1000;
    const bucketStart = bucketEnd - 4 * 3600 * 1000;
    return {
      time: new Date(bucketEnd).getHours().toString().padStart(2, "0") + ":00",
      commands: commands.filter((c) => c.time.getTime() > bucketStart && c.time.getTime() <= bucketEnd).length,
    };
  });

  const recentActivity = items.slice(0, 3);

  const lockAll = async () => {
    if (online.length === 0) {
      toast.error("No online devices to lock");
      return;
    }
    if (!window.confirm(`Lock ${online.length} online device(s)?`)) return;
    try {
      await Promise.all(
        online.map((d) =>
          addDoc(collection(db, "commands"), {
            deviceId: d.id,
            command: "lock",
            status: "pending",
            timestamp: serverTimestamp(),
          })
        )
      );
      toast.success(`Lock command sent to ${online.length} device(s)`);
    } catch {
      toast.error("Could not send lock commands");
    }
  };

  return (
    <div className="min-h-screen px-6 py-6 pb-24 relative z-10">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary-light to-primary bg-clip-text text-transparent tracking-tight">
              Dashboard
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
              <span className="text-xs text-primary font-medium">Secure Connection Active</span>
            </div>
          </div>
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-xl border border-primary/30 flex items-center justify-center shadow-[0_0_25px_rgba(0,212,255,0.3)]">
            <Shield className="w-7 h-7 text-primary" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-5 border border-primary/20 shadow-lg hover:shadow-[0_0_20px_rgba(0,212,255,0.2)] transition-all">
            <div className="flex items-center justify-between mb-3">
              <Monitor className="w-6 h-6 text-primary" />
              <TrendingUp className="w-5 h-5 text-accent-teal" />
            </div>
            <div className="text-3xl font-bold mb-1 text-foreground">{devices.length}</div>
            <div className="text-xs text-muted-foreground font-medium">Total Devices</div>
          </div>

          <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-5 border border-primary/20 shadow-lg hover:shadow-[0_0_20px_rgba(0,212,255,0.2)] transition-all">
            <div className="flex items-center justify-between mb-3">
              <ActivityIcon className="w-6 h-6 text-primary" />
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            </div>
            <div className="text-3xl font-bold mb-1 text-foreground">{counts.online}</div>
            <div className="text-xs text-muted-foreground font-medium">Active Devices</div>
          </div>

          <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-5 border border-secondary/20 shadow-lg hover:shadow-[0_0_20px_rgba(124,58,237,0.2)] transition-all">
            <div className="flex items-center justify-between mb-3">
              <Lock className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-3xl font-bold mb-1 text-foreground">{counts.locked}</div>
            <div className="text-xs text-muted-foreground font-medium">Locked Devices</div>
          </div>

          <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-5 border border-destructive/20 shadow-lg hover:shadow-[0_0_20px_rgba(239,68,68,0.2)] transition-all">
            <div className="flex items-center justify-between mb-3">
              <WifiOff className="w-6 h-6 text-destructive" />
            </div>
            <div className="text-3xl font-bold mb-1 text-foreground">{counts.offline}</div>
            <div className="text-xs text-muted-foreground font-medium">Offline Devices</div>
          </div>
        </div>

        <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-6 border border-primary/20 shadow-lg mb-6">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-foreground">
            <TrendingUp className="w-5 h-5 text-primary" />
            Commands Sent (24h)
          </h3>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={activityData}>
              <Line
                type="monotone"
                dataKey="commands"
                stroke="#00D4FF"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-6 border border-primary/20 shadow-lg mb-6">
          <h3 className="mb-5 font-bold text-foreground">Device Status</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  innerRadius={35}
                  outerRadius={55}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-3">
              {statusData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium text-foreground">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mb-6">
          <button onClick={lockAll} className="flex-1 bg-gradient-to-r from-primary to-primary-dark text-primary-foreground font-bold py-4 rounded-xl shadow-[0_0_30px_rgba(0,212,255,0.4)] hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all hover:scale-[1.02]">
            Lock All Devices
          </button>
          <Link
            to="/home/devices"
            className="flex-1 bg-transparent border-2 border-primary text-primary font-bold py-4 rounded-xl text-center hover:bg-primary/10 transition-all hover:scale-[1.02]"
          >
            View Devices
          </Link>
        </div>

        <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-6 border border-primary/20 shadow-lg">
          <h3 className="mb-5 font-bold text-foreground">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-3 p-4 rounded-xl bg-[rgba(240,244,248,0.03)] border border-primary/10 hover:border-primary/20 transition-all"
              >
                <div className={`w-2.5 h-2.5 rounded-full ${
                  activity.status === "success" ? "bg-primary shadow-[0_0_10px_rgba(0,212,255,0.6)]" :
                  activity.status === "failed" ? "bg-destructive shadow-[0_0_10px_rgba(239,68,68,0.6)]" :
                  "bg-secondary shadow-[0_0_10px_rgba(124,58,237,0.6)]"
                }`} />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-foreground">{activity.device}</div>
                  <div className="text-xs text-muted-foreground">{activity.action}</div>
                </div>
                <div className="text-xs text-muted-foreground font-medium">{formatDistanceToNow(activity.time, { addSuffix: true })}</div>
              </div>
            ))}
            {recentActivity.length === 0 && (
              <div className="text-sm text-muted-foreground text-center py-4">No activity yet. Send a command to a device to see it here.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

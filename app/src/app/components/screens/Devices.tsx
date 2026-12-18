import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { Search, Monitor, Apple, Lock, Wifi, WifiOff, Plus } from "lucide-react";
import { Link } from "react-router";

type Device = {
  id: string;
  name: string;
  os: string;
  status: string;
  ip: string;
  location?: string;
  createdAt?: any;
  lastActive?: string;
};

export function Devices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "Devices"), (snapshot) => {
      const list: Device[] = snapshot.docs.map((doc) => {
        const data = doc.data() as any;
        return {
          id: doc.id,
          name: data.name || "",
          os: data.os || "",
          status: data.status || "offline",
          ip: data.ip || "",
          location: data.location,
          createdAt: data.createdAt,
          lastActive: data.lastActive
            ? data.lastActive.toDate().toLocaleString()
            : "N/A",
        };
      });
      setDevices(list);
    });
    return () => unsub();
  }, []);

  const filteredDevices = devices.filter((device) => {
    const matchesFilter = filter === "all" || device.status === filter;
    const matchesSearch = device.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen px-6 py-6 pb-24 relative z-10">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary-light to-primary bg-clip-text text-transparent tracking-tight">
            Devices
          </h1>
          <Link
            to="/home/add-device"
            className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center shadow-[0_0_25px_rgba(0,212,255,0.4)] hover:shadow-[0_0_35px_rgba(0,212,255,0.6)] transition-all hover:scale-105"
          >
            <Plus className="w-6 h-6 text-primary-foreground" />
          </Link>
        </div>

        <div className="relative mb-5">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[rgba(18,24,41,0.85)] backdrop-blur-xl border border-primary/20 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all text-foreground placeholder:text-muted-foreground shadow-lg"
            placeholder="Search devices..."
          />
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {["all", "online", "locked", "offline"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                filter === f
                  ? "bg-gradient-to-r from-primary to-primary-dark text-primary-foreground shadow-[0_0_20px_rgba(0,212,255,0.4)]"
                  : "bg-[rgba(18,24,41,0.85)] backdrop-blur-xl border border-primary/20 text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredDevices.map((device) => (
            <Link
              key={device.id}
              to={`/home/devices/${device.id}`}
              className="block bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-5 border border-primary/20 shadow-lg hover:border-primary/40 hover:shadow-[0_0_25px_rgba(0,212,255,0.2)] transition-all hover:scale-[1.01]"
            >
              <div className="flex items-center gap-2 justify-between mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-16 h-16 shrink-0 rounded-xl flex items-center justify-center shadow-lg ${
                    device.status === "online"
                      ? "bg-gradient-to-br from-primary/30 to-accent-teal/30 border border-primary/40 shadow-[0_0_20px_rgba(0,212,255,0.3)]"
                      : device.status === "locked"
                      ? "bg-gradient-to-br from-secondary/30 to-accent-purple/30 border border-secondary/40 shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                      : "bg-gradient-to-br from-gray-600/20 to-gray-700/20 border border-gray-600/30"
                  }`}>
                    {device.os === "Windows" ? (
                      <Monitor className="w-8 h-8 text-foreground" />
                    ) : (
                      <Apple className="w-8 h-8 text-foreground" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-foreground mb-1 truncate">{device.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>{device.os}</span>
                      <span>•</span>
                      <span className="font-mono truncate">{device.ip}</span>
                    </div>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-semibold shrink-0 ${
                  device.status === "online"
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : device.status === "locked"
                    ? "bg-secondary/20 text-secondary border border-secondary/30"
                    : "bg-gray-600/20 text-gray-400 border border-gray-600/30"
                }`}>
                  {device.status === "online" ? (
                    <Wifi className="w-3.5 h-3.5" />
                  ) : device.status === "locked" ? (
                    <Lock className="w-3.5 h-3.5" />
                  ) : (
                    <WifiOff className="w-3.5 h-3.5" />
                  )}
                  {device.status.charAt(0).toUpperCase() + device.status.slice(1)}
                </div>
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Last active: {device.lastActive}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
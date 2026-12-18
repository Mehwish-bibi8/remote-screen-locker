import { db } from "../../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Monitor, MapPin, Wifi } from "lucide-react";
import { toast } from "sonner";

export function AddDevice() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    deviceName: "",
    os: "Windows",
    ipAddress: "",
    location: "",
  });

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await addDoc(collection(db, "Devices"), {
  name: formData.deviceName,
  os: formData.os,
  ip: formData.ipAddress,
  location: formData.location,
  status: "offline",
  lastActive: serverTimestamp(), // 🔥 correct field
  createdAt: serverTimestamp(),
});

    toast.success("Device added successfully!", {
      style: {
        background: "rgba(20, 20, 30, 0.95)",
        border: "1px solid rgba(6, 182, 212, 0.3)",
        color: "#e5e7eb",
      },
    });

    navigate("/home/devices");
  } catch (error) {
    console.error("Error:", error);
  }
};

  return (
    <div className="min-h-screen bg-background dark pb-24">
      <div className="sticky top-0 bg-[rgba(10,10,15,0.95)] backdrop-blur-xl border-b border-[rgba(139,92,246,0.3)] z-10">
        <div className="flex items-center gap-4 px-6 py-4 max-w-md mx-auto">
          <button
            onClick={() => navigate("/home/devices")}
            className="w-10 h-10 rounded-xl bg-[rgba(20,20,30,0.7)] border border-[rgba(139,92,246,0.3)] flex items-center justify-center hover:bg-[rgba(139,92,246,0.1)] transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <h1 className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Add New Device
          </h1>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto">
        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-6 border border-[rgba(139,92,246,0.3)] shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm mb-2">Device Name</label>
              <div className="relative">
                <Monitor className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={formData.deviceName}
                  onChange={(e) => setFormData({ ...formData, deviceName: e.target.value })}
                  className="w-full bg-input border border-border rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="PC-Lab-01"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Operating System</label>
              <select
                value={formData.os}
                onChange={(e) => setFormData({ ...formData, os: e.target.value })}
                className="w-full bg-input border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                required
              >
                <option value="Windows">Windows</option>
                <option value="Mac">macOS</option>
                <option value="Linux">Linux</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">IP Address</label>
              <div className="relative">
                <Wifi className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={formData.ipAddress}
                  onChange={(e) => setFormData({ ...formData, ipAddress: e.target.value })}
                  className="w-full bg-input border border-border rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                  placeholder="192.168.1.100"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-input border border-border rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Lab Building A"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.7)] transition-all mt-6"
            >
              Add Device
            </button>
          </form>
        </div>

        <div className="mt-6 bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(6,182,212,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
          <h3 className="text-sm mb-3 text-secondary">Setup Instructions</h3>
          <ol className="space-y-2 text-xs text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-secondary">1.</span>
              <span>Download and install the agent on the target device</span>
            </li>
            <li className="flex gap-2">
              <span className="text-secondary">2.</span>
              <span>Run the agent with admin privileges</span>
            </li>
            <li className="flex gap-2">
              <span className="text-secondary">3.</span>
              <span>Enter the device details above and click Add Device</span>
            </li>
            <li className="flex gap-2">
              <span className="text-secondary">4.</span>
              <span>The device will appear in your devices list</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { doc, onSnapshot, updateDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Monitor, Apple, Wifi, MapPin, Clock, Lock, Unlock } from "lucide-react";
import { toast } from "sonner";

export function DeviceDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [device, setDevice] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    const docRef = doc(db, "Devices", id);
    
    updateDoc(docRef, { lastActive: serverTimestamp() });

    const unsub = onSnapshot(docRef, (snap) => {
      if (snap.exists()) {
        setDevice({ id: snap.id, ...snap.data() });
      }
    });

    return () => unsub();
  }, [id]);

  if (!device) {
    return (
      <div className="min-h-screen bg-background dark flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const sendCommand = async (type: string) => {
    try {
      await addDoc(collection(db, "commands"), {
        deviceId: device.id,
        command: type,
        status: "pending",
        timestamp: serverTimestamp(),
      });
      toast.success(`Command sent: ${type}`, {
        style: {
          background: "rgba(20, 20, 30, 0.95)",
          border: "1px solid rgba(139, 92, 246, 0.3)",
          color: "#e5e7eb",
        },
      });
    } catch (error) {
      toast.error("Command send nahi hua!");
    }
  };

  const localStatus = device.status || "offline";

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
            Device Details
          </h1>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto">
        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-6 border border-[rgba(139,92,246,0.3)] shadow-[0_8px_32px_rgba(0,0,0,0.4)] mb-6">
          <div className="flex items-center justify-center mb-6">
            <div className={`w-24 h-24 rounded-2xl flex items-center justify-center ${
              localStatus === "online" ? "bg-gradient-to-br from-secondary to-primary shadow-[0_0_30px_rgba(6,182,212,0.6)]" :
              localStatus === "locked" ? "bg-gradient-to-br from-primary to-purple-600 shadow-[0_0_30px_rgba(139,92,246,0.6)]" :
              "bg-gradient-to-br from-gray-600 to-gray-700"
            }`}>
              {device.os === "Windows" ? (
                <Monitor className="w-12 h-12 text-white" />
              ) : (
                <Apple className="w-12 h-12 text-white" />
              )}
            </div>
          </div>

          <div className="text-center mb-6">
            <h2 className="text-2xl mb-2">{device.name}</h2>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm ${
              localStatus === "online" ? "bg-secondary/20 text-secondary" :
              localStatus === "locked" ? "bg-primary/20 text-primary" :
              "bg-gray-600/20 text-gray-400"
            }`}>
              <Wifi className="w-4 h-4" />
              {localStatus.charAt(0).toUpperCase() + localStatus.slice(1)}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.03)]">
              <div className="flex items-center gap-3">
                <Monitor className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Operating System</span>
              </div>
              <span className="text-sm">{device.os}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.03)]">
              <div className="flex items-center gap-3">
                <Wifi className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">IP Address</span>
              </div>
              <span className="text-sm font-mono">{device.ip}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.03)]">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Location</span>
              </div>
              <span className="text-sm">{device.location}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.03)]">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Last Active</span>
              </div>
              <span className="text-sm">
                {device.lastActive ? device.lastActive.toDate().toLocaleString() : "N/A"}
              </span>
            </div>
          </div>
        </div>

        {localStatus === "online" && (
          <button
            onClick={() => sendCommand("lock")}
            className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl shadow-[0_0_30px_rgba(139,92,246,0.6)] hover:shadow-[0_0_40px_rgba(139,92,246,0.8)] transition-all flex items-center justify-center gap-3 text-lg"
          >
            <Lock className="w-6 h-6" />
            Lock Device
          </button>
        )}

        {localStatus === "locked" && (
          <div className="w-full bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.3)] text-muted-foreground py-4 px-5 rounded-xl text-center text-sm">
            <Lock className="w-5 h-5 text-primary inline-block mr-2 -mt-1" />
            Device is locked. It returns to Online as soon as the user signs in on the PC.
          </div>
        )}

        {localStatus === "offline" && (
          <button
            disabled
            className="w-full bg-gray-600/20 text-gray-500 py-4 rounded-xl cursor-not-allowed text-lg"
          >
            Device Offline
          </button>
        )}
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";
import { User, Mail, Lock, Shield, Clock, LogOut, Info, Star, Mail as MailIcon, ChevronRight, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { sendPasswordResetEmail, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { toast } from "sonner";
import { auth, db } from "../../../firebase";
import { getSessionTimeout, saveSessionTimeout } from "../../hooks/useInactivityLogout";

export function Settings() {
  const navigate = useNavigate();
  const [sessionTimeout, setSessionTimeout] = useState(getSessionTimeout());
  const [userName, setUserName] = useState("");
  const userEmail = auth.currentUser?.email ?? "";

  useEffect(() => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    getDoc(doc(db, "users", uid)).then((snap) => {
      if (snap.exists()) setUserName(snap.data().fullName || "");
    });
  }, []);

  const handleSessionTimeout = (minutes: number) => {
    setSessionTimeout(minutes);
    saveSessionTimeout(minutes);
    toast.success(`Auto logout set to ${minutes} minutes of inactivity`);
  };

  const handleChangePassword = async () => {
    if (!userEmail) return;
    try {
      await sendPasswordResetEmail(auth, userEmail);
      toast.success(`Password reset link sent to ${userEmail}`);
    } catch {
      toast.error("Could not send the reset email. Try again later.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background dark pb-24">
      <div className="sticky top-0 bg-[rgba(10,10,15,0.95)] backdrop-blur-xl border-b border-[rgba(139,92,246,0.3)] z-10">
        <div className="flex items-center gap-4 px-6 py-4 max-w-md mx-auto">
          <button onClick={() => navigate("/home/profile")}
            className="w-10 h-10 rounded-xl bg-[rgba(20,20,30,0.7)] border border-[rgba(139,92,246,0.3)] flex items-center justify-center hover:bg-[rgba(139,92,246,0.1)] transition-all">
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <h1 className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Settings</h1>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto">
        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-4">
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[rgba(139,92,246,0.2)]">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.5)]">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="font-medium">{userName || "Admin"}</div>
              <div className="text-sm text-muted-foreground">{userEmail}</div>
            </div>
          </div>
          <div className="space-y-3">
            <button onClick={handleChangePassword} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <Lock className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left">Change Password (email link)</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-4">
          <h3 className="mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            Session Security
          </h3>
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-[rgba(255,255,255,0.03)]">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-5 h-5 text-secondary" />
                <div>
                  <div className="text-sm">Session Timeout</div>
                  <div className="text-xs text-muted-foreground">Auto logout after inactivity</div>
                </div>
              </div>
              <select value={sessionTimeout} onChange={(e) => handleSessionTimeout(Number(e.target.value))}
                className="w-full bg-input border border-border rounded-xl px-4 py-2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all">
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={60}>1 hour</option>
                <option value={120}>2 hours</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-4">
          <h3 className="mb-3">More</h3>
          <div className="space-y-2">
            <Link to="/home/about" className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <Info className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left">About</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
            <Link to="/home/features" className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <Star className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left">Features</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
            <Link to="/home/contact" className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <MailIcon className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left">Contact</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </div>
        </div>

        <button onClick={handleLogout}
          className="w-full bg-gradient-to-r from-destructive to-red-600 text-white py-3 rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.5)] hover:shadow-[0_0_30px_rgba(239,68,68,0.7)] transition-all flex items-center justify-center gap-2">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
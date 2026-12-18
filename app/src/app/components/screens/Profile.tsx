import { useEffect, useState } from "react";
import { auth, db } from "../../../firebase";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { User, Shield, Activity, Info, Star, Mail, ChevronRight, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router";

export function Profile() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Admin");
  const [userEmail, setUserEmail] = useState("");
  const [deviceCount, setDeviceCount] = useState(0);
  const [memberSince, setMemberSince] = useState("");

  useEffect(() => {
    const loadUserData = async () => {
      const user = auth.currentUser;
      if (!user) return;

      setUserEmail(user.email || "");

      // Firestore se user ka data lo
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserName(data.fullName || "Admin");
        if (data.createdAt) {
          const date = data.createdAt.toDate();
          setMemberSince(date.toLocaleDateString("en-US", { month: "short", year: "numeric" }));
        }
      }

      // Total devices count
      const devSnap = await getDocs(collection(db, "Devices"));
      setDeviceCount(devSnap.size);
    };

    loadUserData();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background dark px-6 py-6 pb-24">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Profile
        </h1>

        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-6 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-6">
          <div className="flex items-center gap-4 pb-5 border-b border-[rgba(139,92,246,0.2)]">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.5)]">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-xl mb-1">{userName}</h2>
              <p className="text-sm text-muted-foreground">{userEmail}</p>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Member since</span>
              <span className="text-sm">{memberSince || "2026"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total devices</span>
              <span className="text-sm">{deviceCount} devices</span>
            </div>
          </div>
        </div>

        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-6">
          <h3 className="text-sm mb-4 text-muted-foreground uppercase tracking-wide">Menu</h3>
          <div className="space-y-2">
            <Link to="/home/settings" className="flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="flex-1">Security Settings</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>

            <Link to="/home/activity" className="flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="flex-1">Activity Logs</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>

            <Link to="/home/about" className="flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                <Info className="w-5 h-5 text-white" />
              </div>
              <span className="flex-1">About</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>

            <Link to="/home/features" className="flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-cyan-600 flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="flex-1">Features</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>

            <Link to="/home/contact" className="flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(139,92,246,0.1)] transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="flex-1">Contact Support</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-gradient-to-r from-destructive to-red-600 text-white py-4 rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.5)] hover:shadow-[0_0_30px_rgba(239,68,68,0.7)] transition-all flex items-center justify-center gap-3"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
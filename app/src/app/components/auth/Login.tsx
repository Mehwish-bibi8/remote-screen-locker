import { Link, useNavigate } from "react-router";
import { Mail, Lock } from "lucide-react";
import { useState } from "react";
import logoImage from "../../../imports/logo_remote_control.png";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (err: any) {
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
  setError("Invalid email or password. Please try again.");
} else if (err.code === "auth/too-many-requests") {
  setError("Too many attempts. Please try again later.");
} else {
  setError("Login failed. Please check your credentials.");
}
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0E1A] via-[#121829] to-[#0B0E1A] dark flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.08),transparent_50%)]" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-xl border border-primary/30 mb-5 shadow-[0_0_40px_rgba(0,212,255,0.3)]">
            <img src={logoImage} alt="Remote Screen Locker" className="w-20 h-20 object-contain rounded-xl" />
          </div>
          <h1 className="text-3xl mb-2 font-bold bg-gradient-to-r from-primary via-secondary-light to-primary bg-clip-text text-transparent tracking-tight">
            Remote Screen Locker
          </h1>
          <p className="text-muted-foreground text-sm">Authorized Admin Access Only</p>
        </div>

        <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-7 border border-primary/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <form onSubmit={handleLogin} className="space-y-5">

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm mb-2 font-semibold text-foreground">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-input border border-border rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder="admin@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 font-semibold text-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-input border border-border rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-primary-dark text-primary-foreground font-bold py-3.5 rounded-xl shadow-[0_0_30px_rgba(0,212,255,0.4)] hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <p className="text-muted-foreground text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary hover:text-secondary-light transition-colors font-semibold">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
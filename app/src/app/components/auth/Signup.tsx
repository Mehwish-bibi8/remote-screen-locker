import { setDoc, doc } from "firebase/firestore";
import { db } from "../../../firebase";
import { auth } from "../../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

import { Link, useNavigate } from "react-router";
import { Mail, Lock, User } from "lucide-react";
import logoImage from "../../../imports/logo_remote_control.png";
import { useState } from "react";

export function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      console.log("SIGNUP CLICKED");

      // 🔐 CREATE USER IN FIREBASE AUTH
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      // 🗄️ SAVE USER IN FIRESTORE
      await setDoc(doc(db, "users", userCredential.user.uid), {
        fullName: formData.fullName,
        email: formData.email,
        role: "admin",
        createdAt: new Date(),
      });

      console.log("USER CREATED:", userCredential.user);

      navigate("/login");

    } catch (error: any) {
      console.error("Signup Error:", error.message);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0E1A] via-[#121829] to-[#0B0E1A] dark flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.08),transparent_50%)]" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-xl border border-primary/30 mb-5 shadow-[0_0_40px_rgba(0,212,255,0.3)]">
            <img
              src={logoImage}
              alt="Remote Screen Locker"
              className="w-20 h-20 object-contain rounded-xl"
            />
          </div>

          <h1 className="text-3xl mb-2 font-bold bg-gradient-to-r from-primary via-secondary-light to-primary bg-clip-text text-transparent tracking-tight">
            Create Account
          </h1>
          <p className="text-muted-foreground text-sm">
            Join the secure platform
          </p>
        </div>

        <div className="bg-[rgba(18,24,41,0.85)] backdrop-blur-xl rounded-2xl p-7 border border-primary/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <form onSubmit={handleSignup} className="space-y-4">

            {/* FULL NAME */}
            <div>
              <label className="block text-sm mb-2 font-semibold text-foreground">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full bg-input border border-border rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm mb-2 font-semibold text-foreground">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-input border border-border rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder="admin@example.com"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm mb-2 font-semibold text-foreground">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full bg-input border border-border rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm mb-2 font-semibold text-foreground">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full bg-input border border-border rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* TERMS */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                checked={formData.terms}
                onChange={(e) =>
                  setFormData({ ...formData, terms: e.target.checked })
                }
                className="mt-1 w-4 h-4 rounded border-border bg-input accent-primary"
                required
              />
              <label
                htmlFor="terms"
                className="text-sm text-muted-foreground"
              >
                I agree to the Terms of Service and Privacy Policy
              </label>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-primary-dark text-primary-foreground font-bold py-3.5 rounded-xl shadow-[0_0_30px_rgba(0,212,255,0.4)] hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all hover:scale-[1.02]"
            >
              Register
            </button>

          </form>
        </div>

        {/* LOGIN LINK */}
        <div className="text-center mt-6">
          <p className="text-muted-foreground text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary hover:text-secondary-light transition-colors font-semibold"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
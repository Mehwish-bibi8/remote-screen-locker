import { useState } from "react";
import { Mail, MessageSquare, Send, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../../firebase";

export function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "messages"), {
        ...formData,
        uid: auth.currentUser?.uid ?? null,
        createdAt: serverTimestamp(),
      });
      toast.success("Thanks! Your message has been saved.", {
        style: { background: "rgba(20, 20, 30, 0.95)", border: "1px solid rgba(6, 182, 212, 0.3)", color: "#e5e7eb" },
      });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error("Could not send your message. Please try again.");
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
          <h1 className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Contact Us</h1>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto">
        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-6">
          <p className="text-sm text-muted-foreground">Have a question or a suggestion? Send it below and it will be saved for the project owner to read.</p>
        </div>

        <div className="bg-[rgba(20,20,30,0.7)] backdrop-blur-xl rounded-2xl p-5 border border-[rgba(139,92,246,0.3)] shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
          <h3 className="mb-4 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-primary" />
            Send Feedback
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Name</label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-input border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your name" required />
            </div>
            <div>
              <label className="block text-sm mb-2">Email</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-input border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="your@email.com" required />
            </div>
            <div>
              <label className="block text-sm mb-2">Message</label>
              <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-input border border-border rounded-xl px-4 py-3 h-32 resize-none focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your message..." required />
            </div>
            <button type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.7)] transition-all flex items-center justify-center gap-2">
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
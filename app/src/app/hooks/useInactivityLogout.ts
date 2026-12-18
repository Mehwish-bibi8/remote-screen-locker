import { useEffect } from "react";
import { useNavigate } from "react-router";
import { signOut } from "firebase/auth";
import { toast } from "sonner";
import { auth } from "../../firebase";

const STORAGE_KEY = "sessionTimeoutMinutes";
const DEFAULT_TIMEOUT_MINUTES = 30;
const CHANGE_EVENT = "session-timeout-changed";

export function getSessionTimeout(): number {
  try {
    const value = Number(localStorage.getItem(STORAGE_KEY));
    return value > 0 ? value : DEFAULT_TIMEOUT_MINUTES;
  } catch {
    return DEFAULT_TIMEOUT_MINUTES;
  }
}

export function saveSessionTimeout(minutes: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(minutes));
  } catch {
    /* storage unavailable: the timeout simply keeps its default */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Signs the user out after the configured period of inactivity. */
export function useInactivityLogout() {
  const navigate = useNavigate();

  useEffect(() => {
    let timer: number | undefined;

    const reset = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(async () => {
        await signOut(auth);
        toast.info("Signed out due to inactivity");
        navigate("/login");
      }, getSessionTimeout() * 60 * 1000);
    };

    const activityEvents = ["mousemove", "keydown", "click", "touchstart", "scroll"];
    activityEvents.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    window.addEventListener(CHANGE_EVENT, reset);
    reset();

    return () => {
      window.clearTimeout(timer);
      activityEvents.forEach((e) => window.removeEventListener(e, reset));
      window.removeEventListener(CHANGE_EVENT, reset);
    };
  }, [navigate]);
}

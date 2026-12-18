import { useEffect, useMemo, useState } from "react";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase";
import { useDevices } from "./useDevices";

export type ActivityIcon = "lock" | "unlock" | "alert" | "check" | "offline";
export type ActivityStatus = "success" | "failed" | "pending" | "info";

export type ActivityItem = {
  id: string;
  deviceId: string;
  device: string;
  action: string;
  status: ActivityStatus;
  icon: ActivityIcon;
  time: Date;
};

type CommandDoc = { id: string; deviceId: string; command: string; status: string; time: Date };
type EventDoc = { id: string; deviceId: string; type: string; time: Date };

const toDate = (value: any): Date =>
  value && typeof value.toDate === "function" ? value.toDate() : new Date();

/**
 * Real activity feed built from two Firestore collections:
 *  - `commands`: commands sent from the app (lock / unlock) and their outcome
 *  - `activity`: events written by the Python agent (user sign-in, agent online/offline)
 */
export function useActivity(maxItems = 100) {
  const { devices } = useDevices();
  const [commands, setCommands] = useState<CommandDoc[]>([]);
  const [events, setEvents] = useState<EventDoc[]>([]);

  useEffect(() => {
    const q = query(collection(db, "commands"), orderBy("timestamp", "desc"), limit(maxItems));
    return onSnapshot(q, (snap) =>
      setCommands(
        snap.docs.map((d) => {
          const data = d.data() as any;
          return {
            id: d.id,
            deviceId: data.deviceId,
            command: data.command,
            status: data.status,
            time: toDate(data.timestamp),
          };
        })
      )
    );
  }, [maxItems]);

  useEffect(() => {
    const q = query(collection(db, "activity"), orderBy("timestamp", "desc"), limit(maxItems));
    return onSnapshot(q, (snap) =>
      setEvents(
        snap.docs.map((d) => {
          const data = d.data() as any;
          return { id: d.id, deviceId: data.deviceId, type: data.type, time: toDate(data.timestamp) };
        })
      )
    );
  }, [maxItems]);

  const items = useMemo<ActivityItem[]>(() => {
    const nameOf = (id: string) => devices.find((d) => d.id === id)?.name ?? "Unknown device";

    const fromCommands: ActivityItem[] = commands.map((c) => {
      const verb = c.command === "unlock" ? "Unlock" : "Lock";
      const icon: ActivityIcon = c.command === "unlock" ? "unlock" : "lock";
      if (c.status === "done")
        return { id: `c-${c.id}`, deviceId: c.deviceId, device: nameOf(c.deviceId), action: `${verb} command executed`, status: "success", icon, time: c.time };
      if (c.status === "failed")
        return { id: `c-${c.id}`, deviceId: c.deviceId, device: nameOf(c.deviceId), action: `${verb} command failed`, status: "failed", icon: "alert", time: c.time };
      return { id: `c-${c.id}`, deviceId: c.deviceId, device: nameOf(c.deviceId), action: `${verb} command sent`, status: "pending", icon, time: c.time };
    });

    const labels: Record<string, { action: string; icon: ActivityIcon; status: ActivityStatus }> = {
      login_detected: { action: "User signed in", icon: "check", status: "success" },
      agent_online: { action: "Agent connected", icon: "check", status: "success" },
      agent_offline: { action: "Agent disconnected", icon: "offline", status: "info" },
    };

    const fromEvents: ActivityItem[] = events
      .filter((e) => labels[e.type])
      .map((e) => ({
        id: `e-${e.id}`,
        deviceId: e.deviceId,
        device: nameOf(e.deviceId),
        ...labels[e.type],
        time: e.time,
      }));

    return [...fromCommands, ...fromEvents].sort((a, b) => b.time.getTime() - a.time.getTime());
  }, [commands, events, devices]);

  return { items, commands };
}

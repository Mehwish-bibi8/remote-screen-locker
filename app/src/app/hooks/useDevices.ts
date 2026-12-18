import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";

export type DeviceStatus = "online" | "locked" | "offline";

export type DeviceRecord = {
  id: string;
  name: string;
  os: string;
  status: DeviceStatus;
};

/** Live list of devices from Firestore. */
export function useDevices() {
  const [devices, setDevices] = useState<DeviceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "Devices"),
      (snapshot) => {
        setDevices(
          snapshot.docs.map((d) => {
            const data = d.data() as any;
            return {
              id: d.id,
              name: data.name || "Unnamed device",
              os: data.os || "",
              status: (data.status as DeviceStatus) || "offline",
            };
          })
        );
        setLoading(false);
      },
      () => setLoading(false)
    );
    return () => unsub();
  }, []);

  return { devices, loading };
}

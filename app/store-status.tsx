"use client";

import { useEffect, useState } from "react";
import { getStoreStatus } from "./opening-hours";

export function StoreStatus() {
  const [status, setStatus] = useState<ReturnType<typeof getStoreStatus> | null>(null);
  useEffect(() => {
    function refresh() { setStatus(getStoreStatus(new Date())); }
    refresh();
    const timer = window.setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, []);
  return (
    <div className={`store-status ${status ? (status.open ? "is-open" : "is-closed") : ""}`} aria-live="polite" aria-label="Estado según el horario habitual">
      <i aria-hidden="true" />
      <strong>{status?.label ?? "Horario del local"}</strong>
      {status && <small>{status.detail}</small>}
    </div>
  );
}

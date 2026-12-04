"use client";

import { useEffect, useState } from "react";
import { getStoreStatus } from "./opening-hours";
import { choose, type Locale } from "./i18n";

export function StoreStatus({ locale = "es" }: { locale?: Locale }) {
  const [status, setStatus] = useState<ReturnType<typeof getStoreStatus> | null>(null);
  useEffect(() => {
    function refresh() { setStatus(getStoreStatus(new Date(), locale)); }
    refresh();
    const timer = window.setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, [locale]);
  return (
    <div className={`store-status ${status ? (status.open ? "is-open" : "is-closed") : ""}`} aria-live="polite" aria-label={choose(locale, "Estado según el horario habitual", "Status based on regular opening hours", "Status conforme horário habitual")}>
      <i aria-hidden="true" />
      <strong>{status?.label ?? choose(locale, "Horario del local", "Opening hours", "Horário do açougue")}</strong>
      {status && <small>{status.detail}</small>}
    </div>
  );
}

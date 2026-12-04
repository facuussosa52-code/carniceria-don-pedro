"use client";

import { useEffect, useState } from "react";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
const enabled = /^G-[A-Z0-9]+$/.test(measurementId);
const key = "don-pedro-analytics-v1";
type Choice = "allow" | "deny";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

function analyticsWindow() { return window as unknown as AnalyticsWindow; }
function readChoice(): Choice | null {
  try {
    const value = localStorage.getItem(key);
    return value === "allow" || value === "deny" ? value : null;
  } catch { return null; }
}
function cleanUrl(value: string) {
  try { const url = new URL(value); return url.origin + url.pathname; } catch { return ""; }
}

export function Analytics() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const saved = readChoice();
    setChoice(saved);
    setShow(saved === null);
  }, []);

  useEffect(() => {
    if (!enabled || choice !== "allow") return;
    const w = analyticsWindow();
    w[`ga-disable-${measurementId}`] = false;
    if (!w.gtag) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function (..._args: unknown[]) { w.dataLayer!.push(arguments); };
      w.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      w.gtag("consent", "update", { analytics_storage: "granted" });
      w.gtag("js", new Date());
      w.gtag("config", measurementId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
      const script = document.createElement("script");
      script.async = true;
      script.id = "don-pedro-analytics-tag";
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
    } else {
      w.gtag("consent", "update", { analytics_storage: "granted" });
    }
    w.gtag("event", "page_view", { page_location: cleanUrl(window.location.href), page_referrer: cleanUrl(document.referrer), page_title: document.title });
    function handleClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href);
      if (url.hostname !== "wa.me" && url.hostname !== "api.whatsapp.com") return;
      w.gtag?.("event", "whatsapp_click", {
        product_category: link.dataset.analyticsCategory || "general",
        page_location: cleanUrl(window.location.href),
      });
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [choice]);

  function save(value: Choice) {
    try { localStorage.setItem(key, value); } catch { /* Site remains usable without storage. */ }
    if (value === "deny") {
      analyticsWindow()[`ga-disable-${measurementId}`] = true;
      analyticsWindow().gtag?.("consent", "update", { analytics_storage: "denied" });
    }
    setChoice(value);
    setShow(false);
  }
  if (!enabled) return null;
  return <>
    <button className="privacy-toggle" type="button" onClick={() => setShow(true)}>Preferencias de privacidad</button>
    {show && <aside className="analytics-consent" aria-label="Preferencias de estadísticas">
      <strong>¿Nos permitís medir las visitas?</strong>
      <p>Usamos Google Analytics para entender qué páginas y consultas son más útiles. Es opcional, sin segmentación publicitaria.</p>
      <div className="analytics-consent-actions">
        <button className="button" type="button" onClick={() => save("allow")}>Aceptar estadísticas</button>
        <button className="decline" type="button" onClick={() => save("deny")}>No, gracias</button>
      </div>
    </aside>}
  </>;
}

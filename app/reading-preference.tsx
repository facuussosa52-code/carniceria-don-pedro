"use client";

import { useEffect, useState } from "react";
import { choose, type Locale } from "./i18n";

const storageKey = "don-pedro-reading-size-v1";

export function ReadingPreference({ locale = "es" }: { locale?: Locale }) {
  const [large, setLarge] = useState(false);
  useEffect(() => {
    let preferred = false;
    try { preferred = localStorage.getItem(storageKey) === "large"; } catch { /* Reading mode works without storage. */ }
    setLarge(preferred);
    document.documentElement.dataset.readability = preferred ? "large" : "normal";
  }, []);
  function toggle() {
    const next = !large;
    setLarge(next);
    document.documentElement.dataset.readability = next ? "large" : "normal";
    try { localStorage.setItem(storageKey, next ? "large" : "normal"); } catch { /* Keep the current page usable. */ }
  }
  return <button className="reading-toggle" type="button" aria-pressed={large} onClick={toggle}>
    <span className="reading-icon" aria-hidden="true">Aa</span>
    {choose(locale, "Texto grande", "Larger text", "Texto maior")}
  </button>;
}

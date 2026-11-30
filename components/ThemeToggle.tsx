"use client";

import { useEffect, useState } from "react";

type Mode = "light" | "dark";

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("light");

  useEffect(() => {
    if (document.documentElement.dataset.theme === "dark") setMode("dark");
  }, []);

  const choose = (m: Mode) => {
    setMode(m);
    if (m === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      if (m === "dark") localStorage.setItem("theme", "dark");
      else localStorage.removeItem("theme");
    } catch {}
  };

  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      {(["light", "dark"] as const).map((m) => (
        <button key={m} aria-pressed={mode === m} onClick={() => choose(m)}>
          {m === "light" ? "Light" : "Dark"}
        </button>
      ))}
    </div>
  );
}

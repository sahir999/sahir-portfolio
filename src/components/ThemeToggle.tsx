"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@once-ui-system/core";
import { PfIcon } from "@/components/portfolio/PfIcon";

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [current, setCurrent] = useState("dark");

  useEffect(() => {
    setCurrent(document.documentElement.getAttribute("data-theme") || "dark");
  }, [theme]);

  const next = current === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="pf-iconbtn"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <PfIcon name={current === "dark" ? "sun" : "moon"} size={18} />
    </button>
  );
};

"use client";

import { useEffect, useState } from "react";
import { techMarquee } from "@/resources/portfolio";
import { PfIcon } from "./PfIcon";

export function TechMarquee() {
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPaused(motionPreference.matches);
    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () => motionPreference.removeEventListener("change", updatePreference);
  }, []);

  return (
    <div className={`pf-marquee${paused ? " is-paused" : " is-playing"}`} role="group" aria-label="Technologies I work with">
      <div className="pf-marquee-track">
        <div className="pf-marquee-group">
          {techMarquee.map((technology) => (
            <span className="pf-chip" key={technology.name}>
              <PfIcon name={technology.icon} size={18} /> {technology.name}
            </span>
          ))}
        </div>
        <div className="pf-marquee-group" aria-hidden="true">
          {techMarquee.map((technology) => (
            <span className="pf-chip" key={`repeat-${technology.name}`}>
              <PfIcon name={technology.icon} size={18} /> {technology.name}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="pf-marquee-control"
        aria-label={paused ? "Resume automatic technology scrolling" : "Pause automatic technology scrolling"}
        aria-pressed={paused}
        onClick={() => setPaused((current) => !current)}
      >
        {paused ? "PLAY" : "PAUSE"}
      </button>
    </div>
  );
}

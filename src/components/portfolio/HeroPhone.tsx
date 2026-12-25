"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { featuredProject, otherProjects, profile, skills } from "@/resources/portfolio";
import { PfIcon } from "./PfIcon";

type Screen = "skills" | "projects";

export function HeroPhone() {
  const [screen, setScreen] = useState<Screen>("skills");
  const [skillsPaused, setSkillsPaused] = useState(true);
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setSkillsPaused(motionPreference.matches);
    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () => motionPreference.removeEventListener("change", updatePreference);
  }, []);
  const featuredSkills = skills
    .filter((group) => ["Frontend & Mobile", "State Management", "Backend & Cloud"].includes(group.title))
    .flatMap((group) => group.items)
    .slice(0, 8);

  return (
    <section className="pf-phone" aria-label="Interactive mobile portfolio preview">
      <div className="pf-phone-frame">
        <div className="pf-phone-screen">
          <div className="pf-phone-status" aria-hidden="true">
            <span>9:41</span>
            <span className="pf-phone-status-icons">● ▮ ▰</span>
          </div>
          <div className="pf-phone-appbar">
            <span className="pf-phone-mark"><PfIcon name="mobile" size={16} /></span>
            <span>sahir<span className="pf-phone-mark-dot">.</span></span>
            <span className="pf-phone-live"><span /> Available</span>
          </div>

          <div
            className="pf-phone-content"
            key={screen}
            id="portfolio-preview-panel"
            role="tabpanel"
            aria-labelledby={`portfolio-${screen}-tab`}
          >
            {screen === "skills" ? (
              <>
                <div className="pf-phone-profile">
                  <Image src={profile.photo} alt="" width={50} height={50} />
                  <div>
                    <span className="pf-phone-kicker">MOBILE DEVELOPER</span>
                    <h2>{profile.shortName}</h2>
                    <p>Android · iOS · React Native</p>
                  </div>
                </div>
                <div className="pf-phone-intro">
                  <span>BUILDING FOR THE REAL WORLD</span>
                  <h3>Apps that feel instant, even at scale.</h3>
                  <p>From offline-first flows to live event experiences.</p>
                </div>
                <div className="pf-phone-metrics">
                  <div><strong>12</strong><span>event apps</span></div>
                  <div><strong>100K</strong><span>attendees</span></div>
                  <div><strong>800<span>ms</span></strong><span>sync speed</span></div>
                </div>
                <div className="pf-phone-skills">
                  <div className="pf-phone-section-title">
                    <span className="pf-phone-section-label">MY TOOLKIT</span>
                    <button
                      type="button"
                      className="pf-phone-skill-toggle"
                      aria-label={skillsPaused ? "Resume automatic skill scrolling" : "Pause automatic skill scrolling"}
                      aria-pressed={skillsPaused}
                      onClick={() => setSkillsPaused((paused) => !paused)}
                    >
                      {skillsPaused ? "PLAY" : "PAUSE"}
                    </button>
                  </div>
                  <div className={`pf-phone-tags${skillsPaused ? " is-paused" : " is-playing"}`}>
                    <div className="pf-phone-tags-track">
                      <div className="pf-phone-tags-group">
                        {featuredSkills.map((skill) => <span key={skill}>{skill}</span>)}
                      </div>
                      <div className="pf-phone-tags-group" aria-hidden="true">
                        {featuredSkills.map((skill) => <span key={`repeat-${skill}`}>{skill}</span>)}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="pf-phone-project-heading">
                  <span className="pf-phone-kicker">SELECTED WORK</span>
                  <h2>Made to move people.</h2>
                </div>
                <Link href={featuredProject.caseStudy} className="pf-phone-featured-project">
                  <div className="pf-phone-project-art">
                    <span className="pf-phone-project-icon"><PfIcon name="calendar" size={21} /></span>
                    <span>EVENT PLATFORM</span>
                    <strong>e2m<span>.live</span></strong>
                    <div className="pf-phone-project-bubbles" aria-hidden="true"><i /><i /><i /></div>
                  </div>
                  <div className="pf-phone-project-copy">
                    <span>FEATURED · 12 EVENT APPS</span>
                    <h3>{featuredProject.kind}</h3>
                    <p>Real-time networking, AI discovery and instant event updates.</p>
                    <span className="pf-phone-project-link">Explore case study <PfIcon name="arrowUpRight" size={14} /></span>
                  </div>
                </Link>
                <div className="pf-phone-section-title">MORE PROJECTS <span className="pf-phone-page-count">02 — 03</span></div>
                <div className="pf-phone-project-list">
                  {otherProjects.map((project) => (
                    <Link href={project.href} key={project.title} className="pf-phone-project-row">
                      <span className="pf-phone-project-mini"><PfIcon name={project.title === "Gecko" ? "sparkles" : "globe"} size={16} /></span>
                      <span><strong>{project.title}</strong><small>{project.kind}</small></span>
                      <PfIcon name="arrowUpRight" size={15} />
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="pf-phone-tabs" role="tablist" aria-label="Portfolio preview">
            <button
              type="button"
              id="portfolio-skills-tab"
              role="tab"
              aria-controls="portfolio-preview-panel"
              aria-selected={screen === "skills"}
              onClick={() => setScreen("skills")}
            >
              <PfIcon name="mobile" size={17} /> Skills
            </button>
            <button
              type="button"
              id="portfolio-projects-tab"
              role="tab"
              aria-controls="portfolio-preview-panel"
              aria-selected={screen === "projects"}
              onClick={() => setScreen("projects")}
            >
              <PfIcon name="layers" size={17} /> Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

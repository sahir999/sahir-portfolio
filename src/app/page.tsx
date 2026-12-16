import Image from "next/image";
import Link from "next/link";
import { Meta, Schema } from "@once-ui-system/core";
import { baseURL, home, person } from "@/resources";
import {
  profile,
  stats,
  heroChips,
  techMarquee,
  experience,
  skills,
  featuredProject,
  otherProjects,
  education,
  socials,
} from "@/resources/portfolio";
import { PfIcon } from "@/components/portfolio/PfIcon";
import { Reveal } from "@/components/portfolio/Reveal";
import { CountUp } from "@/components/portfolio/CountUp";
import { SpotlightCard } from "@/components/portfolio/SpotlightCard";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: "/",
    image: home.image,
    alternates: [{ hrefLang: "x-default", href: new URL("/", baseURL).toString() }],
  });
}

export default function Home() {
  return (
    <>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={home.title}
        description={home.description}
        path="/"
        image={home.image}
        author={{
          name: person.name,
          url: `${baseURL}/`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* ───────────── Hero ───────────── */}
      <section className="pf-hero" id="top">
        <div className="pf-container pf-hero-grid">
          <div>
            <Reveal>
              <span className="pf-pill">
                <PfIcon name="pin" size={16} /> {profile.location}
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1>
                <span>{profile.headline[0]}</span>
                <span className="pf-grad-text">{profile.headline[1]}</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="pf-role">
                {profile.name} <em>· {profile.role}, {profile.roleDetail}</em>
              </p>
              <p className="pf-summary">{profile.summary}</p>
            </Reveal>
            <Reveal delay={240}>
              <div className="pf-cta">
                <Link href="/#projects" className="pf-btn pf-btn-primary">
                  View my work <PfIcon name="arrowRight" size={18} />
                </Link>
                <a href={profile.cv} download className="pf-btn">
                  <PfIcon name="download" size={18} /> Download CV
                </a>
                <a href={profile.calendar} target="_blank" rel="noopener noreferrer" className="pf-btn">
                  <PfIcon name="calendar" size={18} /> Schedule a call
                </a>
              </div>
              <div className="pf-social">
                {socials.map((s) => (
                  <a key={s.name} href={s.href} aria-label={s.name} title={s.name} target="_blank" rel="noopener noreferrer">
                    <PfIcon name={s.icon} size={20} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="pf-hero-photo">
            <div className="pf-portrait-wrap">
              <div className="pf-portrait-glow" />
              <div className="pf-portrait">
                <div className="pf-portrait-inner">
                  <Image
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="(max-width: 980px) 320px, 440px"
                  />
                </div>
              </div>
              {heroChips.map((c, i) => (
                <div key={c.text} className={`pf-float f${i + 1}`}>
                  <span className="ico">
                    <PfIcon name={c.icon} size={15} />
                  </span>
                  {c.text}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="pf-container">
          <Reveal delay={120} className="pf-card pf-stats" as="div">
            {stats.map((s) => (
              <div className="pf-stat" key={s.label}>
                <div className="n">
                  <CountUp
                    value={s.value}
                    decimals={s.decimals}
                    prefix={s.prefix}
                    suffix={s.suffix}
                  />
                </div>
                <div className="l">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="pf-marquee" aria-label="Technologies I work with">
          <div className="pf-marquee-track">
            {[...techMarquee, ...techMarquee].map((t, i) => (
              <span className="pf-chip" key={`${t.name}-${i}`} aria-hidden={i >= techMarquee.length}>
                <PfIcon name={t.icon} size={18} /> {t.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── About ───────────── */}
      <section className="pf-section" id="about">
        <div className="pf-container pf-about-grid">
          <Reveal className="pf-about-copy">
            <span className="pf-eyebrow">About</span>
            <h2 className="pf-h2">
              Cross-platform apps, built for <span className="pf-grad-text">real-time scale</span>.
            </h2>
            <p>
              I build and maintain React Native apps for Android and iOS, from reusable component
              architecture and API layers to push notifications, offline sync and store releases.
              Most of my work is on enterprise event apps, where thousands of people open the same
              app at the same moment and everything has to feel instant.
            </p>
            <p>
              I care about the details that make an app feel solid: fast loading, resilient
              networking with token refresh and retries, and data that stays fresh without the user
              pulling to refresh.
            </p>
            <div className="pf-facts">
              <div className="pf-fact">
                <PfIcon name="pin" size={20} /> {profile.location}
              </div>
              <div className="pf-fact">
                <PfIcon name="language" size={20} /> {profile.languages.join(" · ")}
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={120}>
              <div className="pf-edu-label">Education &amp; training</div>
            </Reveal>
            <div className="pf-edu">
              {education.map((e, i) => (
                <Reveal key={e.title} delay={i * 100}>
                  <SpotlightCard className="pf-edu-card">
                    <span className="ico">
                      <PfIcon name={e.icon} size={22} />
                    </span>
                    <div>
                      <h3>{e.title}</h3>
                      <div className="place">{e.place}</div>
                      <div className="meta">{e.meta}</div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Experience ───────────── */}
      <section className="pf-section" id="experience">
        <div className="pf-container">
          <Reveal className="pf-section-head">
            <span className="pf-eyebrow">Experience</span>
            <h2 className="pf-h2">Where I&apos;ve been building.</h2>
          </Reveal>
          <div className="pf-timeline">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 100} className="pf-job">
                <SpotlightCard className="pf-job-card">
                  <div className="pf-job-top">
                    <div>
                      <h3>{job.role}</h3>
                      <div className="co">{job.company}</div>
                    </div>
                    <div className="when">
                      <strong>{job.period}</strong>
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <ul className="pf-points">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="pf-tags">
                    {job.tags.map((t) => (
                      <span className="pf-chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Projects ───────────── */}
      <section className="pf-section" id="projects">
        <div className="pf-container">
          <Reveal className="pf-section-head">
            <span className="pf-eyebrow">Selected work</span>
            <h2 className="pf-h2">Projects I&apos;m proud of.</h2>
          </Reveal>

          <Reveal>
            <SpotlightCard className="pf-featured">
              <div className="pf-featured-head">
                <div>
                  <span className="pf-badge">
                    <PfIcon name="sparkles" size={14} /> Featured
                  </span>
                  <h3>{featuredProject.name}</h3>
                  <div className="kind">{featuredProject.kind}</div>
                </div>
              </div>
              <p className="sum">{featuredProject.summary}</p>

              <div className="pf-feature-grid">
                {featuredProject.features.map((f) => (
                  <div className="pf-feature" key={f.title}>
                    <span className="ico">
                      <PfIcon name={f.icon} size={20} />
                    </span>
                    <h4>{f.title}</h4>
                    <p>{f.text}</p>
                  </div>
                ))}
              </div>

              <div className="pf-stack">{featuredProject.stack}</div>
              <div className="pf-featured-foot">
                <Link href={featuredProject.caseStudy} className="pf-btn pf-btn-primary pf-btn-sm">
                  Read case study <PfIcon name="arrowRight" size={16} />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>

          <div className="pf-proj-grid">
            {otherProjects.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <SpotlightCard href={p.href} className="pf-proj">
                  <div className="pf-proj-top">
                    <span className="year">{p.year}</span>
                    <span className="arrow">
                      <PfIcon name="arrowUpRight" size={18} />
                    </span>
                  </div>
                  <h3>{p.title}</h3>
                  <div className="kind">{p.kind}</div>
                  <p>{p.summary}</p>
                  <div className="pf-tags">
                    {p.tags.map((t) => (
                      <span className="pf-chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Skills ───────────── */}
      <section className="pf-section" id="skills">
        <div className="pf-container">
          <Reveal className="pf-section-head">
            <span className="pf-eyebrow">Skills</span>
            <h2 className="pf-h2">The toolbox.</h2>
            <p className="pf-lead">
              Languages, frameworks and platforms I use day to day to ship and maintain production
              apps.
            </p>
          </Reveal>
          <div className="pf-bento">
            {skills.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 70} className={s.wide ? "wide" : ""}>
                <SpotlightCard className={`pf-skill ${s.wide ? "wide" : ""}`} style={{ height: "100%" }}>
                  <div className="head">
                    <span className="ico">
                      <PfIcon name={s.icon} size={19} />
                    </span>
                    <h3>{s.title}</h3>
                  </div>
                  <div className="pf-tags">
                    {s.items.map((t) => (
                      <span className="pf-chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Contact ───────────── */}
      <section className="pf-section" id="contact">
        <div className="pf-container">
          <Reveal>
            <SpotlightCard className="pf-contact">
              <span className="pf-eyebrow">Contact</span>
              <h2>
                Let&apos;s build something <span className="pf-grad-text">great together</span>.
              </h2>
              <p>
                Open to React Native and mobile opportunities. Tell me about your app, or book a
                quick call.
              </p>
              <div className="pf-cta">
                <a href={`mailto:${profile.email}`} className="pf-btn pf-btn-primary">
                  <PfIcon name="email" size={18} /> Say hello
                </a>
                <a href={profile.calendar} target="_blank" rel="noopener noreferrer" className="pf-btn">
                  <PfIcon name="calendar" size={18} /> Schedule a call
                </a>
                <a href={profile.cv} download className="pf-btn">
                  <PfIcon name="download" size={18} /> Download CV
                </a>
              </div>
              <a className="pf-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <div className="pf-social">
                {socials.map((s) => (
                  <a key={s.name} href={s.href} aria-label={s.name} title={s.name} target="_blank" rel="noopener noreferrer">
                    <PfIcon name={s.icon} size={20} />
                  </a>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>
    </>
  );
}

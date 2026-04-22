import Image from "next/image";

import {
  ArrowUpRightIcon,
  CloudIcon,
  CodeIcon,
  GitHubIcon,
  InterfaceIcon,
  LeadershipIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  PinIcon
} from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  heroPillars,
  clientMarks,
  credentials,
  experience,
  featuredProject,
  heroStats,
  impactMetrics,
  personalProfile,
  recruiterChecklist,
  services,
  skillGroups,
  technologyMarks
} from "@/data/site-content";
import { HeroArtwork, LogoCollection } from "@/components/site-visuals";

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

function SectionIntro({ eyebrow, title, description }: SectionIntroProps) {
  return (
    <div className="section-intro">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function ServiceIcon({ icon }: { icon: (typeof services)[number]["icon"] }) {
  if (icon === "interface") {
    return <InterfaceIcon className="service-icon" />;
  }

  if (icon === "code") {
    return <CodeIcon className="service-icon" />;
  }

  if (icon === "cloud") {
    return <CloudIcon className="service-icon" />;
  }

  return <LeadershipIcon className="service-icon" />;
}

export function HomePage() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="topbar">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <Image
              alt="Erick Alonso"
              className="brand-image"
              height={439}
              src="/images/profile/erick-alonso-angular.png"
              width={439}
            />
          </span>
          <span className="brand-copy">
            <strong>alonsoalcuadrado.com</strong>
            <span>Senior Full-Stack Developer</span>
          </span>
        </a>

        <div className="topbar-actions">
          <nav className="topnav" aria-label="Primary">
            <a href="#services">Services</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <section className="hero-panel" id="top">
        <div className="hero-copy">
          <span className="hero-kicker">Recruiter-first personal platform</span>

          <h1>{personalProfile.shortName}</h1>

          <div className="hero-intro">
            <p className="hero-lead">{personalProfile.headline}</p>

            <div className="hero-pillar-list" aria-label="Core strengths">
              {heroPillars.map((pillar) => (
                <span className="hero-pillar" key={pillar}>
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          <p className="hero-summary">{personalProfile.summary}</p>
          <p className="hero-supporting">{personalProfile.supportingCopy}</p>

          <div className="hero-actions">
            <a className="primary-button" href={`mailto:${personalProfile.email}`}>
              Let&apos;s Talk
              <ArrowUpRightIcon className="button-icon" />
            </a>
            <a className="secondary-button" href="#experience">
              Explore Experience
            </a>
          </div>

          <div className="signal-grid">
            {heroStats.map((stat) => (
              <article className="signal-card" key={stat.label}>
                <span className="signal-value">{stat.value}</span>
                <h2>{stat.label}</h2>
                <p>{stat.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="hero-sidebar">
          <div className="identity-card">
            <div className="identity-heading">
              <div className="identity-portrait-wrap">
                <Image
                  alt="Portrait of Erick Alonso"
                  className="identity-portrait"
                  height={439}
                  priority
                  src="/images/profile/erick-alonso-angular.png"
                  width={439}
                />
              </div>
              <div>
                <p className="identity-role">{personalProfile.role}</p>
                <h2>{personalProfile.name}</h2>
              </div>
            </div>

            <ul className="identity-list">
              <li>
                <PinIcon className="identity-icon" />
                <span>{personalProfile.location}</span>
              </li>
              <li>
                <PhoneIcon className="identity-icon" />
                <span>{personalProfile.phone}</span>
              </li>
              <li>
                <MailIcon className="identity-icon" />
                <span>{personalProfile.email}</span>
              </li>
            </ul>

            <div className="profile-tags">
              {personalProfile.recruiterFocus.map((focus) => (
                <span className="profile-tag" key={focus}>
                  {focus}
                </span>
              ))}
            </div>

            <div className="profile-links">
              <a href="https://linkedin.com/in/alonsoalcuadrado" rel="noreferrer" target="_blank">
                <LinkedInIcon className="profile-link-icon" />
                LinkedIn
              </a>
              <a href="https://github.com/alonsoalcuadrado" rel="noreferrer" target="_blank">
                <GitHubIcon className="profile-link-icon" />
                GitHub
              </a>
            </div>
          </div>

          <HeroArtwork />

          <div className="quick-scan">
            <span className="panel-eyebrow">Why recruiters stop scrolling</span>
            <ul>
              {recruiterChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="logo-stage">
        <LogoCollection
          eyebrow="Selected clients"
          title="Experience shaped inside recognizable teams and high-pressure environments."
          description="A more visual snapshot of the companies and product contexts behind the engineering work."
          marks={clientMarks}
        />
        <LogoCollection
          eyebrow="Core toolkit"
          title="Modern engineering stack with strong frontend taste and backend depth."
          description="These are the technologies most closely associated with Erick's product, platform, and cloud delivery work."
          marks={technologyMarks}
        />
      </section>

      <section className="content-section" id="services">
        <SectionIntro
          eyebrow="Services"
          title="What I can help companies ship faster and better."
          description="This site is designed to help hiring managers and recruiters understand value quickly: product execution, architecture depth, backend capability, and delivery leadership."
        />

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-heading">
                <ServiceIcon icon={service.icon} />
                <h3>{service.title}</h3>
              </div>
              <p>{service.description}</p>
              <ul>
                {service.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section impact-section">
        <SectionIntro
          eyebrow="Impact"
          title="Numbers that make the story easier to trust."
          description="Across airlines, retail, fintech, and enterprise delivery, the pattern is consistent: improve performance, reduce friction, and leave systems easier to scale."
        />

        <div className="impact-grid">
          {impactMetrics.map((metric) => (
            <article className="impact-card" key={metric.label}>
              <span>{metric.value}</span>
              <h3>{metric.label}</h3>
              <p>{metric.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="experience">
        <SectionIntro
          eyebrow="Experience"
          title="A career shaped by enterprise systems, frontend depth, and technical ownership."
          description="The timeline below highlights the environments, outcomes, and technologies behind Erick&apos;s work so recruiters can assess fit in one pass."
        />

        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-card" key={`${item.company}-${item.period}`}>
              <div className="timeline-header">
                <div>
                  <span className="timeline-company">{item.company}</span>
                  <h3>{item.role}</h3>
                </div>
                <div className="timeline-meta">
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
              </div>

              <p className="timeline-summary">{item.summary}</p>

              {item.clients ? <p className="timeline-clients">Client footprint: {item.clients}</p> : null}

              <ul className="timeline-points">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <div className="stack-pills">
                {item.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section split-layout">
        <div className="feature-card">
          <SectionIntro
            eyebrow="Featured Project"
            title={`${featuredProject.title} - ${featuredProject.category}`}
            description={featuredProject.summary}
          />

          <ul className="feature-list">
            {featuredProject.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </div>

        <div className="credentials-card">
          <SectionIntro
            eyebrow="Credentials"
            title="Certifications and academic foundation."
            description="A strong engineering base grounded in automation, embedded systems, frontend specialization, and continuing cloud growth."
          />

          <div className="credential-list">
            {credentials.map((credential) => (
              <article className="credential-item" key={credential.title}>
                <h3>{credential.title}</h3>
                <p>{credential.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="stack">
        <SectionIntro
          eyebrow="Stack"
          title="Technology coverage that spans product, platform, and release workflows."
          description="From polished interfaces to backend APIs and cloud release pipelines, the stack is broad enough for ownership and deep enough for senior-level execution."
        />

        <div className="stack-grid">
          {skillGroups.map((group) => (
            <article className="stack-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="stack-chip-group">
                {group.items.map((item) => (
                  <span className="stack-chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section contact-section" id="contact">
        <div className="contact-panel">
          <div className="contact-copy">
            <span className="section-eyebrow">Contact</span>
            <h2>Looking for a senior engineer who can execute, architect, and lead?</h2>
            <p>
              This first version of the site is intentionally built to expose the most relevant hiring
              information fast. The next iterations can expand into case studies, testimonials, a blog,
              and a Python-powered backend for contact workflows or content management.
            </p>
          </div>

          <div className="contact-actions">
            <a className="primary-button" href={`mailto:${personalProfile.email}`}>
              Start a Conversation
              <ArrowUpRightIcon className="button-icon" />
            </a>
            <a
              className="secondary-button"
              href="https://linkedin.com/in/alonsoalcuadrado"
              rel="noreferrer"
              target="_blank"
            >
              View LinkedIn
            </a>
          </div>

          <div className="contact-links">
            {personalProfile.links.map((link) => (
              <a
                className="contact-link"
                href={link.href}
                key={link.label}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                target={link.href.startsWith("http") ? "_blank" : undefined}
              >
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

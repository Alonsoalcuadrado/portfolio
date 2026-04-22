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
import { LocaleSwitcher } from "@/components/locale-switcher";
import { HeroArtwork, LogoCollection } from "@/components/site-visuals";
import { ThemeToggle } from "@/components/theme-toggle";
import { getSiteContent } from "@/data/site-content";
import type { Locale } from "@/i18n/config";

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type ServiceIconType = "interface" | "code" | "cloud" | "leadership";

function SectionIntro({ eyebrow, title, description }: SectionIntroProps) {
  return (
    <div className="section-intro">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function ServiceIcon({ icon }: { icon: ServiceIconType }) {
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

type HomePageProps = {
  locale: Locale;
};

export function HomePage({ locale }: HomePageProps) {
  const content = getSiteContent(locale);
  const {
    clientMarks,
    credentials,
    experience,
    featuredProject,
    heroPillars,
    heroStats,
    impactMetrics,
    personalProfile,
    recruiterChecklist,
    services,
    skillGroups,
    technologyMarks,
    ui
  } = content;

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
            <strong>{ui.brand.title}</strong>
            <span>{ui.brand.subtitle}</span>
          </span>
        </a>

        <div className="topbar-actions">
          <nav aria-label={ui.aria.primaryNavigation} className="topnav">
            <a href="#services">{ui.navigation.services}</a>
            <a href="#experience">{ui.navigation.experience}</a>
            <a href="#stack">{ui.navigation.stack}</a>
            <a href="#contact">{ui.navigation.contact}</a>
          </nav>
          <div className="topbar-controls">
            <LocaleSwitcher currentLocale={locale} label={ui.localeSwitcher.navLabel} />
            <ThemeToggle labels={ui.themeToggle} />
          </div>
        </div>
      </header>

      <section className="hero-panel" id="top">
        <div className="hero-copy">
          <span className="hero-kicker">{ui.hero.kicker}</span>

          <h1>{personalProfile.shortName}</h1>

          <div className="hero-intro">
            <p className="hero-lead">{personalProfile.headline}</p>

            <div className="hero-pillar-list" aria-label={ui.aria.coreStrengths}>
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
              {ui.hero.primaryAction}
              <ArrowUpRightIcon className="button-icon" />
            </a>
            <a className="secondary-button" href="#experience">
              {ui.hero.secondaryAction}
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
                {ui.labels.linkedIn}
              </a>
              <a href="https://github.com/alonsoalcuadrado" rel="noreferrer" target="_blank">
                <GitHubIcon className="profile-link-icon" />
                {ui.labels.github}
              </a>
            </div>
          </div>

          <HeroArtwork chips={ui.hero.artworkChips} labels={ui.hero.artworkLabels} />

          <div className="quick-scan">
            <span className="panel-eyebrow">{ui.hero.quickScanEyebrow}</span>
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
          description={ui.logoCollections.clients.description}
          eyebrow={ui.logoCollections.clients.eyebrow}
          marks={clientMarks}
          title={ui.logoCollections.clients.title}
        />
        <LogoCollection
          description={ui.logoCollections.technologies.description}
          eyebrow={ui.logoCollections.technologies.eyebrow}
          marks={technologyMarks}
          title={ui.logoCollections.technologies.title}
        />
      </section>

      <section className="content-section" id="services">
        <SectionIntro
          description={ui.servicesSection.description}
          eyebrow={ui.servicesSection.eyebrow}
          title={ui.servicesSection.title}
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
          description={ui.impactSection.description}
          eyebrow={ui.impactSection.eyebrow}
          title={ui.impactSection.title}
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
          description={ui.experienceSection.description}
          eyebrow={ui.experienceSection.eyebrow}
          title={ui.experienceSection.title}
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

              {item.clients ? (
                <p className="timeline-clients">
                  {ui.labels.clientFootprint}: {item.clients}
                </p>
              ) : null}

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
            description={featuredProject.summary}
            eyebrow={ui.featuredProjectSection.eyebrow}
            title={`${featuredProject.title} - ${featuredProject.category}`}
          />

          <ul className="feature-list">
            {featuredProject.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </div>

        <div className="credentials-card">
          <SectionIntro
            description={ui.credentialsSection.description}
            eyebrow={ui.credentialsSection.eyebrow}
            title={ui.credentialsSection.title}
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
          description={ui.stackSection.description}
          eyebrow={ui.stackSection.eyebrow}
          title={ui.stackSection.title}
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
            <span className="section-eyebrow">{ui.contactSection.eyebrow}</span>
            <h2>{ui.contactSection.title}</h2>
            <p>{ui.contactSection.description}</p>
          </div>

          <div className="contact-actions">
            <a className="primary-button" href={`mailto:${personalProfile.email}`}>
              {ui.contactSection.primaryAction}
              <ArrowUpRightIcon className="button-icon" />
            </a>
            <a
              className="secondary-button"
              href="https://linkedin.com/in/alonsoalcuadrado"
              rel="noreferrer"
              target="_blank"
            >
              {ui.contactSection.secondaryAction}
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

      <footer className="site-footer">
        <div className="footer-copy">
          <a className="footer-brand" href="#top">
            <span className="footer-brand-title">{ui.brand.title}</span>
            <span className="footer-brand-subtitle">{ui.brand.subtitle}</span>
          </a>
          <p>{ui.footer.note}</p>
          <p>{ui.footer.secondaryNote}</p>
        </div>

        <div className="footer-actions">
          <LocaleSwitcher
            currentLocale={locale}
            label={ui.localeSwitcher.footerLabel}
            variant="footer"
          />
        </div>
      </footer>
    </main>
  );
}

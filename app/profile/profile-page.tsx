"use client";

import { useState, useEffect } from "react";
import { useTheme, type Theme } from "../contexts/ThemeContext";

function PingLogo({ large = false }: { large?: boolean }) {
  return (
    <div className={large ? "logo-mark logo-mark-large" : "logo-mark"} aria-label="PingOwner logo">
      <svg viewBox="0 0 48 56" role="img" aria-hidden="true">
        <path
          d="M26.8 3.5c10.7 1.7 17.7 9.9 17.7 20.2 0 9.2-5.6 16.7-13.5 19.5l-1.9-8.1c4.1-1.9 6.9-6 6.9-10.9 0-6.1-4.1-10.8-10.1-12.1z"
          fill="currentColor"
        />
        <path
          d="M17.9 7.8c-5.7 3.4-9.3 9.7-9.3 16.5 0 6.5 3.2 12.1 8.1 15.5l-4.8 7.5C4.6 42.3.7 34 .7 24.6.7 13.2 7.1 3.4 16.7.1z"
          fill="currentColor"
        />
        <path d="M20.8 35.2l9.4 17.7 6.7-11.7-11.8-6z" fill="currentColor" />
      </svg>
    </div>
  );
}

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <span className="verified-check" aria-label="Verified">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m7 12 3.2 3.2L17.5 8" />
      </svg>
    </span>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9S14.5 19.5 12 21c-2.5-1.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z" />
    </svg>
  );
}

function ArrowUpRight() {
  return <span className="external-arrow">↗</span>;
}

function ChevronRight() {
  return (
    <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.3 10.8 7.4-4.3M8.3 13.2l7.4 4.3" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render during SSR to avoid hydration issues
  if (!mounted) {
    return (
      <div className="theme-selector">
        <button className="theme-option active">Original</button>
        <button className="theme-option">Glassy</button>
        <button className="theme-option">Morphism</button>
        <button className="theme-option">Neomorphism</button>
      </div>
    );
  }

  return (
    <div className="theme-selector">
      <button
        className={`theme-option ${theme === "original" ? "active" : ""}`}
        onClick={() => setTheme("original")}
        aria-label="Switch to Original theme"
      >
        Original
      </button>
      <button
        className={`theme-option ${theme === "glassy" ? "active" : ""}`}
        onClick={() => setTheme("glassy")}
        aria-label="Switch to Glassy theme"
      >
        Glassy
      </button>
      <button
        className={`theme-option ${theme === "morphism" ? "active" : ""}`}
        onClick={() => setTheme("morphism")}
        aria-label="Switch to Morphism theme"
      >
        Morphism
      </button>
      <button
        className={`theme-option ${theme === "neomorphism" ? "active" : ""}`}
        onClick={() => setTheme("neomorphism")}
        aria-label="Switch to Neomorphism theme"
      >
        Neomorphism
      </button>
    </div>
  );
}

function LinkCard({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  return (
    <a className="link-card" href="#" onClick={(e) => e.preventDefault()}>
      <span className="link-icon">
        <GlobeIcon />
      </span>
      <span className="link-copy">
        <strong>
          {title} <ArrowUpRight />
        </strong>
        <small>{url}</small>
      </span>
      <ChevronRight />
    </a>
  );
}

function VerifiedAccount({
  title,
  url,
  icon,
}: {
  title: string;
  url: string;
  icon: "linkedin" | "github";
}) {
  return (
    <a className="verified-card" href="#" onClick={(e) => e.preventDefault()}>
      <span className="account-icon">
        {icon === "linkedin" ? <BriefcaseIcon /> : <CodeIcon />}
      </span>
      <span className="account-copy">
        <strong>{title}</strong>
        <small>{url}</small>
      </span>
      <CheckIcon />
    </a>
  );
}

export default function ProfilePage() {
  const [showMore, setShowMore] = useState(false);

  const shareProfile = async () => {
    const url = window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: "Zohaib Irshad | PingOwner",
        text: "Zohaib Irshad - MERN Stack and Devops Expertise",
        url,
      });
      return;
    }

    await navigator.clipboard?.writeText(url);
    alert("Profile link copied.");
  };

  return (
    <main>
      <header className="navbar">
        <div className="nav-inner">
          <a href="/profile" className="brand">
            <PingLogo />
            <span>PingOwner</span>
          </a>

          <nav>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#how-it-works">How it Works</a>
            <a href="#stickers">Buy Stickers</a>
            <ThemeSelector />
            <a href="#login" className="login-button">Login</a>
          </nav>
        </div>
      </header>

      <div className="page-shell">
        <section className="profile-card">
          <div className="profile-banner">
            <div className="banner-glow" />
          </div>

          <div className="profile-body">
            <div className="avatar-wrap">
              <div className="avatar-placeholder">ZI</div>
              <CheckIcon />
            </div>

            <h1>Zohaib Irshad</h1>
            <p className="headline">MERN Stack and Devops Expertise</p>

            <div className="location">
              <LocationIcon />
              <span>Islamabad, Pakistan</span>
            </div>

            <div className="role-icons">
              <BriefcaseIcon />
              <CodeIcon />
            </div>

            <p className="job-title">Software and Cloud Engineer</p>

            {showMore && (
              <div className="expanded-copy">
                <p>
                  Building modern web applications and cloud-native solutions.
                </p>
              </div>
            )}

            <button className="show-more" onClick={() => setShowMore((v) => !v)}>
              {showMore ? "Show less" : "Show more"}
            </button>

            <div className="profile-actions">
              <button className="outline-button" onClick={shareProfile}>
                <ShareIcon />
                Share
              </button>
              <button
                className="outline-button"
                onClick={() => window.open("mailto:", "_self")}
              >
                <MailIcon />
                Contact
              </button>
            </div>
          </div>
        </section>

        <section className="content-card">
          <h2>Links</h2>
          <div className="link-list">
            <LinkCard
              title="Portfolio"
              url="portfolio-dev-gamma-one.vercel.app"
            />
            <LinkCard
              title="My NPM Profile"
              url="www.npmjs.com/~developerzohaib"
            />
            <LinkCard
              title="Resume"
              url="portfolio-dev-gamma-one.vercel.app/Resume.pdf"
            />
          </div>
        </section>

        <section className="content-card">
          <h2>Verified Accounts</h2>
          <div className="verified-grid">
            <VerifiedAccount
              title="LinkedIn"
              url="linkedin.com/in/developerzohaib"
              icon="linkedin"
            />
            <VerifiedAccount
              title="GitHub"
              url="github.com/developerzohaib786"
              icon="github"
            />
          </div>
        </section>

        <section className="content-card interests-card">
          <h2>Interests</h2>
          <div className="interest-list">
            <span>Cloud Computing</span>
            <span>DevOps</span>
            <span>blockchain</span>
          </div>
        </section>
      </div>

      <div className="ad-space" aria-hidden="true" />

      <footer className="footer">
        <PingLogo large />
        <div className="footer-brand">PingOwner</div>

        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#support">Contact Support</a>
          <a href="#faq">FAQ</a>
        </div>

        <p>© 2026 PingOwner Protection Systems. All rights reserved.</p>
      </footer>
    </main>
  );
}

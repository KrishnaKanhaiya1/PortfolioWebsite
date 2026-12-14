import { ArrowDown, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';
import HeroRouteMap from './HeroRouteMap';

export default function Hero({ onCopyEmail, emailCopied, onNavigateStop }) {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-name-row">
            <span className="origin-beacon" aria-hidden="true" />
            <span>
              {PROFILE.name} · {PROFILE.availability}
            </span>
          </div>

          <h1 className="hero-headline">{PROFILE.headline}</h1>

          <p className="hero-proof">{PROFILE.proofLine}</p>

          <div className="hero-primary-actions">
            <a href="#route-view" className="btn btn-primary">
              See my work
              <ArrowDown size={16} />
            </a>

            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <FileText size={16} />
              Resume
            </a>
          </div>

          <div className="hero-secondary-links">
            <button
              type="button"
              onClick={onCopyEmail}
              className="secondary-link"
              title="Copy email address"
            >
              {emailCopied ? <Check size={14} /> : <Copy size={14} />}
              <span>{emailCopied ? 'Copied email' : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-link"
            >
              <GitHubIcon size={14} />
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-link"
            >
              <LinkedInIcon size={14} />
              <span>LinkedIn</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <HeroRouteMap onNavigateStop={onNavigateStop} />
      </div>
    </section>
  );
}

import { ArrowDown, ArrowUpRight, Copy, Check, FileText } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { PROFILE, HERO_STATS } from '../data/portfolio';

export default function Hero({ onCopyEmail, emailCopied }) {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  return (
    <section id="top" className="hero-surface">
      <div className="container hero-inner">
        <div className="status-pill">
          <span className="live-dot-wrap" aria-hidden="true">
            <span className="live-dot-ping" />
            <span className="live-dot" />
          </span>
          <span>{PROFILE.availability}</span>
        </div>

        <h1 className="hero-headline">
          Full-Stack Product Developer building fast, polished web &amp; AI products.
        </h1>

        <p className="hero-sub">
          I build and ship complete products across React, Next.js, TypeScript, Node.js, PostgreSQL,
          and Gemini AI. B.Tech CSE at CUSAT Kochi (8.938 CGPA), Software Engineering Intern at
          Edu-Learning Spaze, and 2× national hackathon winner.
        </p>

        <div className="hero-actions">
          <a href="#products" className="btn btn-primary">
            Explore Shipped Products
            <ArrowDown size={15} />
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="btn btn-secondary"
            aria-label="Copy email address"
          >
            {emailCopied ? <Check size={15} /> : <Copy size={15} />}
            {emailCopied ? 'Email Copied' : PROFILE.email}
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GitHubIcon size={15} />
            GitHub
            <ArrowUpRight size={14} />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <LinkedInIcon size={15} />
            LinkedIn
            <ArrowUpRight size={14} />
          </a>

          <a
            href={resumeHref}
            download={PROFILE.resumeDownloadName}
            className="btn btn-ghost"
          >
            <FileText size={15} />
            Resume
          </a>
        </div>

        <div className="hero-stats" aria-label="Verified engineering metrics">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <span className="hero-stat-val tabular-nums">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

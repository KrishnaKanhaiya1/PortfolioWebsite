import { Copy, Check, Mail, FileText, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ContactFooter({ onCopyEmail, emailCopied }) {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  return (
    <footer id="contact" className="contact-block">
      <div className="container">
        <div className="contact-panel">
          <div>
            <p className="section-eyebrow">Direct Contact</p>
            <h2 className="contact-heading">
              Open to freelance sprints, internships &amp; product builds.
            </h2>
            <p className="contact-copy">
              Based in Kochi, India — ready to ship fast across frontend UI craft, backend APIs,
              PostgreSQL, and AI workflows.
            </p>
          </div>

          <div className="contact-actions">
            <button type="button" onClick={onCopyEmail} className="btn btn-primary">
              {emailCopied ? <Check size={15} /> : <Copy size={15} />}
              {emailCopied ? 'Copied Email!' : PROFILE.email}
            </button>

            <a href={`mailto:${PROFILE.email}`} className="btn btn-secondary">
              <Mail size={15} />
              Send Email
              <ArrowUpRight size={14} />
            </a>

            <a
              href={resumeHref}
              download={PROFILE.resumeDownloadName}
              className="btn btn-secondary"
            >
              <FileText size={15} />
              Resume PDF
            </a>
          </div>
        </div>

        <div className="footer-bar">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name} · Kochi, India
          </span>

          <div className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode
            </a>
            <a href={PROFILE.codeforces} target="_blank" rel="noopener noreferrer">
              Codeforces
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

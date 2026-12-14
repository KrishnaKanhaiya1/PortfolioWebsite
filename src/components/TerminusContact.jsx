import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function TerminusContact({ onCopyEmail, emailCopied }) {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  return (
    <footer id="contact" className="terminus-section">
      <div className="container">
        <div className="terminus-layout">
          <div>
            <div className="terminus-stop">
              <span className="origin-beacon" aria-hidden="true" />
              <span>Final Stop · Next destination: your team</span>
            </div>
            <h2 className="terminus-title">
              Ready to build fast, thoughtful products in Kochi or remotely.
            </h2>
            <p className="terminus-copy">
              Available for full-stack product developer internships and freelance sprints. Reach
              out directly and I&apos;ll reply promptly.
            </p>
          </div>

          <div className="terminus-actions">
            <div className="terminus-btn-group">
              <button type="button" onClick={onCopyEmail} className="btn btn-primary">
                {emailCopied ? <Check size={15} /> : <Copy size={15} />}
                <span>{emailCopied ? 'Email Copied' : PROFILE.email}</span>
              </button>

              <a href={`mailto:${PROFILE.email}`} className="btn btn-secondary">
                <Mail size={15} />
                <span>Send email</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FileText size={15} />
                <span>Resume</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="terminus-socials">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={14} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <a href={PROFILE.leetcode} target="_blank" rel="noopener noreferrer">
                LeetCode <ArrowUpRight size={14} />
              </a>
              <a href={PROFILE.codeforces} target="_blank" rel="noopener noreferrer">
                Codeforces <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-legal">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>Kochi, Kerala · Built with React &amp; Vite</span>
        </div>
      </div>
    </footer>
  );
}

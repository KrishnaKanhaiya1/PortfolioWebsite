import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, FileText, Search, Sparkles, Volume2 } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { isSoundEnabled, setSoundEnabled, playTick } from '../utils/sound';

export default function CommandPalette({
  onClose,
  onCopyEmail,
  emailCopied,
  onOpenBrief,
  onCopySummary,
  onOpenCaseStudy,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;
  const soundOn = isSoundEnabled();

  const items = useMemo(() => {
    const actions = [
      {
        id: 'open-brief',
        label: 'Open 10-Second Evaluator Brief',
        hint: 'Brief',
        icon: Sparkles,
        run: () => {
          onClose();
          onOpenBrief();
        },
      },
      {
        id: 'copy-summary',
        label: 'Copy 5-Line Summary for Slack / WhatsApp',
        hint: 'Clipboard',
        icon: Copy,
        run: () => {
          onCopySummary();
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: emailCopied ? 'Email copied to clipboard' : `Copy email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: emailCopied ? Check : Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'open-resume',
        label: 'Open Resume (PDF)',
        hint: 'Document',
        icon: FileText,
        run: () => {
          window.open(resumeHref, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'toggle-sound',
        label: soundOn ? 'Turn UI Sound Effects Off' : 'Turn UI Sound Effects On',
        hint: soundOn ? 'On' : 'Off',
        icon: Volume2,
        run: () => {
          const next = !soundOn;
          setSoundEnabled(next);
          if (next) playTick();
          onClose();
        },
      },
    ];

    const projectJumps = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `${p.index} ${p.name} — ${p.category}`,
      hint: 'Studio',
      icon: ArrowDown,
      run: () => {
        onClose();
        const el = document.getElementById(p.id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else if (onOpenCaseStudy) onOpenCaseStudy(p);
      },
    }));

    const navAndProfiles = [
      {
        id: 'jump-dial',
        label: 'Jump to Interactive Product Dial',
        hint: '#playground',
        icon: ArrowDown,
        run: () => {
          onClose();
          document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'jump-work',
        label: 'Jump to Live Product Studios',
        hint: '#work',
        icon: ArrowDown,
        run: () => {
          onClose();
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'jump-exp',
        label: 'Jump to Experience & Recognition',
        hint: '#experience',
        icon: ArrowDown,
        run: () => {
          onClose();
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'link-gh',
        label: 'GitHub — KrishnaKanhaiya1',
        hint: 'External',
        icon: ArrowUpRight,
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-li',
        label: 'LinkedIn Profile',
        hint: 'External',
        icon: ArrowUpRight,
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-cf',
        label: 'Codeforces — Specialist (1422)',
        hint: 'External',
        icon: ArrowUpRight,
        run: () => {
          window.open(PROFILE.codeforces, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-lc',
        label: 'LeetCode — 500+ Problems Solved',
        hint: 'External',
        icon: ArrowUpRight,
        run: () => {
          window.open(PROFILE.leetcode, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...actions, ...projectJumps, ...navAndProfiles];
  }, [emailCopied, onClose, onCopyEmail, onCopySummary, onOpenBrief, onOpenCaseStudy, resumeHref, soundOn]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, safeIndex]);

  return (
    <div
      className="palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div className="palette-panel" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 18px',
            borderBottom: '1px solid var(--rule-light)',
          }}
        >
          <Search size={16} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Open brief, jump to dial or studio, copy summary..."
            aria-label="Search command menu"
            className="palette-input"
          />
          <button
            type="button"
            onClick={onClose}
            className="nav-cmd-btn pressable"
            style={{ minHeight: '28px', minWidth: '42px', fontSize: '11px' }}
          >
            ESC
          </button>
        </div>

        <div style={{ maxHeight: '340px', overflowY: 'auto', padding: '8px' }}>
          {filtered.length === 0 ? (
            <div
              style={{
                padding: '28px 16px',
                textAlign: 'center',
                fontSize: '14px',
                color: 'var(--ink-muted)',
              }}
            >
              No results matching &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    textAlign: 'left',
                    background: isSelected ? '#0B0C0E' : 'transparent',
                    color: isSelected ? '#FFFFFF' : 'var(--ink-primary)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <Icon
                      size={15}
                      style={{ flexShrink: 0, opacity: isSelected ? 0.95 : 0.6 }}
                      aria-hidden="true"
                    />
                    <span
                      style={{
                        fontSize: '14px',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '11.5px',
                      color: isSelected ? 'rgba(255,255,255,0.72)' : 'var(--ink-muted)',
                      flexShrink: 0,
                    }}
                  >
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

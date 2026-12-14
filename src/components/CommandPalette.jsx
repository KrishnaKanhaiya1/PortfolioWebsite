import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

export default function CommandPalette({
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
  emailCopied,
  onOpenCaseStudy,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  const allItems = useMemo(() => {
    const projectActions = PROJECTS.map((p) => ({
      id: `case-${p.id}`,
      group: 'Case Studies',
      label: `${p.name} — ${p.category}`,
      hint: 'Case Study',
      icon: ArrowRight,
      perform: () => {
        onOpenCaseStudy(p);
        onClose();
      },
    }));

    const quickActions = [
      {
        id: 'copy-email',
        group: 'Actions',
        label: emailCopied ? 'Email copied to clipboard' : `Copy email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: emailCopied ? Check : Copy,
        perform: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'resume',
        group: 'Actions',
        label: 'Open Resume (PDF)',
        hint: 'New tab',
        icon: FileText,
        perform: () => {
          window.open(resumeHref, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Silk Light theme' : 'Switch to Obsidian Dark theme',
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        perform: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const links = [
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Jump to Selected Work',
        hint: '#work',
        icon: ArrowRight,
        perform: () => {
          onClose();
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Jump to Experience & Stack',
        hint: '#experience',
        icon: ArrowRight,
        perform: () => {
          onClose();
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'ext-gh',
        group: 'Profiles',
        label: 'GitHub — KrishnaKanhaiya1',
        hint: 'External',
        icon: ArrowUpRight,
        perform: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-li',
        group: 'Profiles',
        label: 'LinkedIn Profile',
        hint: 'External',
        icon: ArrowUpRight,
        perform: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-lc',
        group: 'Profiles',
        label: 'LeetCode Profile (500+ DSA solved)',
        hint: 'External',
        icon: ArrowUpRight,
        perform: () => {
          window.open(PROFILE.leetcode, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-cf',
        group: 'Profiles',
        label: 'Codeforces (Specialist · 1422 Max)',
        hint: 'External',
        icon: ArrowUpRight,
        perform: () => {
          window.open(PROFILE.codeforces, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...quickActions, ...projectActions, ...links];
  }, [emailCopied, onClose, onCopyEmail, onOpenCaseStudy, onToggleTheme, resumeHref, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const safeIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].perform();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filtered, onClose, safeIndex]);

  return (
    <div
      className="palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      onClick={onClose}
    >
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 16px',
            borderBottom: '1px solid var(--border)',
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
            placeholder="Search projects, actions, or links..."
            aria-label="Search commands"
            className="palette-input"
          />
          <button
            type="button"
            onClick={onClose}
            className="kbd-cap pressable"
            aria-label="Close menu"
          >
            ESC
          </button>
        </div>

        <div style={{ maxHeight: '340px', overflowY: 'auto', padding: '6px' }}>
          {filtered.length === 0 ? (
            <div
              style={{
                padding: '28px 16px',
                textAlign: 'center',
                fontSize: '0.875rem',
                color: 'var(--ink-muted)',
              }}
            >
              No matching commands for &ldquo;{query}&rdquo;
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
                  onClick={item.perform}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '9px',
                    textAlign: 'left',
                    background: isSelected ? 'var(--surface-active)' : 'transparent',
                    color: isSelected ? 'var(--ink)' : 'var(--ink-secondary)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <Icon size={15} style={{ flexShrink: 0, opacity: 0.8 }} aria-hidden="true" />
                    <span
                      style={{
                        fontSize: '0.875rem',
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
                    style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', flexShrink: 0 }}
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

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownLeft, Search } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

export default function CommandPalette({
  open,
  onClose,
  onJumpProject,
  onOpenCaseStudy,
  onOpenSummary,
  onCopyEmail,
  resumeHref,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const projectItems = PROJECTS.map((p) => ({
      id: `jump-${p.id}`,
      group: 'Selected Work',
      label: `${p.index} · ${p.name}`,
      hint: p.tagline,
      action: () => onJumpProject(p.id),
    }));

    const drawerItems = PROJECTS.map((p) => ({
      id: `dive-${p.id}`,
      group: 'Technical Deep Dive',
      label: `Inspect ${p.name} Architecture`,
      hint: p.stack.slice(0, 3).join(' · '),
      action: () => onOpenCaseStudy(p),
    }));

    const quickActions = [
      {
        id: 'act-summary',
        group: 'Actions',
        label: 'Open Quick Summary',
        hint: '1-screen candidate summary & Slack copy',
        action: onOpenSummary,
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        action: onCopyEmail,
      },
      {
        id: 'act-resume',
        group: 'Links',
        label: 'Open Resume (PDF)',
        hint: 'Opens in new tab',
        external: true,
        action: () => window.open(resumeHref, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'GitHub Profile',
        hint: 'github.com/KrishnaKanhaiya1',
        external: true,
        action: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Links',
        label: 'LinkedIn Profile',
        hint: 'in/krishna-kanhaiya',
        external: true,
        action: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-codeforces',
        group: 'Links',
        label: 'Codeforces Profile',
        hint: 'Specialist · Max 1422',
        external: true,
        action: () => window.open(PROFILE.codeforces, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-leetcode',
        group: 'Links',
        label: 'LeetCode Profile',
        hint: '500+ DSA problems solved',
        external: true,
        action: () => window.open(PROFILE.leetcode, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...projectItems, ...quickActions, ...drawerItems];
  }, [onCopyEmail, onJumpProject, onOpenCaseStudy, onOpenSummary, resumeHref]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const activeIdx = Math.min(selectedIndex, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return undefined;
    // Focus immediately at 0ms when palette opens
    requestAnimationFrame(() => inputRef.current?.focus());

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        const chosen = filtered[activeIdx];
        onClose();
        chosen.action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIdx, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      data-testid="command-palette"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="cmd-card" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 16px',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <Search size={15} color="var(--ink-3)" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to project, deep dive, resume, or links..."
            aria-label="Search commands"
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: 14,
              background: 'transparent',
              color: 'var(--ink-1)',
            }}
          />
          <span
            className="mono"
            style={{
              fontSize: 10.5,
              padding: '3px 6px',
              borderRadius: 4,
              border: '1px solid var(--hairline-strong)',
              color: 'var(--ink-3)',
            }}
          >
            ESC
          </span>
        </div>

        <div style={{ maxHeight: 340, overflowY: 'auto', padding: 6 }}>
          {filtered.length === 0 ? (
            <div className="mono" style={{ padding: '20px 14px', fontSize: 12, color: 'var(--ink-3)', textAlign: 'center' }}>
              No matching commands for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onClose();
                    item.action();
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '9px 12px',
                    borderRadius: 8,
                    textAlign: 'left',
                    background: isSelected ? 'var(--bg-paper)' : 'transparent',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--ink-1)' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ink-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.group} · {item.hint}
                    </div>
                  </div>
                  {item.external ? (
                    <ArrowUpRight size={14} color="var(--ink-3)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  ) : (
                    <CornerDownLeft size={13} color={isSelected ? 'var(--signal)' : 'var(--ink-3)'} style={{ flexShrink: 0 }} aria-hidden="true" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Copy, FileText, RotateCcw, Search, Sparkles } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

export default function CommandPalette({ open, onClose, onJumpChapter, onOpenCaseStudy, onOpenBrief, onCopyEmail, onCopySummary, onReplayIntro, resumeHref }) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const actions = [
      { id: 'brief', label: 'Open 10s Brief', hint: 'Brief', icon: Sparkles, run: () => { onClose(); onOpenBrief(); } },
      { id: 'summary', label: 'Copy 5-Line Summary for Slack / WhatsApp', hint: 'Copy', icon: Copy, run: () => { onCopySummary(); onClose(); } },
      { id: 'email', label: `Copy Email (${PROFILE.email})`, hint: 'Copy', icon: Copy, run: () => { onCopyEmail(); onClose(); } },
      ...(onReplayIntro ? [{ id: 'replay-intro', label: 'Replay Intro Sequence ↻', hint: 'Intro', icon: RotateCcw, run: () => { onClose(); onReplayIntro(); } }] : []),
      { id: 'resume', label: 'Open Resume (PDF)', hint: 'PDF', icon: FileText, run: () => { window.open(resumeHref, '_blank', 'noopener,noreferrer'); onClose(); } },
    ];
    const chapters = PROJECTS.map((p, idx) => ({
      id: `ch-${p.id}`,
      label: `${p.index} · ${p.name}`,
      hint: 'Showcase',
      icon: ArrowRight,
      run: () => { onClose(); onJumpChapter(idx); },
    }));
    const dives = PROJECTS.map((p) => ({
      id: `dd-${p.id}`,
      label: `Deep Dive: ${p.name}`,
      hint: 'Drawer',
      icon: ArrowRight,
      run: () => { onClose(); onOpenCaseStudy(p); },
    }));
    const external = [
      { id: 'gh', label: 'GitHub — KrishnaKanhaiya1', hint: 'Link', icon: ArrowUpRight, run: () => { window.open(PROFILE.github, '_blank', 'noopener,noreferrer'); onClose(); } },
      { id: 'li', label: 'LinkedIn Profile', hint: 'Link', icon: ArrowUpRight, run: () => { window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'); onClose(); } },
      { id: 'cf', label: 'Codeforces — Specialist 1422', hint: 'Link', icon: ArrowUpRight, run: () => { window.open(PROFILE.codeforces, '_blank', 'noopener,noreferrer'); onClose(); } },
      { id: 'lc', label: 'LeetCode — 500+ solved', hint: 'Link', icon: ArrowUpRight, run: () => { window.open(PROFILE.leetcode, '_blank', 'noopener,noreferrer'); onClose(); } },
    ];
    return [...actions, ...chapters, ...dives, ...external];
  }, [onClose, onCopyEmail, onCopySummary, onJumpChapter, onOpenBrief, onOpenCaseStudy, onReplayIntro, resumeHref]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q));
  }, [items, query]);

  const safeIdx = filtered.length ? Math.min(selectedIdx, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) return undefined;
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0)); }
      else if (e.key === 'Enter' && filtered[safeIdx]) { e.preventDefault(); filtered[safeIdx].run(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, safeIdx]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="palette-card" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 16px', borderBottom: '1px solid var(--hairline)' }}>
          <Search size={15} color="#9DA3B4" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0); }}
            placeholder="Jump to chapter, inspect deep dive, or copy..."
            aria-label="Search commands"
            style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', color: '#FFFFFF', fontSize: 14 }}
          />
          <span className="font-mono" style={{ fontSize: 10.5, padding: '2px 6px', borderRadius: 4, border: '1px solid var(--hairline)', color: 'var(--ink-2)' }}>ESC</span>
        </div>

        <div style={{ maxHeight: 330, overflowY: 'auto', padding: 6 }}>
          {filtered.map((item, idx) => {
            const Icon = item.icon;
            const active = idx === safeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={item.run}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                  padding: '9px 12px', borderRadius: 8, textAlign: 'left',
                  background: active ? 'rgba(99, 140, 255, 0.18)' : 'transparent', color: '#FFFFFF',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                  <Icon size={14} color={active ? '#93B4FF' : '#9DA3B4'} style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span style={{ fontSize: 13.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</span>
                </span>
                <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink-3)', flexShrink: 0 }}>{item.hint}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

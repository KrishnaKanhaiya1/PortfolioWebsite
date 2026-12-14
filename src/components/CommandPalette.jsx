import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  ArrowRight,
  Sun,
  Moon,
  Copy,
  FileText,
  Zap,
  Layers,
  ExternalLink,
  X,
} from 'lucide-react';
import { CHAPTERS, ECU_SYSTEM, PROFILE } from '../data/portfolio';

export default function CommandPalette({
  onClose,
  theme,
  onToggleTheme,
  viewMode,
  onSetViewMode,
  onNavigateStop,
  onCopyEmail,
}) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  const commands = useMemo(() => {
    const stopCommands = CHAPTERS.map((ch) => ({
      id: `jump-${ch.id}`,
      group: 'Route Stops',
      label: `Stop ${ch.stopNumber} · ${ch.title}`,
      hint: ch.kind,
      icon: ArrowRight,
      run: () => {
        onNavigateStop(ch.id);
        onClose();
      },
    }));

    return [
      ...stopCommands,
      {
        id: 'jump-ecu',
        group: 'Route Stops',
        label: `Detour · ${ECU_SYSTEM.title}`,
        hint: 'C++17 · POSIX',
        icon: ArrowRight,
        run: () => {
          onNavigateStop(ECU_SYSTEM.id);
          onClose();
        },
      },
      {
        id: 'toggle-scan',
        group: 'Evaluator Tools',
        label: viewMode === 'scan' ? 'Switch to Full Design & Engineering View' : 'Switch to 60-Second Scan Mode',
        hint: 'Toggle view',
        icon: viewMode === 'scan' ? Layers : Zap,
        run: () => {
          onSetViewMode(viewMode === 'scan' ? 'full' : 'scan');
          onClose();
        },
      },
      {
        id: 'open-resume',
        group: 'Evaluator Tools',
        label: 'Open Resume PDF',
        hint: 'New tab',
        icon: FileText,
        run: () => {
          window.open(resumeHref, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Evaluator Tools',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'toggle-theme',
        group: 'Evaluator Tools',
        label: theme === 'dark' ? 'Switch to Light Theme (Map White)' : 'Switch to Dark Theme (Ink Navy)',
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'jump-experience',
        group: 'Sections',
        label: 'Experience & Honors',
        hint: '#experience',
        icon: ArrowRight,
        run: () => {
          onClose();
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'jump-meta',
        group: 'Sections',
        label: 'Meta Case Study (Before -> After)',
        hint: '#meta-design-study',
        icon: ArrowRight,
        run: () => {
          onClose();
          document.getElementById('meta-design-study')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'open-github',
        group: 'Profiles',
        label: 'GitHub (@KrishnaKanhaiya1)',
        hint: 'External',
        icon: ExternalLink,
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'Profiles',
        label: 'LinkedIn Profile',
        hint: 'External',
        icon: ExternalLink,
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [theme, viewMode, resumeHref, onClose, onCopyEmail, onNavigateStop, onSetViewMode, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    const prevFocus = document.activeElement;
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filtered, selectedIdx, onClose]);

  return (
    <div
      className="cmd-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
      >
        <div className="cmd-input-row">
          <Search size={16} aria-hidden="true" className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Jump to project stop, toggle scan mode, open resume…"
            aria-label="Search commands and route stops"
            className="cmd-input"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close command palette"
            style={{ width: 32, height: 32 }}
          >
            <X size={15} />
          </button>
        </div>

        <div className="cmd-list" role="listbox" aria-label="Available actions">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching stop or command.</div>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`cmd-item ${isSelected ? 'selected' : ''}`}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={cmd.run}
                >
                  <span className="cmd-item-left">
                    <Icon size={15} aria-hidden="true" />
                    <span>{cmd.label}</span>
                  </span>
                  <span className="cmd-item-hint">{cmd.hint}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ Navigate</span>
          <span>Enter Run</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}

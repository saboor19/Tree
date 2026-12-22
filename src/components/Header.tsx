import { useMemo, useRef, useState } from 'react';
import {
  GitBranch,
  Maximize2,
  Minimize2,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { FIGURES } from '../data/lineageData';

interface HeaderProps {
  theme: 'dark' | 'light';
  showCrossLinks: boolean;
  isFullyExpanded: boolean;
  onToggleTheme: () => void;
  onToggleCrossLinks: () => void;
  onExpandAll: () => void;
  onCollapseReset: () => void;
  onSelectSearchResult: (id: string) => void;
}

export function Header({
  theme,
  showCrossLinks,
  isFullyExpanded,
  onToggleTheme,
  onToggleCrossLinks,
  onExpandAll,
  onCollapseReset,
  onSelectSearchResult,
}: HeaderProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return FIGURES.filter((fig) => {
      return (
        fig.name.toLowerCase().includes(trimmed) ||
        fig.title.toLowerCase().includes(trimmed) ||
        fig.arabicName.includes(query.trim()) ||
        fig.era.toLowerCase().includes(trimmed) ||
        fig.region.toLowerCase().includes(trimmed)
      );
    }).slice(0, 8);
  }, [query]);

  const handlePick = (id: string) => {
    onSelectSearchResult(id);
    setQuery('');
    setIsOpen(false);
    inputRef.current?.blur();
  };

  return (
    <header className="top-header">
      <div className="brand-group">
        <div className="brand-emblem" aria-hidden="true">
          ش
        </div>
        <div className="brand-text">
          <h1 className="brand-title">Shajarah</h1>
          <span className="brand-subtitle">Prophetic &amp; Islamic Lineage Tree</span>
        </div>
      </div>

      <div className="search-container">
        <div className="search-input-wrap">
          <Search size={14} className="search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            id="figure-search"
            type="text"
            className="search-input"
            placeholder="Search figure, Arabic name, era..."
            value={query}
            onFocus={() => setIsOpen(true)}
            onBlur={() => setTimeout(() => setIsOpen(false), 160)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              aria-label="Clear search"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
            >
              <X size={13} />
            </button>
          )}
        </div>

        {isOpen && query.trim().length > 0 && (
          <div className="search-dropdown" role="listbox" aria-label="Search results">
            {results.length > 0 ? (
              results.map((fig) => (
                <button
                  key={fig.id}
                  type="button"
                  role="option"
                  className="search-result-item"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handlePick(fig.id);
                  }}
                >
                  <div className="search-result-left">
                    <span className="search-result-name">
                      {fig.name}{' '}
                      {fig.honorific !== 'Bridge' && fig.honorific !== 'History'
                        ? `(${fig.honorific})`
                        : ''}
                    </span>
                    <span className="search-result-meta">
                      Level {fig.level} · {fig.title}
                    </span>
                  </div>
                  <span className="search-result-arabic" dir="rtl">
                    {fig.arabicName}
                  </span>
                </button>
              ))
            ) : (
              <div className="search-empty">No figures found matching “{query}”.</div>
            )}
          </div>
        )}
      </div>

      <div className="header-actions">
        <button
          type="button"
          id="toggle-crosslinks-btn"
          className={`btn-ghost ${showCrossLinks ? 'active' : ''}`}
          title="Toggle kinship, brotherhood, and prophecy links"
          onClick={onToggleCrossLinks}
        >
          <GitBranch size={13} />
          <span className="hide-sm">Cross-links</span>
        </button>

        {isFullyExpanded ? (
          <button
            type="button"
            id="collapse-tree-btn"
            className="btn-ghost"
            title="Collapse to early levels"
            onClick={onCollapseReset}
          >
            <Minimize2 size={13} />
            <span className="hide-sm">Reset Tree</span>
          </button>
        ) : (
          <button
            type="button"
            id="expand-all-btn"
            className="btn-ghost"
            title="Expand all branches"
            onClick={onExpandAll}
          >
            <Maximize2 size={13} />
            <span className="hide-sm">Expand All</span>
          </button>
        )}

        <button
          type="button"
          id="theme-toggle-btn"
          className="btn-icon"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'parchment light' : 'manuscript dark'} theme`}
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </header>
  );
}

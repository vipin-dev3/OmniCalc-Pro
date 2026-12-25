import React, { useState } from 'react';
import { Palette, Volume2, VolumeX, History, Keyboard, Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useSound } from '../../context/SoundContext';
import { useHistory } from '../../context/HistoryContext';

interface HeaderProps {
  onOpenShortcuts: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenShortcuts }) => {
  const { theme, setTheme, availableThemes } = useTheme();
  const { soundEnabled, toggleSound } = useSound();
  const { history, toggleDrawer } = useHistory();
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  return (
    <header className="w-full flex items-center justify-between gap-2 pt-safe pb-2.5 px-3 sm:px-4 md:px-8 border-b border-[var(--border-color)] bg-[var(--bg-header)] backdrop-blur-xl sticky top-0 z-30 transition-colors duration-200">
      {/* Brand & Precision Logo */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Precision Geometric Monogram */}
        <div className="hidden sm:flex relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-[var(--key-default)] border border-[var(--border-highlight)] items-center justify-center shadow-md overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50" />
          <span className="font-mono font-black text-xs sm:text-sm tracking-tighter text-[var(--accent-primary)] z-10">
            OC
          </span>
          <div className="absolute bottom-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] animate-ping opacity-75" />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <h1 className="font-mono font-black text-sm sm:text-base md:text-lg tracking-tight text-[var(--text-primary)] truncate">
              OmniCalc <span className="text-[var(--accent-primary)] font-black">Pro</span>
            </h1>
            <span className="hidden sm:inline-flex text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[var(--chip-bg)] text-[var(--accent-primary)] border border-[var(--border-color)] font-semibold tracking-wider shrink-0">
              PRECISION
            </span>
          </div>
          <p className="text-[11px] font-mono text-[var(--text-muted)] hidden md:block">
            Scientific • Programmer • Metrology • Financial • 2D Plotter
          </p>
        </div>
      </div>

      {/* Control Actions & Workstation Controls (44px touch targets) */}
      <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 shrink-0">
        {/* Keyboard Shortcuts Trigger */}
        <button
          type="button"
          onClick={onOpenShortcuts}
          aria-label="Keyboard Hotkeys"
          title="Keyboard Hotkeys (Press ? or Shift+/)"
          className="flex items-center justify-center gap-1 min-w-[44px] min-h-[44px] sm:min-w-0 px-2.5 py-2 rounded-xl bg-[var(--header-btn-bg)] hover:bg-[var(--header-btn-hover)] text-[var(--header-btn-text)] border border-[var(--header-btn-border)] transition-colors text-xs font-mono shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        >
          <Keyboard className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[var(--accent-primary)]" />
          <span className="hidden md:inline text-[10px] font-semibold">Hotkeys</span>
          <kbd className="hidden lg:inline-block text-[9px] px-1 py-0.2 rounded bg-black/10 dark:bg-black/30 border border-black/10 dark:border-white/10 text-[var(--header-btn-text)] font-bold">
            ?
          </kbd>
        </button>

        {/* Audio Click Feedback Toggle */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? 'Mute Keypad Mechanical Audio' : 'Enable Keypad Mechanical Audio'}
          title={soundEnabled ? 'Mute Keypad Mechanical Audio' : 'Enable Keypad Mechanical Audio'}
          className={`flex items-center justify-center gap-1 min-w-[44px] min-h-[44px] sm:min-w-0 px-2.5 py-2 rounded-xl border text-xs font-mono transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
            soundEnabled
              ? 'bg-[var(--header-btn-bg)] text-[var(--accent-primary)] border-[var(--border-highlight)] font-bold'
              : 'bg-[var(--header-btn-bg)] text-[var(--header-btn-text)] border-[var(--header-btn-border)] opacity-70 hover:opacity-100'
          }`}
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[var(--accent-primary)]" />
              <span className="hidden md:inline text-[10px]">Click ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden md:inline text-[10px]">Click OFF</span>
            </>
          )}
        </button>

        {/* Theme Persona Selector */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
            aria-expanded={themeDropdownOpen}
            aria-label="Switch Aesthetic Theme Persona"
            title="Switch Aesthetic Theme Persona"
            className="flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 px-2.5 py-2 rounded-xl bg-[var(--header-btn-bg)] hover:bg-[var(--header-btn-hover)] text-[var(--header-btn-text)] border border-[var(--header-btn-border)] transition-colors text-xs font-mono shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <Palette className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[var(--accent-primary)]" />
            <span className="hidden md:inline text-[11px] font-semibold">Theme</span>
          </button>

          {themeDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setThemeDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-[min(18rem,calc(100vw-1.5rem))] rounded-2xl bg-[var(--bg-card)] border border-[var(--border-highlight)] shadow-2xl p-2 z-40 space-y-1.5 hardware-chassis">
                <div className="px-3 py-1.5 text-[10px] font-mono font-bold tracking-widest uppercase text-[var(--text-muted)] border-b border-[var(--border-color)]">
                  Instrument Aesthetic Design
                </div>
                {availableThemes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTheme(t.id);
                      setThemeDropdownOpen(false);
                    }}
                    className={`w-full min-h-[44px] flex items-start gap-2.5 p-2.5 rounded-xl text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                      theme === t.id
                        ? 'bg-[var(--chip-bg)] border border-[var(--accent-primary)]/40'
                        : 'hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full mt-0.5 shrink-0 border border-black/20 dark:border-white/20 shadow-sm"
                      style={{ backgroundColor: t.previewColor }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-xs text-[var(--text-primary)]">
                          {t.label}
                        </span>
                        {theme === t.id && (
                          <Check className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
                        )}
                      </div>
                      <p className="text-[10px] text-[var(--text-muted)] leading-tight mt-0.5">
                        {t.tagline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* History Tape Drawer Button */}
        <button
          type="button"
          onClick={toggleDrawer}
          aria-label="Open Paper Tape History"
          title="Open Paper Tape / History (Alt+H)"
          className="relative flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-2.5 sm:px-3 py-2 rounded-xl bg-[var(--header-btn-bg)] hover:bg-[var(--header-btn-hover)] text-[var(--header-btn-text)] border border-[var(--header-btn-border)] transition-colors font-mono text-xs shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        >
          <History className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[var(--accent-primary)]" />
          <span className="hidden sm:inline font-bold">Tape</span>
          {history.length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-[var(--accent-primary)] text-[var(--accent-text)] text-[9px] font-bold">
              {history.length > 99 ? '99+' : history.length}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

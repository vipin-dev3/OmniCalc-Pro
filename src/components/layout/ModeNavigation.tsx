import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Cpu, ArrowLeftRight, Landmark, LineChart } from 'lucide-react';
import { CalculatorMode } from '../../types/calculator';

interface ModeNavigationProps {
  currentMode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
}

interface ModeItem {
  id: CalculatorMode;
  code: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  hotkey: string;
}

const MODES: ModeItem[] = [
  { id: 'scientific', code: '01', label: 'Scientific', shortLabel: 'Sci', icon: Calculator, hotkey: 'Alt+1' },
  { id: 'programmer', code: '02', label: 'Programmer', shortLabel: 'Prog', icon: Cpu, hotkey: 'Alt+2' },
  { id: 'converter', code: '03', label: 'Metrology & FX', shortLabel: 'Units', icon: ArrowLeftRight, hotkey: 'Alt+3' },
  { id: 'financial', code: '04', label: 'Financial & Growth', shortLabel: 'Finance', icon: Landmark, hotkey: 'Alt+4' },
  { id: 'graphing', code: '05', label: '2D Plotter', shortLabel: 'Plot', icon: LineChart, hotkey: 'Alt+5' },
];

export const ModeNavigation: React.FC<ModeNavigationProps> = ({ currentMode, onModeChange }) => {
  return (
    <nav
      aria-label="Calculator Modes"
      className="w-full max-w-5xl mx-auto px-2 sm:px-4 mb-2.5 sm:mb-3 md:my-2"
    >
      <div className="grid grid-cols-5 gap-1 p-1 sm:p-1.5 rounded-2xl machined-dock md:flex md:items-center md:justify-center md:gap-1 lg:gap-1.5">
        {MODES.map((mode) => {
          const Icon = mode.icon;
          const isActive = currentMode === mode.id;

          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onModeChange(mode.id)}
              aria-label={mode.label}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-1.5 min-h-[48px] md:min-h-[44px] px-1 md:px-2 lg:px-3 py-1.5 md:py-2 rounded-xl text-[10px] md:text-xs font-mono font-semibold transition-all duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                isActive
                  ? 'text-[var(--dock-active-text)] font-bold shadow-sm'
                  : 'text-[var(--dock-item-text)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeModeSelector"
                  className="absolute inset-0 rounded-xl bg-[var(--dock-active-bg)] border border-[var(--border-highlight)] shadow-sm"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-1 lg:gap-1.5">
                <span
                  className={`hidden lg:inline-block text-[9px] px-1 py-0.2 rounded font-mono font-bold ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-text)]'
                      : 'bg-black/10 dark:bg-black/30 text-[var(--dock-item-text)] border border-black/10 dark:border-white/5'
                  }`}
                >
                  {mode.code}
                </span>
                <Icon className={`w-4 h-4 md:w-3.5 md:h-3.5 ${isActive ? 'text-[var(--accent-primary)]' : ''}`} />
                <span aria-hidden="true" className="md:hidden text-[10px] leading-tight tracking-tight">
                  {mode.shortLabel}
                </span>
                <span className="hidden md:inline">{mode.label}</span>
                <span className="text-[9px] opacity-60 font-normal hidden xl:inline ml-0.5">
                  ({mode.hotkey.replace('Alt+', '⌥')})
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

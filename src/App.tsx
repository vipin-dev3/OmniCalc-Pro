import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { CalculatorMode } from './types/calculator';
import { Header } from './components/layout/Header';
import { ModeNavigation } from './components/layout/ModeNavigation';
import { HistoryDrawer } from './components/history/HistoryDrawer';
import { ShortcutsModal } from './components/common/ShortcutsModal';
import { ScientificMode } from './components/modes/ScientificMode';
import { ProgrammerMode } from './components/modes/ProgrammerMode';
import { ConverterMode } from './components/modes/ConverterMode';
import { FinancialMode } from './components/modes/FinancialMode';
import { GraphingMode } from './components/modes/GraphingMode';
import { useHistory } from './context/HistoryContext';
import { Github } from 'lucide-react';

export const AppContent: React.FC = () => {
  const [currentMode, setCurrentMode] = useState<CalculatorMode>('scientific');
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const { toggleDrawer } = useHistory();

  // Global hotkeys for mode switching and shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.altKey && e.key === '1') {
        e.preventDefault();
        setCurrentMode('scientific');
      } else if (e.altKey && e.key === '2') {
        e.preventDefault();
        setCurrentMode('programmer');
      } else if (e.altKey && e.key === '3') {
        e.preventDefault();
        setCurrentMode('converter');
      } else if (e.altKey && e.key === '4') {
        e.preventDefault();
        setCurrentMode('financial');
      } else if (e.altKey && e.key === '5') {
        e.preventDefault();
        setCurrentMode('graphing');
      } else if (e.altKey && (e.key === 'h' || e.key === 'H')) {
        e.preventDefault();
        toggleDrawer();
      } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setIsShortcutsOpen(true);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [toggleDrawer]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] flex flex-col justify-between overflow-x-clip selection:bg-[var(--accent-primary)] selection:text-[var(--accent-text)] transition-colors duration-200">
        {/* Top Precision Header */}
        <Header onOpenShortcuts={() => setIsShortcutsOpen(true)} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col items-center py-2.5 sm:py-4 md:py-5">
          {/* Mode Navigation Switchboard (Top machined dock across all viewports, clear of bottom overlays) */}
          <ModeNavigation currentMode={currentMode} onModeChange={setCurrentMode} />

          {/* Animated Mode Transition Container */}
          <div className="w-full flex-1 flex flex-col justify-start md:justify-center my-1.5 md:my-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMode}
                initial={{ opacity: 0, y: 8, scale: 0.995 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.995 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="w-full flex justify-center"
              >
                {currentMode === 'scientific' && <ScientificMode />}
                {currentMode === 'programmer' && <ProgrammerMode />}
                {currentMode === 'converter' && <ConverterMode />}
                {currentMode === 'financial' && <FinancialMode />}
                {currentMode === 'graphing' && <GraphingMode />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Paper Tape History Drawer (Bottom sheet on < md, right sidebar on md+) */}
        <HistoryDrawer />

        {/* Keyboard Shortcuts Reference Modal */}
        <ShortcutsModal isOpen={isShortcutsOpen} onClose={() => setIsShortcutsOpen(false)} />

        {/* Hardware Telemetry Footer (extra bottom clearance for hosting badges / safe area) */}
        <footer className="w-full pt-3 pb-[calc(4.25rem+env(safe-area-inset-bottom,0px))] sm:pb-4 md:pb-3 px-4 md:px-6 border-t border-[var(--border-color)] bg-[var(--bg-header)] font-mono text-[11px] text-[var(--text-muted)] flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 font-bold text-[var(--text-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              OmniCalc Pro
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">IEEE-754 • BigInt64 • MathJS v15</span>
            <span className="hidden md:inline">• 44.1kHz WebAudio Click</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="https://github.com/vipin-dev3/OmniCalc-Pro"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 min-h-[36px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </a>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline text-[10px] text-[var(--text-muted)]">
              Precision Computational Instrument
            </span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
};

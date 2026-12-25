import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Search, FileSpreadsheet, FileCode, ScrollText } from 'lucide-react';
import { useHistory } from '../../context/HistoryContext';
import { HistoryItem } from './HistoryItem';
import { exportHistoryAsCSV, exportHistoryAsJSON } from '../../utils/exportHelper';
import { useToast } from '../../context/ToastContext';
import { CalculatorMode } from '../../types/calculator';

export const HistoryDrawer: React.FC = () => {
  const { history, isDrawerOpen, setIsDrawerOpen, clearHistory, removeHistoryItem, recallToCurrent } = useHistory();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | CalculatorMode>('all');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.expression.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.result.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || item.mode === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleExportCSV = () => {
    if (!history.length) {
      showToast('No history to export', 'info');
      return;
    }
    exportHistoryAsCSV(filteredHistory.length ? filteredHistory : history);
    showToast('Exported calculation tape as CSV', 'success');
  };

  const handleExportJSON = () => {
    if (!history.length) {
      showToast('No history to export', 'info');
      return;
    }
    exportHistoryAsJSON(filteredHistory.length ? filteredHistory : history);
    showToast('Exported calculation tape as JSON', 'success');
  };

  const handleClear = () => {
    clearHistory();
    setShowClearConfirm(false);
    showToast('Paper tape cleared', 'info');
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />

          {/* Bottom sheet on mobile (< md), right drawer on desktop (md+) */}
          <motion.aside
            aria-label="Calculation Tape Drawer"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] rounded-t-3xl border-t md:inset-y-0 md:right-0 md:left-auto md:w-full md:max-w-md md:h-[100dvh] md:max-h-none md:rounded-none md:border-t-0 md:border-l bg-[var(--bg-card)] border-[var(--border-highlight)] shadow-2xl flex flex-col font-mono pb-safe md:pb-0"
          >
            {/* Mobile Sheet Handle */}
            <div className="flex justify-center pt-2 pb-1 md:hidden">
              <div className="w-10 h-1 rounded-full bg-[var(--border-highlight)]" />
            </div>

            {/* Drawer Header */}
            <div className="flex items-center justify-between px-4 py-3 md:p-4 border-b border-[var(--border-color)] bg-[var(--bg-header)] md:rounded-none rounded-t-3xl">
              <div className="flex items-center gap-2 text-[var(--text-primary)] font-bold text-sm">
                <ScrollText className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>CALCULATION TAPE</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-[var(--chip-bg)] text-[var(--accent-primary)] border border-[var(--border-color)]">
                  {history.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close Calculation Tape"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-black/10 dark:hover:bg-white/10 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search & Mode Filters */}
            <div className="p-3.5 space-y-2.5 border-b border-[var(--border-color)] bg-[var(--dock-bg)]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  inputMode="search"
                  autoComplete="off"
                  placeholder="Filter calculations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full min-h-[44px] pl-9 pr-10 py-2 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-base sm:text-xs text-[var(--input-text)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear filter"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] text-sm"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto scroll-strip pb-0.5 text-[10px]">
                {(['all', 'scientific', 'programmer', 'converter', 'financial'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSelectedFilter(mode)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg uppercase font-bold whitespace-nowrap transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                      selectedFilter === mode
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-text)] border-[var(--accent-primary)]'
                        : 'bg-[var(--chip-bg)] text-[var(--chip-text)] border-[var(--border-color)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Tape History Item List */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
              {filteredHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-[var(--text-muted)] text-center text-xs space-y-2">
                  <ScrollText className="w-8 h-8 opacity-30" />
                  <p>Paper tape is empty</p>
                  <p className="text-[10px] opacity-60">Calculations will print here automatically</p>
                </div>
              ) : (
                filteredHistory.map((item) => (
                  <HistoryItem
                    key={item.id}
                    item={item}
                    onRecall={(text) => {
                      recallToCurrent(text);
                      setIsDrawerOpen(false);
                      showToast(`Recalled: ${text}`, 'info');
                    }}
                    onDelete={removeHistoryItem}
                  />
                ))
              )}
            </div>

            {/* Drawer Bottom Actions: Clear & Export */}
            <div className="p-3.5 border-t border-[var(--border-color)] bg-[var(--bg-header)] flex items-center justify-between gap-2">
              {showClearConfirm ? (
                <div className="flex items-center gap-2 w-full">
                  <span className="text-xs text-rose-400">Clear all?</span>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="min-h-[44px] px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowClearConfirm(false)}
                    className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[var(--chip-bg)] text-[var(--chip-text)] text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setShowClearConfirm(true)}
                    disabled={!history.length}
                    className="min-h-[44px] flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--key-danger)] text-[var(--key-danger-text)] border border-[var(--key-danger-border)] hover:brightness-110 disabled:opacity-30 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Tape</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleExportCSV}
                      disabled={!history.length}
                      title="Export CSV"
                      className="min-h-[44px] flex items-center gap-1 px-3 py-2 rounded-xl bg-[var(--chip-bg)] hover:opacity-90 text-[var(--chip-text)] border border-[var(--border-color)] disabled:opacity-30 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      <span>CSV</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleExportJSON}
                      disabled={!history.length}
                      title="Export JSON"
                      className="min-h-[44px] flex items-center gap-1 px-3 py-2 rounded-xl bg-[var(--chip-bg)] hover:opacity-90 text-[var(--chip-text)] border border-[var(--border-color)] disabled:opacity-30 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    >
                      <FileCode className="w-3.5 h-3.5" />
                      <span>JSON</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

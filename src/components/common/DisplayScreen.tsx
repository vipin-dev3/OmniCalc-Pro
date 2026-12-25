import React, { useRef, useEffect } from 'react';
import { Copy, ChevronLeft, ChevronRight, AlertCircle, Check } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/exportHelper';
import { useToast } from '../../context/ToastContext';
import { AngleUnit } from '../../types/calculator';

interface DisplayScreenProps {
  expression: string;
  cursorPosition: number;
  previewResult?: string;
  finalResult?: string;
  error?: string | null;
  angleUnit?: AngleUnit;
  onToggleAngleUnit?: () => void;
  hasMemory?: boolean;
  onCursorMove: (newPosition: number) => void;
}

export const DisplayScreen: React.FC<DisplayScreenProps> = ({
  expression,
  cursorPosition,
  previewResult,
  finalResult,
  error,
  angleUnit,
  onToggleAngleUnit,
  hasMemory = false,
  onCursorMove,
}) => {
  const { showToast } = useToast();
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = React.useState(false);

  // Auto-scroll expression to cursor position
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = containerRef.current.scrollWidth;
    }
  }, [expression, cursorPosition]);

  const handleCopy = async () => {
    const textToCopy = finalResult || previewResult || expression || '0';
    const success = await copyTextToClipboard(textToCopy);
    if (success) {
      setCopied(true);
      showToast(`Copied ${textToCopy}`, 'success');
      setTimeout(() => setCopied(false), 1600);
    } else {
      showToast('Failed to copy', 'error');
    }
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const newPos = Math.round(ratio * expression.length);
    onCursorMove(newPos);
  };

  // Render expression with colored syntax tokens and interactive cursor
  const renderExpressionWithCursor = () => {
    if (!expression) {
      return (
        <span className="relative inline-flex items-center text-[var(--screen-subtext)] select-none">
          <span>0</span>
          <span className="inline-block w-0.5 h-5 sm:h-6 bg-[var(--accent-primary)] animate-pulse ml-1" />
        </span>
      );
    }

    const before = expression.slice(0, cursorPosition);
    const after = expression.slice(cursorPosition);

    return (
      <span className="tracking-wide select-text">
        {formatExpressionTokens(before)}
        <span className="inline-block w-0.5 h-5 sm:h-6 bg-[var(--accent-primary)] animate-pulse align-middle mx-0.5 shadow-sm shadow-[var(--accent-primary)]" />
        {formatExpressionTokens(after)}
      </span>
    );
  };

  // Syntax highlighting for operators and functions
  const formatExpressionTokens = (text: string) => {
    const parts = text.split(/([+\-×÷*/^%(),]|(?:sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|log|ln|sqrt|cbrt))/g);
    return parts.map((part, i) => {
      if (!part) return null;
      if (['+', '−', '-', '×', '*', '÷', '/', '^', '%'].includes(part)) {
        return (
          <span key={i} className="text-[var(--accent-primary)] font-semibold mx-0.5">
            {part}
          </span>
        );
      }
      if (['(', ')'].includes(part)) {
        return (
          <span key={i} className="text-[var(--text-muted)] font-normal">
            {part}
          </span>
        );
      }
      if (['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'log', 'ln', 'sqrt', 'cbrt'].includes(part)) {
        return (
          <span key={i} className="text-[var(--text-secondary)] font-semibold">
            {part}
          </span>
        );
      }
      return (
        <span key={i} className="text-[var(--screen-text)]">
          {part}
        </span>
      );
    });
  };

  // Calculate dynamic font size class based on result length
  const displayResultText = finalResult || previewResult || (expression ? '' : '0');
  const getResultFontSize = () => {
    const len = displayResultText.length;
    if (len > 18) return 'text-xl sm:text-2xl';
    if (len > 12) return 'text-2xl sm:text-3xl';
    return 'fluid-result';
  };

  return (
    <div className="instrument-display relative flex flex-col justify-between w-full p-3.5 sm:p-4 md:p-5 rounded-2xl overflow-hidden transition-all duration-200 min-h-[144px] sm:min-h-[164px] md:min-h-[180px]">
      {/* Top Instrument Status Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--screen-subtext)] pb-2 border-b border-[var(--border-color)]">
        {/* Hardware Status Indicators */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {angleUnit && onToggleAngleUnit && (
            <button
              type="button"
              onClick={onToggleAngleUnit}
              title="Click to toggle DEG / RAD mode"
              className="min-h-[36px] sm:min-h-[32px] flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold tracking-wider transition-colors border bg-[var(--chip-bg)] hover:border-[var(--border-highlight)] text-[var(--accent-primary)] border-[var(--border-color)] shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
              <span>{angleUnit.toUpperCase()}</span>
            </button>
          )}

          {hasMemory && (
            <span
              title="Memory Register active (MS / M+)"
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold font-mono bg-amber-500/15 text-amber-500 border border-amber-500/30"
            >
              <span className="w-1 h-1 rounded-full bg-amber-400" />
              <span>MEM</span>
            </span>
          )}

          {error && (
            <span className="flex items-center gap-1 text-rose-500 font-sans text-xs bg-rose-500/15 px-2 py-1 rounded-lg border border-rose-500/30 font-semibold">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </span>
          )}
        </div>

        {/* Tactile Tools */}
        <div className="flex items-center gap-1.5 ml-auto">
          {/* Cursor manual step buttons */}
          <div className="flex items-center bg-[var(--chip-bg)] rounded-xl p-0.5 border border-[var(--border-color)] shadow-sm">
            <button
              type="button"
              onClick={() => onCursorMove(Math.max(0, cursorPosition - 1))}
              disabled={cursorPosition <= 0}
              aria-label="Move cursor left"
              className="min-w-[36px] min-h-[36px] sm:min-w-[30px] sm:min-h-[30px] flex items-center justify-center rounded-lg text-[var(--screen-subtext)] hover:text-[var(--screen-text)] disabled:opacity-20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              title="Move cursor left (←)"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="w-[1px] h-4 bg-[var(--border-color)]" />
            <button
              type="button"
              onClick={() => onCursorMove(Math.min(expression.length, cursorPosition + 1))}
              disabled={cursorPosition >= expression.length}
              aria-label="Move cursor right"
              className="min-w-[36px] min-h-[36px] sm:min-w-[30px] sm:min-h-[30px] flex items-center justify-center rounded-lg text-[var(--screen-subtext)] hover:text-[var(--screen-text)] disabled:opacity-20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              title="Move cursor right (→)"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy current result"
            title="Copy value to clipboard"
            className="min-w-[38px] min-h-[38px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--chip-bg)] hover:border-[var(--border-highlight)] text-[var(--screen-subtext)] hover:text-[var(--screen-text)] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Expression Area (Interactive cursor navigation) */}
      <div
        ref={containerRef}
        onClick={handleContainerClick}
        className="my-2 overflow-x-auto whitespace-nowrap scroll-strip font-mono fluid-expression text-[var(--text-secondary)] cursor-text py-1"
      >
        {renderExpressionWithCursor()}
      </div>

      {/* Primary Result Display with fluid sizing & tabular numbers */}
      <div className="flex items-baseline justify-end gap-2 text-right pt-1 select-all tabular-nums">
        {finalResult ? (
          <div
            onClick={handleCopy}
            title="Click to copy result"
            className={`font-mono font-bold tracking-tight text-[var(--screen-text)] cursor-pointer hover:opacity-90 transition-opacity ${getResultFontSize()}`}
          >
            {finalResult}
          </div>
        ) : previewResult && previewResult !== expression && previewResult !== '0' ? (
          <div className="font-mono text-lg sm:text-2xl text-[var(--screen-subtext)] font-medium flex items-center gap-2">
            <span className="opacity-50 text-xs font-sans">LIVE</span>
            <span className="text-[var(--accent-primary)] font-bold">=</span>
            <span className="text-[var(--screen-text)] opacity-85">{previewResult}</span>
          </div>
        ) : (
          <div className="font-mono fluid-result text-[var(--screen-subtext)] opacity-40 font-light">
            0
          </div>
        )}
      </div>
    </div>
  );
};

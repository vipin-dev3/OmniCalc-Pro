import React from 'react';
import { HistoryItem as HistoryItemType } from '../../types/calculator';
import { formatTimestamp } from '../../utils/formatters';
import { Copy, CornerDownLeft, Trash2, Check } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/exportHelper';
import { useToast } from '../../context/ToastContext';

interface HistoryItemProps {
  item: HistoryItemType;
  onRecall: (text: string) => void;
  onDelete: (id: string) => void;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ item, onRecall, onDelete }) => {
  const { showToast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const success = await copyTextToClipboard(text);
    if (success) {
      setCopied(true);
      showToast('Copied to clipboard', 'success');
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="group relative p-3 rounded-xl bg-[var(--input-bg)] border border-[var(--border-color)] transition-all font-mono shadow-sm">
      <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] mb-1">
        <span className="px-1.5 py-0.5 rounded uppercase font-bold tracking-wider bg-[var(--chip-bg)] text-[var(--accent-primary)] border border-[var(--border-color)]">
          {item.mode}
        </span>
        <div className="flex items-center gap-1">
          <span className="tabular-nums">{formatTimestamp(item.timestamp)}</span>
          <button
            type="button"
            onClick={() => onDelete(item.id)}
            aria-label="Delete item from tape"
            title="Delete from tape"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg opacity-75 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 text-[var(--text-muted)] hover:text-rose-400 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expression (Click to recall) */}
      <button
        type="button"
        onClick={() => onRecall(item.expression)}
        title="Recall expression to input"
        className="w-full min-h-[36px] text-left text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] truncate transition-colors py-1"
      >
        {item.expression}
      </button>

      {/* Result (Click to recall result) */}
      <div className="flex items-center justify-between mt-1 pt-1 border-t border-[var(--border-color)] gap-2">
        <button
          type="button"
          onClick={() => onRecall(item.result)}
          title="Recall result into calculator"
          className="min-h-[40px] flex-1 text-sm font-bold text-[var(--input-text)] hover:text-[var(--accent-primary)] transition-colors text-left flex items-center gap-1.5 tabular-nums truncate"
        >
          <span className="truncate">= {item.result}</span>
          <CornerDownLeft className="w-3 h-3 shrink-0 opacity-60 md:opacity-0 md:group-hover:opacity-75 text-[var(--accent-primary)]" />
        </button>

        <button
          type="button"
          onClick={(e) => handleCopy(item.result, e)}
          aria-label="Copy result"
          title="Copy result"
          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};

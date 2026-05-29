import React, { useMemo } from 'react';
import { HistoryEntry } from '../../weather/types/weather';
import { timeAgo } from '../../weather/utils/formatters';
import { useTheme } from '../../settings/context/ThemeContext';
import { styles } from './SearchHistory.styles';

interface Props {
  history: HistoryEntry[];
  onSelect: (city: string) => void;
  onRemove: (id: string) => void;
  onUndo: () => void;
  canUndo: boolean;
}

export const SearchHistory: React.FC<Props> = React.memo(
  ({ history, onSelect, onRemove, onUndo, canUndo }) => {
    const { palette } = useTheme();
    const s = useMemo(() => styles(palette), [palette]);

    if (!history.length && !canUndo) return null;

    return (
      <section style={s.section} aria-label="Search history">
        <div style={s.header}>
          <h3 style={s.title}>Recent Searches</h3>
          <button
            onClick={onUndo}
            aria-label="Undo last removal"
            style={canUndo ? s.undoBtn : { ...s.undoBtn, opacity: 0, pointerEvents: 'none' }}
          >↩ Undo</button>
        </div>

        <ul style={s.list} role="list">
          {history.map(entry => (
            <li key={entry.id} style={s.item}>
              <button onClick={() => onSelect(entry.city)} aria-label={`Search for ${entry.city}`} style={s.selectBtn}>
                <span aria-hidden="true" style={s.pin}>📍</span>
                <span style={s.city}>{entry.city}</span>
                <span style={s.chip}>{entry.country}</span>
                <span style={s.time}>{timeAgo(entry.searchedAt)}</span>
              </button>
              <button onClick={() => onRemove(entry.id)} aria-label={`Remove ${entry.city} from history`} title="Remove" style={s.removeBtn}>×</button>
            </li>
          ))}
        </ul>
      </section>
    );
  }
);
SearchHistory.displayName = 'SearchHistory';

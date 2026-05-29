import React from 'react';
import { useTheme } from '../../settings/context/ThemeContext';
import { styles } from './ErrorMessage.styles';

interface Props { message: string | null; onDismiss: () => void }

export const ErrorMessage: React.FC<Props> = ({ message, onDismiss }) => {
  const { palette } = useTheme();
  const s = styles(palette);
  const visible = !!message;

  return (
    <div style={visible ? s.wrapper : s.wrapperHidden}>
      <div role="alert" aria-live="assertive" style={visible ? s.container : s.containerHidden}>
        <span aria-hidden="true" style={s.icon}>⚠️</span>
        <span style={s.message}>{message}</span>
        <button onClick={onDismiss} aria-label="Dismiss error" style={s.dismiss}>×</button>
      </div>
    </div>
  );
};

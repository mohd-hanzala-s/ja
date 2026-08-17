interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  showValue?: boolean;
  success?: boolean;
}

export function ProgressBar({ value, label, showValue = true, success = false }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div>
      {(label || showValue) && (
        <div className="progress__meta">
          {label ? <span className="label">{label}</span> : <span />}
          {showValue ? <span className="value">{clamped}%</span> : null}
        </div>
      )}
      <div
        className={`progress ${success ? 'progress--success' : ''}`.trim()}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        <div className="progress__fill" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}

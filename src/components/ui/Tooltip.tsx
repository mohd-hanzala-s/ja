import { useId, useState, type ReactNode } from 'react';

interface TooltipProps {
  label: string;
  children: ReactNode;
}

// Hover/focus-revealed tooltip. The child is wrapped; keyboard focus also reveals it.
export function Tooltip({ label, children }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span
      className={`tooltip-wrap ${open ? 'is-open' : ''}`.trim()}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <span className="tooltip" role="tooltip" id={id} aria-hidden={!open}>
        {label}
      </span>
    </span>
  );
}

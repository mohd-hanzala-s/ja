import { useId, useState, type ReactNode } from 'react';
import { ChevronDownIcon } from './Icon';

interface CollapsibleProps {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Collapsible({ title, children, defaultOpen = false }: CollapsibleProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className="collapsible" data-open={open}>
      <button
        type="button"
        className="collapsible__trigger"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{title}</span>
        <ChevronDownIcon className="collapsible__chevron" size={18} />
      </button>
      <div id={`${id}-panel`} className="collapsible__content">
        <div className="collapsible__inner">
          <div className="collapsible__body">{children}</div>
        </div>
      </div>
    </div>
  );
}

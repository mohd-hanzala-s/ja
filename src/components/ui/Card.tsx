import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  padded?: boolean;
  flat?: boolean;
  children: ReactNode;
}

export function Card({
  interactive = false,
  padded = true,
  flat = false,
  className = '',
  children,
  ...rest
}: CardProps) {
  const classes = [
    'card',
    interactive ? 'card--interactive' : '',
    padded ? 'card--pad' : '',
    flat ? 'card--flat' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

export function CardHeader({
  eyebrow,
  title,
  aside,
}: {
  eyebrow?: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="card__header">
      <div>
        {eyebrow ? <div className="card__eyebrow">{eyebrow}</div> : null}
        <div className="card__title">{title}</div>
      </div>
      {aside ? <div>{aside}</div> : null}
    </div>
  );
}

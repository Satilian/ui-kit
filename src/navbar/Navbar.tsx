import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { Menu } from 'lucide-react';
import { cx } from 'class-variance-authority';
import { Button } from '../button/Button';
import { useMediaQuery } from '../hooks/use-media-query';
import s from './styles.module.css';
export interface NavbarProps extends ComponentProps<'nav'> {
  brand?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  toggleLabel?: string;
  breakpoint?: number;
}
export function Navbar({
  brand,
  open,
  defaultOpen = false,
  onOpenChange,
  toggleLabel = 'Toggle navigation',
  breakpoint = 768,
  children,
  className,
  ...props
}: NavbarProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const id = useId();
  const wide = useMediaQuery(
    '(min-width: ' +
      (Number.isFinite(breakpoint) ? Math.max(0, breakpoint) : 768) +
      'px)',
  );
  const active = wide || (open ?? internal);
  return (
    <nav
      aria-label="Main navigation"
      {...props}
      className={cx(s.root, className)}
    >
      <div className={s.header}>
        {brand && <div className={s.brand}>{brand}</div>}
        <Button
          variant="ghost"
          aria-label={toggleLabel}
          aria-controls={id}
          aria-expanded={active}
          style={{ display: wide ? 'none' : undefined }}
          onClick={() => {
            const next = !(open ?? internal);
            if (open === undefined) setInternal(next);
            onOpenChange?.(next);
          }}
        >
          <Menu aria-hidden="true" size={20} />
        </Button>
      </div>
      <div id={id} hidden={!active} inert={!active} className={s.content}>
        {children}
      </div>
    </nav>
  );
}

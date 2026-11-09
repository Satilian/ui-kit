import React, {
  ElementType,
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
} from 'react';
import { cx } from 'class-variance-authority';
import s from './box.module.css';

type BoxOwnProps<E extends ElementType = 'div'> = {
  /** HTML тег или React компонент для рендера */
  as?: E;
  /** Дополнительные CSS классы */
  className?: string;
  /** Дочерние элементы */
  children?: React.ReactNode;
};

type PolymorphicRef<E extends ElementType> = ComponentPropsWithRef<E>['ref'];

export type BoxProps<E extends ElementType = 'div'> = BoxOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof BoxOwnProps> & {
    ref?: PolymorphicRef<E>;
  };

export function Box<E extends ElementType = 'div'>({
  as,
  className,
  children,
  ref,
  ...props
}: BoxProps<E>) {
  const Component = (as || 'div') as ElementType;

  return (
    <Component ref={ref} className={cx(s.box, className)} {...props}>
      {children}
    </Component>
  );
}

/**
 * Полиморфный компонент Box - базовый строительный блок для создания UI.
 *
 * @example
 * // Как div (по умолчанию)
 * <Box>Content</Box>
 *
 * @example
 * // Как section
 * <Box as="section" className="container">Content</Box>
 *
 * @example
 * // Как ссылка
 * <Box as="a" href="/page">Link</Box>
 *
 * @example
 * // Как кнопка
 * <Box as="button" onClick={handler} disabled>Button</Box>
 */
Box.displayName = 'Box';

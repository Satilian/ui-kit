import { cva, type VariantProps } from 'class-variance-authority';
import styles from './modal.module.css';

// CVA для управления вариантами модального окна
export const rootVariants = cva(styles.root, {
  variants: {
    size: {
      s: styles.root_size_s,
      m: styles.root_size_m,
      l: styles.root_size_l,
      xl: styles.root_size_xl,
    },
    position: {
      center: styles.root_position_center,
      full: styles.root_position_full,
      bottom: styles.root_position_bottom,
      top: styles.root_position_top,
      left: styles.root_position_left,
      right: styles.root_position_right,
    },
  },
  defaultVariants: {
    size: 'm',
    position: 'center',
  },
});

export const backdropVariants = cva(styles.backdrop, {
  variants: {},
});

export const wrapperVariants = cva(styles.wrapper, {
  variants: {
    position: {
      center: styles.wrapper_position_center,
      full: styles.wrapper_position_full,
      bottom: styles.wrapper_position_bottom,
      top: styles.wrapper_position_top,
      left: styles.wrapper_position_left,
      right: styles.wrapper_position_right,
    },
    density: {
      large: styles.wrapper_density_large,
      medium: styles.wrapper_density_medium,
    },
  },
  defaultVariants: {
    position: 'center',
    density: 'large',
  },
});

// Типы для вариантов
export type RootVariantProps = VariantProps<typeof rootVariants>;
export type BackdropVariantProps = VariantProps<typeof backdropVariants>;
export type WrapperVariantProps = VariantProps<typeof wrapperVariants>;

export type ModalVariantProps = RootVariantProps & WrapperVariantProps;

/**
 * Основная функция для получения классов для всех слотов модального окна
 * @param position - позиция модального окна (center, full, bottom, top, left, right)
 * @param size - размер модального окна (s, m, l, xl)
 * @param density - плотность паддингов (large, medium)
 * @returns объект с классами для каждого слота
 */
export const modalClasses = ({
  position = 'center',
  size = 'm',
  density = 'large',
}: ModalVariantProps = {}) => ({
  root: rootVariants({ size, position }),
  backdrop: backdropVariants(),
  wrapper: wrapperVariants({ position, density }),
});

export type ModalClasses = ReturnType<typeof modalClasses>;

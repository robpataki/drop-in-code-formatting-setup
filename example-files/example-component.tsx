import type { ButtonHTMLAttributes, Ref } from 'react';
import styles from './example-style.module.css';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: Ref<HTMLButtonElement>;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Optional wrapper class for SCSS consumers (e.g. `.ds-button`). */
  scssClassName?: string;
  /** Set to true to use BEM/SCSS class names instead of CSS Modules. */
  useScssClasses?: boolean;
}

const joinClasses = (
  ...classes: Array<string | false | null | undefined>
): string => classes.filter(Boolean).join(' ');

export const Button = ({
  ref,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  className,
  scssClassName,
  useScssClasses = false,
  children,
  ...rest
}: ButtonProps) => {
  const isInteractiveDisabled = disabled || loading;

  const moduleClasses = joinClasses(
    styles.button,
    styles[variant],
    size !== 'md' && styles[size],
    loading && styles.loading,
    className,
  );

  const scssClasses = joinClasses(
    'ds-button',
    `ds-button--${variant}`,
    `ds-button--${size}`,
    loading && 'ds-button--loading',
    scssClassName,
    className,
  );

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-disabled={isInteractiveDisabled || undefined}
      aria-busy={loading || undefined}
      className={useScssClasses ? scssClasses : moduleClasses}
      {...rest}
    >
      {children}
    </button>
  );
};

import styles from './example-style.module.scss';

const joinClasses = (...classes) => classes.filter(Boolean).join(' ');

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
}) => {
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

import React from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export type ButtonStatus   = 'default' | 'hover' | 'disabled';
export type ButtonType     = 'primary' | 'secondary';
export type ButtonVariant  = 'filled' | 'outlined';
export type ButtonRadius   = 4 | 8 | 16;
export type ButtonIconPos  = 'left' | 'right' | 'none';
export type ButtonSize     = 24 | 28 | 32 | 40 | 48;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?    : string;
  btnType?  : ButtonType;
  variant?  : ButtonVariant;
  radius?   : ButtonRadius;
  iconPos?  : ButtonIconPos;
  size?     : ButtonSize;
  icon?     : React.ReactNode;
  /** Force a specific visual state (used for component-set previews) */
  forceState?: ButtonStatus;
}

// ─── Size map ─────────────────────────────────────────────────────────────────

const SIZE: Record<ButtonSize, {
  height      : number;
  paddingX    : number;
  fontSize    : number;
  iconSize    : number;
  gap         : number;
}> = {
  48: { height: 48, paddingX: 20, fontSize: 16, iconSize: 20, gap: 8  },
  40: { height: 40, paddingX: 16, fontSize: 14, iconSize: 18, gap: 8  },
  32: { height: 32, paddingX: 12, fontSize: 14, iconSize: 16, gap: 6  },
  28: { height: 28, paddingX: 10, fontSize: 12, iconSize: 14, gap: 4  },
  24: { height: 24, paddingX:  8, fontSize: 12, iconSize: 12, gap: 4  },
};

// ─── Default icon (generic placeholder) ──────────────────────────────────────

function DefaultIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 10h6M10 7v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    label     = 'Button',
    btnType   = 'primary',
    variant   = 'filled',
    radius    = 8,
    iconPos   = 'none',
    size      = 40,
    icon,
    forceState,
    disabled,
    style,
    className = '',
    ...rest
  },
  ref,
) {
  const s         = SIZE[size];
  const isDisabled = disabled || forceState === 'disabled';
  const iconNode  = icon ?? (iconPos !== 'none' ? <DefaultIcon size={s.iconSize} /> : null);

  // ── CSS-variable–based styles ──────────────────────────────────────────────

  const baseStyle: React.CSSProperties = {
    display        : 'inline-flex',
    alignItems     : 'center',
    justifyContent : 'center',
    gap            : s.gap,
    height         : s.height,
    paddingLeft    : s.paddingX,
    paddingRight   : s.paddingX,
    borderRadius   : radius,
    fontSize       : s.fontSize,
    fontFamily     : "'Roboto', sans-serif",
    fontWeight     : 500,
    lineHeight     : 1,
    whiteSpace     : 'nowrap',
    cursor         : isDisabled ? 'not-allowed' : 'pointer',
    border         : '1px solid transparent',
    outline        : 'none',
    transition     : 'background 0.15s ease, border-color 0.15s ease, color 0.15s ease',
    userSelect     : 'none',
    ...style,
  };

  // ── Token-driven color map ─────────────────────────────────────────────────

  type TokenSet = { bg: string; text: string; border: string };

  const tokens: Record<ButtonType, Record<ButtonVariant, Record<ButtonStatus, TokenSet>>> = {
    primary: {
      filled: {
        default : { bg: 'var(--color-brand)',          text: '#ffffff',                          border: 'transparent'               },
        hover   : { bg: 'var(--color-brand-hover)',    text: '#ffffff',                          border: 'transparent'               },
        disabled: { bg: 'var(--color-disabled-surface)', text: 'var(--color-text-disabled)',     border: 'transparent'               },
      },
      outlined: {
        default : { bg: 'transparent',                 text: 'var(--color-brand)',               border: 'var(--color-brand)'        },
        hover   : { bg: 'rgba(0,81,255,0.08)',          text: 'var(--color-brand-hover)',         border: 'var(--color-brand-hover)'  },
        disabled: { bg: 'transparent',                 text: 'var(--color-text-disabled)',       border: 'var(--color-text-disabled)'},
      },
    },
    secondary: {
      filled: {
        default : { bg: 'var(--color-surface-3)',      text: 'var(--color-text-primary)',        border: 'transparent'               },
        hover   : { bg: 'var(--color-surface-4)',      text: 'var(--color-text-primary)',        border: 'transparent'               },
        disabled: { bg: 'var(--color-surface-2)',      text: 'var(--color-text-disabled)',       border: 'transparent'               },
      },
      outlined: {
        default : { bg: 'transparent',                 text: 'var(--color-text-secondary)',      border: 'var(--color-border)'       },
        hover   : { bg: 'rgba(255,255,255,0.04)',       text: 'var(--color-text-primary)',        border: 'var(--color-text-disabled)'},
        disabled: { bg: 'transparent',                 text: 'var(--color-text-disabled)',       border: 'var(--color-divider)'      },
      },
    },
  };

  const state   = isDisabled ? 'disabled' : (forceState ?? 'default');
  const colors  = tokens[btnType][variant][state];

  const computedStyle: React.CSSProperties = {
    ...baseStyle,
    backgroundColor : colors.bg,
    color           : colors.text,
    borderColor     : colors.border,
  };

  // ── Hover via CSS data-attribute (avoids forceState clash) ─────────────────
  const hoverColors = tokens[btnType][variant].hover;

  return (
    <button
      ref={ref}
      disabled={isDisabled}
      style={computedStyle}
      className={`btn btn--${btnType} btn--${variant} btn--size-${size} btn--r${radius}${isDisabled ? ' btn--disabled' : ''} ${className}`}
      data-btn-type={btnType}
      data-btn-variant={variant}
      data-hover-bg={hoverColors.bg}
      data-hover-text={hoverColors.text}
      data-hover-border={hoverColors.border}
      {...rest}
    >
      {iconPos === 'left'  && iconNode}
      <span>{label}</span>
      {iconPos === 'right' && iconNode}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;

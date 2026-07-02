import React from "react";

/**
 * Button — the system's action primitive.
 * primary = pure-black 8px-radius CTA (the single brand voltage, used scarcely),
 * secondary = white card with a strong hairline border,
 * tertiary = inline blue text link (never a CTA fill).
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  type = "button",
  iconLeft = null,
  iconRight = null,
  children,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { height: 32, padding: "0 12px", fontSize: 13 },
    md: { height: 40, padding: "0 18px", fontSize: 14 },
    lg: { height: 48, padding: "0 24px", fontSize: 15 },
  };
  const s = sizes[size] || sizes.md;

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: s.height,
    padding: s.padding,
    fontFamily: "var(--font-sans)",
    fontSize: s.fontSize,
    fontWeight: 500,
    lineHeight: 1,
    borderRadius: "var(--radius-md)",
    border: "1px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    whiteSpace: "nowrap",
    transition: "background 120ms ease, border-color 120ms ease, color 120ms ease, opacity 120ms ease",
    outline: "none",
    textDecoration: "none",
    boxSizing: "border-box",
  };

  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      borderColor: "var(--color-primary)",
    },
    secondary: {
      background: "var(--color-surface-card)",
      color: "var(--color-ink)",
      borderColor: "var(--color-hairline-strong)",
    },
    tertiary: {
      background: "transparent",
      color: "var(--color-text-link)",
      borderColor: "transparent",
      padding: 0,
      height: "auto",
    },
  };

  const disabledStyle = disabled ? { opacity: 0.45, pointerEvents: "none" } : {};

  const [pressed, setPressed] = React.useState(false);
  const [hover, setHover] = React.useState(false);

  const interaction = {};
  if (!disabled) {
    if (variant === "primary") {
      interaction.background = pressed ? "var(--color-primary-active)" : "var(--color-primary)";
    } else if (variant === "secondary") {
      interaction.background = hover ? "var(--color-surface-strong)" : "var(--color-surface-card)";
    } else if (variant === "tertiary") {
      interaction.textDecoration = hover ? "underline" : "none";
    }
  }

  return (
    <button
      type={type}
      disabled={disabled}
      style={{ ...base, ...variants[variant], ...interaction, ...disabledStyle, ...style }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}

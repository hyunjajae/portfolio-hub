import React from "react";

/**
 * Card — white surface with a hairline border and the single soft-drop
 * shadow on hover. `interactive` enables the hover lift (for clickable cards).
 */
export function Card({ dark = false, interactive = false, padding = 24, children, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: dark ? "var(--color-surface-dark)" : "var(--color-surface-card)",
        color: dark ? "var(--color-on-dark)" : "var(--color-ink)",
        border: dark ? "1px solid transparent" : "1px solid var(--color-hairline-strong)",
        borderRadius: "var(--radius-lg)",
        padding,
        boxShadow: interactive && hover ? "var(--shadow-soft)" : "none",
        transform: interactive && hover ? "translateY(-2px)" : "translateY(0)",
        transition: "box-shadow 140ms ease, transform 140ms ease",
        boxSizing: "border-box",
        fontFamily: "var(--font-sans)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

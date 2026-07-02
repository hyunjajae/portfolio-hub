import React from "react";

/**
 * TextInput — 44px field, 8px radius, strong hairline that thickens to
 * 2px ink on focus. Supports label, error text, hint, and leading/trailing slots.
 */
export function TextInput({ label, error, hint, leading = null, trailing = null, id, style = {}, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || (label ? `in-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const borderColor = error
    ? "var(--color-semantic-error)"
    : focus
    ? "var(--color-ink)"
    : "var(--color-hairline-strong)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: "var(--font-sans)", ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: 14, fontWeight: 600, color: "var(--color-ink)" }}>
          {label}
        </label>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          height: 44,
          padding: "0 16px",
          background: "var(--color-surface-card)",
          border: `${focus || error ? 2 : 1}px solid ${borderColor}`,
          borderRadius: "var(--radius-md)",
          boxSizing: "border-box",
          transition: "border-color 120ms ease",
        }}
      >
        {leading}
        <input
          id={inputId}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            flex: 1,
            minWidth: 0,
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-sans)",
            fontSize: 16,
            color: "var(--color-ink)",
          }}
          {...rest}
        />
        {trailing}
      </div>
      {error ? (
        <span style={{ fontSize: 13, color: "var(--color-semantic-error)" }}>{error}</span>
      ) : hint ? (
        <span style={{ fontSize: 13, color: "var(--color-muted)" }}>{hint}</span>
      ) : null}
    </div>
  );
}

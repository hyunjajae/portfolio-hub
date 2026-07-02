/**
 * Badge — small uppercase pill (the one place pill geometry is allowed).
 * Neutral by default; `tone` tints for category/status use in the product.
 * (웹사이트 = 블루, 애플리케이션 = 퍼플)
 */
export function Badge({ tone = "neutral", children, style = {}, ...rest }) {
  const tones = {
    neutral: { background: "var(--color-surface-strong)", color: "var(--color-ink)" },
    website: { background: "rgba(13,116,206,0.10)", color: "var(--color-text-link)" },
    app: { background: "rgba(129,69,181,0.10)", color: "var(--color-accent-preview)" },
    success: { background: "rgba(22,163,74,0.12)", color: "var(--color-semantic-success)" },
    warning: { background: "rgba(171,100,0,0.10)", color: "var(--color-accent-warning)" },
    onDark: { background: "rgba(255,255,255,0.10)", color: "var(--color-on-dark)" },
  };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 10px",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--type-caption-uppercase-size)",
        fontWeight: "var(--type-caption-uppercase-weight)",
        lineHeight: "var(--type-caption-uppercase-lh)",
        letterSpacing: "var(--type-caption-uppercase-ls)",
        textTransform: "uppercase",
        borderRadius: "var(--radius-pill)",
        whiteSpace: "nowrap",
        ...tones[tone],
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}

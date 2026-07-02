/**
 * Switch — on/off toggle for visibility (공개/비공개) and similar.
 * On = black primary track.
 */
export function Switch({ checked = false, onChange, disabled = false, style = {}, ...rest }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange && onChange(!checked)}
      style={{
        position: "relative",
        width: 40,
        height: 24,
        flexShrink: 0,
        borderRadius: "var(--radius-pill)",
        border: "none",
        padding: 0,
        cursor: disabled ? "not-allowed" : "pointer",
        background: checked ? "var(--color-primary)" : "var(--color-hairline-strong)",
        opacity: disabled ? 0.5 : 1,
        transition: "background 140ms ease",
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          position: "absolute",
          top: 3,
          left: checked ? 19 : 3,
          width: 18,
          height: 18,
          borderRadius: "var(--radius-full)",
          background: "var(--color-canvas)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
          transition: "left 140ms ease",
        }}
      />
    </button>
  );
}

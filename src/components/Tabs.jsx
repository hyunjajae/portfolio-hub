/**
 * Tabs — the category filter dialect (전체 / 웹사이트 / 애플리케이션).
 * Selected tab is a filled black chip; the rest are quiet gray.
 */
export function Tabs({ tabs = [], value, onChange, style = {} }) {
  return (
    <div style={{ display: "inline-flex", gap: 8, fontFamily: "var(--font-sans)", flexWrap: "wrap", ...style }}>
      {tabs.map((t) => {
        const key = typeof t === "string" ? t : t.value;
        const label = typeof t === "string" ? t : t.label;
        const selected = value === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange && onChange(key)}
            style={{
              height: 36,
              padding: "0 16px",
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              fontWeight: 500,
              lineHeight: 1,
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              border: "1px solid",
              transition: "background 120ms ease, color 120ms ease, border-color 120ms ease",
              background: selected ? "var(--color-primary)" : "var(--color-surface-strong)",
              color: selected ? "var(--color-on-primary)" : "var(--color-body)",
              borderColor: selected ? "var(--color-primary)" : "transparent",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Radio group — single-select. Options render as a vertical (or horizontal,
 * row=true) list of labeled dots. 선택 시 검은 점으로 채워집니다.
 */
export function Radio({ name, options = [], value, onChange, row = false, style = {} }) {
  return (
    <div
      role="radiogroup"
      style={{ display: "flex", flexDirection: row ? "row" : "column", gap: row ? 20 : 12, fontFamily: "var(--font-sans)", ...style }}
    >
      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <label
            key={opt.value}
            style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 16, color: "var(--color-ink)" }}
          >
            <span
              onClick={() => onChange && onChange(opt.value)}
              style={{
                width: 18,
                height: 18,
                borderRadius: "var(--radius-full)",
                border: `${selected ? 5 : 1.5}px solid ${selected ? "var(--color-primary)" : "var(--color-hairline-strong)"}`,
                background: "var(--color-surface-card)",
                boxSizing: "border-box",
                flexShrink: 0,
                transition: "border-width 120ms ease, border-color 120ms ease",
              }}
            />
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={selected}
              onChange={() => onChange && onChange(opt.value)}
              style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
            />
            {opt.label}
          </label>
        );
      })}
    </div>
  );
}

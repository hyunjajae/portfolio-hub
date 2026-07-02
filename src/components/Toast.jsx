/**
 * Toast — brief confirmation (저장/삭제/공개변경 완료). Dark pill by default;
 * `tone="success"` shows a green dot. 표시/숨김은 호출하는 쪽에서 제어합니다.
 */
export function Toast({ tone = "default", children, style = {} }) {
  const dot = {
    default: "var(--color-on-dark-soft)",
    success: "var(--color-semantic-success)",
    error: "var(--color-semantic-error)",
  }[tone];
  return (
    <div
      role="status"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 16px",
        background: "var(--color-surface-dark)",
        color: "var(--color-on-dark)",
        borderRadius: "var(--radius-md)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 500,
        ...style,
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: "var(--radius-full)", background: dot, flexShrink: 0 }} />
      {children}
    </div>
  );
}

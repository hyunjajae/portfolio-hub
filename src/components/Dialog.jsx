import { Button } from "./Button.jsx";

/**
 * Dialog — the confirm modal (e.g. "정말 삭제하시겠습니까?").
 * Centered white card over a dim scrim. Destructive confirm uses a
 * black primary CTA (the brand keeps a single voltage — no red fill).
 */
export function Dialog({ open = true, title, children, confirmLabel = "확인", cancelLabel = "취소", onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(23,23,23,0.32)",
        zIndex: 1000,
        fontFamily: "var(--font-sans)",
        padding: 24,
      }}
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 400,
          background: "var(--color-surface-card)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--color-hairline-strong)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
          padding: 24,
          boxSizing: "border-box",
        }}
      >
        {title && (
          <h3
            style={{
              margin: "0 0 8px",
              fontSize: "var(--type-title-md-size)",
              fontWeight: 600,
              color: "var(--color-ink)",
              letterSpacing: "-0.2px",
            }}
          >
            {title}
          </h3>
        )}
        {children && (
          <div style={{ fontSize: 14, lineHeight: 1.5, color: "var(--color-body)", marginBottom: 20 }}>{children}</div>
        )}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="primary" size="sm" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

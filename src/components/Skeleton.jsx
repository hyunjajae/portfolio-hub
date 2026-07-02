import React from "react";

/**
 * Skeleton — loading placeholder. 모션은 절제된 느린 pulse만 사용(shimmer 없음),
 * prefers-reduced-motion 에서는 멈춥니다.
 *
 * variant="line"  → a single rounded bar (list rows, text lines)
 * variant="card"  → a thumbnail block + badge + title line (project cards)
 * variant="block" → a bare rounded rectangle you size yourself
 */
export function Skeleton({ variant = "line", width, height, radius, count = 1, style = {} }) {
  const kf = "hub-skeleton-pulse";
  React.useEffect(() => {
    if (document.getElementById("hub-skeleton-kf")) return;
    const el = document.createElement("style");
    el.id = "hub-skeleton-kf";
    el.textContent =
      "@keyframes " + kf + "{0%,100%{opacity:1}50%{opacity:.55}}" +
      "@media (prefers-reduced-motion: reduce){.hub-skel{animation:none!important}}";
    document.head.appendChild(el);
  }, []);

  const bar = (w, h, r, key, extra = {}) => (
    <div
      key={key}
      className="hub-skel"
      style={{
        width: w,
        height: h,
        borderRadius: r,
        background: "var(--color-surface-strong)",
        animation: `${kf} 1.6s ease-in-out infinite`,
        ...extra,
      }}
    />
  );

  if (variant === "block") {
    return bar(width || "100%", height || 16, radius || "var(--radius-sm)", "b", style);
  }

  if (variant === "card") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, ...style }}>
        {bar("100%", 0, "var(--radius-lg)", "thumb", { aspectRatio: "4 / 3", height: "auto" })}
        {bar(72, 20, "var(--radius-pill)", "badge")}
        {bar("80%", 16, "var(--radius-sm)", "title")}
      </div>
    );
  }

  const rows = Array.from({ length: count });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, ...style }}>
      {rows.map((_, i) =>
        bar(i === rows.length - 1 && count > 1 ? "60%" : width || "100%", height || 14, radius || "var(--radius-sm)", i)
      )}
    </div>
  );
}

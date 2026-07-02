import { Icon } from "./Icon.jsx";

/* 썸네일 placeholder — 실제 스크린샷이 없을 때(또는 이미지 로드 실패 시) 쓰는
   회색 타일 + 이미지 글리프. src가 있으면 실제 이미지를 object-fit: cover로 표시.
   프로덕션에서는 실제 4:3 / 1:1 스크린샷으로 교체하세요. */
export function Thumb({ ratio = "4 / 3", src, label, alt = "", style = {} }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        style={{ aspectRatio: ratio, width: "100%", objectFit: "cover", display: "block", ...style }}
      />
    );
  }
  return (
    <div
      style={{
        aspectRatio: ratio,
        width: "100%",
        background: "var(--color-surface-strong)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        color: "var(--color-muted-soft)",
        ...style,
      }}
    >
      <Icon name="image" size={28} strokeWidth={1.5} />
      {label && (
        <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--color-muted)" }}>{label}</span>
      )}
    </div>
  );
}

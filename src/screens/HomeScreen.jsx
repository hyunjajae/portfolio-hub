import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../context/ProjectsContext.jsx";
import { PROFILE } from "../data/profile.js";
import { Badge } from "../components/Badge.jsx";
import { Tabs } from "../components/Tabs.jsx";
import { Card } from "../components/Card.jsx";
import { Icon } from "../components/Icon.jsx";
import { Thumb } from "../components/Thumb.jsx";

/* S-01 홈(공개). 스카이블루 히어로 워시 위 프로필 + 소개, 카테고리 필터 탭,
   그리고 프로젝트 카드 그리드. */
const catLabel = { website: "웹사이트", app: "애플리케이션" };
const catTone = { website: "website", app: "app" };

export default function HomeScreen() {
  const { projects } = useProjects();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");

  // 홈에는 공개(isVisible) 프로젝트만, sortOrder 순으로 노출
  const visible = projects.filter((p) => p.isVisible).sort((a, b) => a.sortOrder - b.sortOrder);
  const shown = filter === "all" ? visible : visible.filter((p) => p.category === filter);

  return (
    <div style={{ background: "var(--color-canvas)", minHeight: "100%", fontFamily: "var(--font-sans)" }}>
      {/* Hero — 이 사이트에서 스카이블루 워시가 쓰이는 유일한 곳 */}
      <div style={{ background: "var(--gradient-hero-sky)", paddingTop: 64, paddingBottom: 72 }}>
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "var(--radius-full)",
              overflow: "hidden",
              background: "var(--color-surface-strong)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
            }}
          >
            <img
              src={PROFILE.profileImageUrl}
              alt={PROFILE.displayName}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 30%", display: "block" }}
            />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 40, fontWeight: 600, letterSpacing: "-1.2px", color: "var(--color-ink)" }}>
              {PROFILE.displayName}
            </h1>
            <button
              onClick={() => window.open(PROFILE.instagramUrl, "_blank")}
              style={{
                marginTop: 10,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "var(--color-surface-card)",
                border: "1px solid var(--color-hairline-strong)",
                borderRadius: "var(--radius-pill)",
                padding: "6px 14px",
                fontSize: 14,
                fontWeight: 500,
                color: "var(--color-ink)",
                cursor: "pointer",
              }}
            >
              <Icon name="instagram" size={16} /> @{PROFILE.instagramHandle}{" "}
              <Icon name="external-link" size={13} style={{ color: "var(--color-muted)" }} />
            </button>
          </div>
          <p style={{ margin: "4px 0 0", fontSize: 18, fontWeight: 600, color: "var(--color-ink)", letterSpacing: "-0.3px" }}>
            {PROFILE.introShort}
          </p>
          <p
            style={{
              margin: 0,
              maxWidth: 560,
              fontSize: 16,
              lineHeight: 1.6,
              color: "var(--color-body)",
              whiteSpace: "pre-line",
            }}
          >
            {PROFILE.introDetail}
          </p>
        </div>
      </div>

      {/* Projects */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 24px 80px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 28,
          }}
        >
          <Tabs
            value={filter}
            onChange={setFilter}
            tabs={[
              { label: "전체", value: "all" },
              { label: "웹사이트", value: "website" },
              { label: "애플리케이션", value: "app" },
            ]}
          />
          <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: "var(--color-muted)" }}>
            {shown.length} projects
          </span>
        </div>

        {shown.length === 0 ? (
          <div style={{ padding: "64px 0", textAlign: "center", color: "var(--color-muted)", fontSize: 15 }}>
            {visible.length === 0 ? "아직 등록된 프로젝트가 없어요" : "해당 카테고리의 프로젝트가 없어요"}
          </div>
        ) : (
          <div className="project-grid">
            {shown.map((p) => (
              <Card
                key={p.id}
                interactive
                padding={0}
                onClick={() => window.open(p.linkUrl, "_blank")}
                style={{ overflow: "hidden", cursor: "pointer", display: "flex", flexDirection: "column" }}
              >
                <Thumb src={p.thumbnailUrl} label={p.thumbnailUrl ? undefined : p.title} alt={p.title} />
                <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                  <Badge tone={catTone[p.category]}>{catLabel[p.category]}</Badge>
                  <div style={{ fontSize: 16, fontWeight: 600, color: "var(--color-ink)", letterSpacing: "-0.2px" }}>
                    {p.title}
                  </div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 14,
                      fontWeight: 500,
                      color: "var(--color-text-link)",
                    }}
                  >
                    바로가기 <Icon name="chevron-right" size={15} />
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--color-hairline)", padding: "32px 24px" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 14, color: "var(--color-body)" }}>© 2026 {PROFILE.instagramHandle}</span>
          <button
            onClick={() => navigate("/admin/login")}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: "var(--color-muted)" }}
          >
            관리자
          </button>
        </div>
      </footer>
    </div>
  );
}

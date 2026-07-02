import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../context/ProjectsContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Button } from "../components/Button.jsx";
import { Badge } from "../components/Badge.jsx";
import { Switch } from "../components/Switch.jsx";
import { Dialog } from "../components/Dialog.jsx";
import { Icon } from "../components/Icon.jsx";
import { Thumb } from "../components/Thumb.jsx";

/* S-03 관리자 대시보드. 프로젝트 행 목록(드래그 핸들·공개 토글·수정/삭제).
   삭제는 확인 다이얼로그, 토글/삭제/저장은 토스트로 안내. */
const catLabel = { website: "웹사이트", app: "애플리케이션" };
const catTone = { website: "website", app: "app" };

const iconBtn = {
  width: 34,
  height: 34,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  background: "var(--color-surface-card)",
  border: "1px solid var(--color-hairline-strong)",
  borderRadius: "var(--radius-md)",
  cursor: "pointer",
  color: "var(--color-body)",
};

export default function DashboardScreen() {
  const { projects, toggleVisible, removeProject } = useProjects();
  const { showToast } = useToast();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(null); // 삭제 대기 중인 프로젝트

  const sorted = [...projects].sort((a, b) => a.sortOrder - b.sortOrder);

  const onToggle = (id) => {
    toggleVisible(id);
    showToast("공개 상태가 변경되었습니다");
  };
  const doDelete = () => {
    removeProject(confirm.id);
    showToast("삭제되었습니다");
    setConfirm(null);
  };
  const onLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={{ minHeight: "100%", background: "var(--color-canvas-soft)", fontFamily: "var(--font-sans)" }}>
      {/* 상단바 */}
      <div style={{ background: "var(--color-canvas)", borderBottom: "1px solid var(--color-hairline)", height: 64, display: "flex", alignItems: "center" }}>
        <div style={{ maxWidth: 960, width: "100%", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.3px", color: "var(--color-ink)" }}>허브 관리자</span>
          <button
            onClick={onLogout}
            style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "var(--color-body)", fontSize: 14, fontWeight: 500 }}
          >
            <Icon name="log-out" size={16} /> 로그아웃
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 24px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 600, letterSpacing: "-0.8px", color: "var(--color-ink)" }}>프로젝트</h1>
            <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--color-body)" }}>{projects.length}개 등록됨</p>
          </div>
          <Button variant="primary" iconLeft={<Icon name="plus" size={16} />} onClick={() => navigate("/admin/new")}>
            새 프로젝트
          </Button>
        </div>

        {projects.length === 0 ? (
          <div style={{ background: "var(--color-surface-card)", border: "1px dashed var(--color-hairline-strong)", borderRadius: "var(--radius-lg)", padding: "56px 24px", textAlign: "center" }}>
            <p style={{ margin: "0 0 16px", color: "var(--color-body)", fontSize: 15 }}>등록된 프로젝트가 없습니다. 새 프로젝트를 추가해보세요.</p>
            <Button variant="primary" iconLeft={<Icon name="plus" size={16} />} onClick={() => navigate("/admin/new")}>
              새 프로젝트
            </Button>
          </div>
        ) : (
          <div style={{ background: "var(--color-surface-card)", border: "1px solid var(--color-hairline-strong)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
            {sorted.map((p, i) => (
              <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderTop: i === 0 ? "none" : "1px solid var(--color-hairline)" }}>
                <span style={{ color: "var(--color-muted-soft)", cursor: "grab", display: "flex" }} title="드래그로 순서 변경">
                  <Icon name="grip-vertical" size={18} />
                </span>
                <div style={{ width: 56, height: 42, borderRadius: "var(--radius-sm)", overflow: "hidden", flexShrink: 0 }}>
                  <Thumb ratio="4 / 3" src={p.thumbnailUrl} alt={p.title} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {p.title}
                  </div>
                  <div style={{ marginTop: 4 }}>
                    <Badge tone={catTone[p.category]}>{catLabel[p.category]}</Badge>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, width: 96 }}>
                  <Switch checked={p.isVisible} onChange={() => onToggle(p.id)} />
                  <span style={{ fontSize: 13, color: p.isVisible ? "var(--color-ink)" : "var(--color-muted)" }}>
                    {p.isVisible ? "공개" : "비공개"}
                  </span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button onClick={() => navigate(`/admin/edit/${p.id}`)} title="수정" style={iconBtn}>
                    <Icon name="pencil" size={16} />
                  </button>
                  <button onClick={() => setConfirm(p)} title="삭제" style={{ ...iconBtn, color: "var(--color-body)" }}>
                    <Icon name="trash-2" size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {confirm && (
        <Dialog title="정말 삭제하시겠습니까?" confirmLabel="삭제" cancelLabel="취소" onConfirm={doDelete} onCancel={() => setConfirm(null)}>
          "{confirm.title}" 프로젝트를 삭제합니다. 이 작업은 되돌릴 수 없어요.
        </Dialog>
      )}
    </div>
  );
}

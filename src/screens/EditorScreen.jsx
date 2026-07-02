import { useState } from "react";
import { useNavigate, useParams, Navigate } from "react-router-dom";
import { useProjects } from "../context/ProjectsContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { Button } from "../components/Button.jsx";
import { TextInput } from "../components/TextInput.jsx";
import { Radio } from "../components/Radio.jsx";
import { Switch } from "../components/Switch.jsx";
import { Icon } from "../components/Icon.jsx";
import { Thumb } from "../components/Thumb.jsx";

/* S-04 프로젝트 추가/수정. 수정 시 기존 값 프리필. 제목 + http(s) URL 검증.
   저장하면 대시보드로 돌아가고 성공 토스트를 띄웁니다. */
export default function EditorScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProject, addProject, updateProject } = useProjects();
  const { showToast } = useToast();

  const project = id ? getProject(id) : null;
  const editing = !!id;

  const [title, setTitle] = useState(project?.title || "");
  const [category, setCategory] = useState(project?.category || "website");
  const [linkUrl, setLinkUrl] = useState(project?.linkUrl || "");
  const [thumbnailUrl, setThumbnailUrl] = useState(project?.thumbnailUrl || "");
  const [isVisible, setVisible] = useState(project?.isVisible ?? true);
  const [errors, setErrors] = useState({});

  // 수정 URL인데 해당 프로젝트가 없으면 대시보드로 돌려보냄
  if (editing && !project) return <Navigate to="/admin" replace />;

  // 이미지 업로드: 백엔드 스토리지가 없어 파일을 data URL로 읽어 미리보기 + 저장합니다.
  // (실제 배포에서는 Supabase Storage 등에 올리고 반환된 URL을 저장하세요.)
  const onPickImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setThumbnailUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const save = () => {
    const e = {};
    if (!title.trim()) e.title = "제목을 입력하세요";
    else if (title.length > 50) e.title = "50자 이하로 입력하세요";
    if (!/^https?:\/\/.+/.test(linkUrl)) e.linkUrl = "http(s):// 형식의 URL을 입력하세요";
    setErrors(e);
    if (Object.keys(e).length === 0) {
      const payload = { title: title.trim(), category, linkUrl, thumbnailUrl, isVisible };
      if (editing) updateProject(project.id, payload);
      else addProject(payload);
      showToast("저장되었습니다");
      navigate("/admin");
    }
  };

  return (
    <div style={{ minHeight: "100%", background: "var(--color-canvas-soft)", fontFamily: "var(--font-sans)" }}>
      <div style={{ background: "var(--color-canvas)", borderBottom: "1px solid var(--color-hairline)", height: 64, display: "flex", alignItems: "center" }}>
        <div style={{ maxWidth: 720, width: "100%", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 600, color: "var(--color-ink)" }}>
            <button onClick={() => navigate("/admin")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-body)", display: "flex" }}>
              <Icon name="arrow-left" size={18} />
            </button>
            {editing ? "프로젝트 수정" : "프로젝트 추가"}
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="secondary" size="sm" onClick={() => navigate("/admin")}>
              취소
            </Button>
            <Button variant="primary" size="sm" onClick={save}>
              저장
            </Button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 24px 64px", display: "flex", flexDirection: "column", gap: 24 }}>
        <TextInput
          label="제목 *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="예: 졸음 감지 알람 사이트"
          error={errors.title}
          hint={!errors.title ? `${title.length}/50` : undefined}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "var(--color-ink)" }}>카테고리 *</span>
          <Radio
            name="category"
            row
            value={category}
            onChange={setCategory}
            options={[
              { label: "웹사이트", value: "website" },
              { label: "애플리케이션", value: "app" },
            ]}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "var(--color-ink)" }}>썸네일 이미지 *</span>
          <div style={{ display: "flex", gap: 16, alignItems: "stretch" }}>
            <div style={{ width: 160, borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--color-hairline-strong)" }}>
              <Thumb ratio="4 / 3" src={thumbnailUrl} alt="썸네일 미리보기" />
            </div>
            <label
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                border: "1px dashed var(--color-hairline-strong)",
                borderRadius: "var(--radius-md)",
                color: "var(--color-body)",
                cursor: "pointer",
                background: "var(--color-surface-card)",
              }}
            >
              <Icon name="upload" size={22} strokeWidth={1.5} />
              <span style={{ fontSize: 14 }}>이미지 업로드</span>
              <span style={{ fontSize: 12, color: "var(--color-muted)" }}>jpg · png · webp · 5MB 이하</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onPickImage} style={{ display: "none" }} />
            </label>
          </div>
        </div>

        <TextInput
          label="바로가기 URL *"
          value={linkUrl}
          onChange={(e) => setLinkUrl(e.target.value)}
          placeholder="https://example.com"
          error={errors.linkUrl}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0", borderTop: "1px solid var(--color-hairline)" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-ink)" }}>공개 여부</div>
            <div style={{ fontSize: 13, color: "var(--color-muted)" }}>{isVisible ? "홈에 노출됩니다" : "비공개 상태로 저장됩니다"}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Switch checked={isVisible} onChange={setVisible} />
            <span style={{ fontSize: 13, color: isVisible ? "var(--color-ink)" : "var(--color-muted)" }}>{isVisible ? "공개" : "비공개"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

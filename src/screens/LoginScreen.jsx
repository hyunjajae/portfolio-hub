import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Button } from "../components/Button.jsx";
import { TextInput } from "../components/TextInput.jsx";
import { Icon } from "../components/Icon.jsx";

/* S-02 관리자 로그인. 중앙 카드, 실패 시 인라인 에러.
   로그인: 아이디 "admin" + 비밀번호 "admin" (백엔드 없는 데모 인증). */
export default function LoginScreen() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (login(id, pw)) {
      setError("");
      navigate("/admin");
    } else {
      setError("아이디 또는 비밀번호가 올바르지 않습니다");
    }
  };

  return (
    <div
      style={{
        minHeight: "100%",
        background: "var(--color-canvas-soft)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        fontFamily: "var(--font-sans)",
      }}
    >
      <div style={{ width: "100%", maxWidth: 380 }}>
        <button
          onClick={() => navigate("/")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--color-muted)",
            fontSize: 13,
            marginBottom: 20,
          }}
        >
          <Icon name="arrow-left" size={15} /> 홈으로
        </button>
        <div
          style={{
            background: "var(--color-surface-card)",
            border: "1px solid var(--color-hairline-strong)",
            borderRadius: "var(--radius-lg)",
            padding: 32,
          }}
        >
          <h1 style={{ margin: "0 0 24px", fontSize: 22, fontWeight: 600, letterSpacing: "-0.5px", color: "var(--color-ink)" }}>
            관리자 로그인
          </h1>
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <TextInput label="아이디" value={id} onChange={(e) => setId(e.target.value)} placeholder="아이디" autoFocus />
            <TextInput
              label="비밀번호"
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="비밀번호"
              error={error || undefined}
            />
            <Button variant="primary" type="submit" style={{ width: "100%", marginTop: 4 }}>
              로그인
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

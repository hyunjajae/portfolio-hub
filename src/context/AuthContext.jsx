import { createContext, useContext, useState } from "react";

/* 관리자 인증 컨텍스트.
   ⚠️ 지금은 백엔드가 없어서 "클라이언트 사이드 데모 인증"입니다.
   실제 배포에서는 반드시 서버 인증(세션/JWT + 비밀번호 해시 비교)으로 교체하세요.
   지금 로그인 규칙: 아이디 "admin" + 비밀번호 "admin". */
const SESSION_KEY = "hub_admin_session";
const ADMIN_ID = "admin"; // TODO: 백엔드 인증으로 교체
const ADMIN_PASSWORD = "admin"; // TODO: 백엔드 인증으로 교체

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // 로그인 상태는 탭 세션(sessionStorage)에 보관 → 탭을 닫으면 로그아웃
  const [isAuthed, setIsAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");

  const login = (id, pw) => {
    if (id.trim() === ADMIN_ID && pw === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setIsAuthed(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setIsAuthed(false);
  };

  return <AuthContext.Provider value={{ isAuthed, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth는 AuthProvider 안에서만 사용할 수 있어요");
  return ctx;
}

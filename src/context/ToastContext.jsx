import { createContext, useContext, useRef, useState } from "react";
import { Toast } from "../components/Toast.jsx";

/* 토스트 메시지 컨텍스트. 어느 화면에서든 showToast("...")를 부르면
   화면 하단 중앙에 잠깐(약 2.2초) 떠올랐다가 사라집니다. */
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState(null);
  const timer = useRef(null);

  const showToast = (m) => {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 2200);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {msg && (
        <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 1100 }}>
          <Toast tone="success">{msg}</Toast>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast는 ToastProvider 안에서만 사용할 수 있어요");
  return ctx;
}

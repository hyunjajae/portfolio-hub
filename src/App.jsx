import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { ProjectsProvider } from "./context/ProjectsContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import HomeScreen from "./screens/HomeScreen.jsx";
import LoginScreen from "./screens/LoginScreen.jsx";
import DashboardScreen from "./screens/DashboardScreen.jsx";
import EditorScreen from "./screens/EditorScreen.jsx";

/* 로그인 안 된 상태로 관리자 경로 접근 시 로그인 화면으로 리다이렉트 */
function RequireAuth({ children }) {
  const { isAuthed } = useAuth();
  if (!isAuthed) return <Navigate to="/admin/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <ProjectsProvider>
        <ToastProvider>
          <Routes>
            {/* 공개 */}
            <Route path="/" element={<HomeScreen />} />
            {/* 관리자 */}
            <Route path="/admin/login" element={<LoginScreen />} />
            <Route path="/admin" element={<RequireAuth><DashboardScreen /></RequireAuth>} />
            <Route path="/admin/new" element={<RequireAuth><EditorScreen /></RequireAuth>} />
            <Route path="/admin/edit/:id" element={<RequireAuth><EditorScreen /></RequireAuth>} />
            {/* 그 외 → 홈 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </ProjectsProvider>
    </AuthProvider>
  );
}

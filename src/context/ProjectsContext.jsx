import { createContext, useContext, useEffect, useState } from "react";
import { loadProjects, persistProjects, newId } from "../data/projectsStore.js";

/* 프로젝트 목록을 앱 전역에서 공유하는 컨텍스트.
   projects가 바뀔 때마다 자동으로 localStorage에 저장합니다. */
const ProjectsContext = createContext(null);

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(() => loadProjects());

  useEffect(() => {
    persistProjects(projects);
  }, [projects]);

  const addProject = (data) => {
    setProjects((prev) => [
      ...prev,
      { ...data, id: newId(), sortOrder: prev.length, createdAt: Date.now(), updatedAt: Date.now() },
    ]);
  };

  const updateProject = (id, data) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...data, updatedAt: Date.now() } : p)));
  };

  const removeProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const toggleVisible = (id) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, isVisible: !p.isVisible } : p)));
  };

  const getProject = (id) => projects.find((p) => p.id === id);

  return (
    <ProjectsContext.Provider
      value={{ projects, setProjects, addProject, updateProject, removeProject, toggleVisible, getProject }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error("useProjects는 ProjectsProvider 안에서만 사용할 수 있어요");
  return ctx;
}

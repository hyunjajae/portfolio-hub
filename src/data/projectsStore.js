/* 프로젝트 데이터 저장소 (localStorage 기반).
   ─────────────────────────────────────────────────────────────
   지금은 백엔드 없이 브라우저 localStorage에 저장합니다.
   나중에 Supabase 등 실제 DB로 바꾸려면 이 파일의 load/persist 함수만
   서버 호출로 교체하면 나머지 화면 코드는 그대로 동작합니다. */

const STORAGE_KEY = "hub_projects_v1";

// 첫 방문 시 보여줄 시드 데이터 (시안의 예시 프로젝트들)
export const SEED = [
  { id: "p1", title: "졸음 감지 알람 사이트", category: "website", thumbnailUrl: "", linkUrl: "https://example.com/drowsy", isVisible: true, sortOrder: 0 },
  { id: "p2", title: "오늘의 최애 뽑기", category: "website", thumbnailUrl: "", linkUrl: "https://example.com/pick", isVisible: true, sortOrder: 1 },
  { id: "p3", title: "프로미스나인 바이러스 앱", category: "app", thumbnailUrl: "", linkUrl: "https://example.com/virus", isVisible: true, sortOrder: 2 },
  { id: "p4", title: "손 인식 밈 퍼즐", category: "app", thumbnailUrl: "", linkUrl: "https://example.com/puzzle", isVisible: true, sortOrder: 3 },
  { id: "p5", title: "손 인식 음악 재생기", category: "app", thumbnailUrl: "", linkUrl: "https://example.com/handmusic", isVisible: false, sortOrder: 4 },
];

export function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("프로젝트 불러오기 실패, 시드 데이터 사용:", e);
  }
  return SEED;
}

export function persistProjects(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    // 이미지(data URL)를 많이 넣으면 localStorage 용량(약 5MB)을 넘을 수 있습니다.
    console.warn("프로젝트 저장 실패:", e);
  }
}

// 간단한 고유 ID 생성기
export function newId() {
  return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

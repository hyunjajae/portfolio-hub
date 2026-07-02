/* 프로필 콘텐츠 (단일 레코드).
   확정 시안 기준 값. 나중에 관리자에서 편집하게 하려면 이 값을 DB/스토리지로 옮기면 됩니다. */
export const PROFILE = {
  displayName: "김현규",
  instagramHandle: "gimhyungyu", // 화면에 "@gimhyungyu" 로 표시
  instagramUrl: "https://www.instagram.com/gimhyungyu", // 핸들 버튼 클릭 시 열리는 실제 링크
  profileImageUrl: "/profile.jpg",
  introShort: "바이브코딩, 근데 이제 프로미스나인을 곁들인.",
  // 줄바꿈은 \n 으로 저장하고 화면에서 white-space: pre-line 으로 렌더합니다.
  introDetail:
    "인스타그램 릴스 크리에이터이자 개발자. 프로미스나인을 엮은 각종\n웹·앱 프로젝트를 만들고 여기에 모아둡니다.",
};

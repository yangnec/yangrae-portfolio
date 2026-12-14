// Korean content. Must keep the same shape as en.ts.
// Shared values (contact details, links, cover images) come from en.ts.
// Written as natural Korean copy, not a line-by-line translation of en.ts.
import * as en from "./en";
import type { Credit } from "./en";

export type { Credit } from "./en";

export const idPrefix: string = "ko-";

export const site = {
  ...en.site,
  title: "음악 프로듀서 · DJ · 크리에이터",
  location: "대한민국 서울",
  description:
    "서울에서 활동하는 음악 프로듀서이자 DJ 조양래의 포트폴리오. 런던과 유럽에서 프로듀싱, DJ 공연, 해외 아티스트 협업 경력을 쌓았습니다.",
  heroHeadline: "음악과 문화, 그리고 아이디어를 연결합니다.",
  heroText:
    "프로듀서이자 DJ로 음악을 만들고, 무대에 서고, 해외 아티스트들과 함께 일해 왔습니다. 런던과 유럽에서 경력을 쌓았고, 지금은 서울에서 활동하고 있습니다.",
};

// Korean overrides per credit id. Artist names, covers and links stay as in en.ts.
const creditKo: Record<string, Partial<Credit>> = {
  "kyle-whos-taking-you-home": { role: "기타", note: "공식 크레딧" },
  "chillmonday-wish": { role: "본인 발매곡" },
  "chillmonday-anything-can-happen": { role: "본인 발매곡" },
  "the-gil": { title: "단편 영화", role: "음악 편곡" },
  "mantra-of-the-cosmos-domino-bones": { role: "어시스턴트 엔지니어" },
  "novation-launchpad-sample-pack": {
    title: "아마피아노 / 아프로비츠 샘플 팩",
    role: "샘플 제작",
    note: "판매용 샘플 팩의 사운드 디자인과 제작.",
  },
};

// Default Korean wording for roles that repeat across many credits.
const roleKo: Record<string, string> = {
  "Music Production": "프로듀싱",
};

const localise = (list: Credit[]): Credit[] =>
  list.map((credit) => ({
    ...credit,
    role: roleKo[credit.role] ?? credit.role,
    ...creditKo[credit.id],
  }));

export const musicCredits: Credit[] = localise(en.musicCredits);
export const secondaryCredits: Credit[] = localise(en.secondaryCredits);

export const musicSummary = {
  heading: "Selected Works",
  umbrella: "프로듀싱 · 기타 · 보컬 에디팅 · 믹스 어시스트 · 편곡",
  intro:
    "하우스, UK 개러지, 드럼 앤 베이스부터 힙합, R&B, 아프로비츠, 팝까지 장르를 가리지 않고 해외 아티스트의 곡과 독립 발매작의 프로듀싱, 레코딩에 참여했습니다.",
  stats: [
    "프로듀싱 경력 약 10년",
    "발매 프로젝트 20개 이상 참여",
    "해외 아티스트·프로듀서와 협업",
  ],
};

export const performance = {
  heading: "공연 이력",
  intro:
    "영국과 유럽의 30개가 넘는 도시에서 DJ로 공연했습니다. 스타디움부터 미술관, 클럽, 라디오까지 다양한 무대에 섰습니다.",
  note: "",
  venues: [
    { name: "Wembley Stadium", location: "런던", detail: "VIP 라운지 DJ" },
    { name: "Tottenham Hotspur Stadium", location: "런던", detail: "VIP 라운지 DJ" },
    { name: "Tate Modern", location: "런던" },
    { name: "Victoria & Albert Museum", location: "런던" },
    { name: "Heaven", location: "런던" },
    { name: "Ministry of Sound", location: "런던" },
    { name: "NTS Radio", location: "런던" },
    { name: "Seoul Therapy", location: "런던 / 파리 / 마드리드" },
  ],
};

export const internationalProjects = {
  heading: "해외 음악 프로젝트",
  description:
    "한국 아티스트의 해외 투어와 공연, 레코딩 현장에서 아티스트와 현지 팀 사이의 커뮤니케이션을 담당했습니다.",
  projects: [
    { title: "TXT 유럽 투어", role: "한영 통역" },
    { title: "ATEEZ 런던 콘서트", role: "한영 통역" },
    { title: "AOMG 유럽 투어", role: "한영 통역" },
    { title: "Sion 유럽 투어", role: "한영 통역" },
    { title: "Yugyeom 런던", role: "한영 통역" },
    { title: "LUNA 런던", role: "한영 통역" },
    { title: "JAURIM — Abbey Road Studios", role: "레코딩 세션 통역" },
  ],
  positioning: [
    "음악 산업 현장 경험",
    "한국과 해외 팀 사이의 소통",
    "아티스트·제작진과의 협업",
    "공연과 레코딩 현장 실무",
  ],
};

export const creativeProjects = {
  heading: "프로젝트와 비즈니스",
  vibelab: {
    title: "VibeLab Music",
    roles: "대표 · 음악 교육 · 콘텐츠 · 마케팅",
    description:
      "직접 만든 음악 교육 브랜드입니다. 브랜드 기획부터 커리큘럼, 숏폼 콘텐츠, 1:1 레슨까지 운영하고 있습니다.",
    skills: [
      "브랜드 기획",
      "커리큘럼 설계",
      "숏폼 콘텐츠 제작",
      "프로듀싱·DJ 교육",
      "디지털 마케팅·SNS 전략",
      "팔로워 성장",
      "1:1 레슨·멘토링",
    ],
    stats: [
      { value: "210만+", label: "인스타그램 릴스 누적 조회수" },
      { value: "60.3만", label: "최고 조회수 릴스" },
      { value: "1만", label: "인스타그램 최대 팔로워" },
    ],
  },
  events: {
    title: "영국 K-pop 파티 이벤트",
    roles: "이벤트 기획 · 조율 · DJ",
    description:
      "영국 여러 도시에서 열린 K-pop 파티 이벤트의 기획, 조율, 진행 지원을 맡았고, DJ로도 참여했습니다.",
  },
  saba: {
    title: "SABA — SNS 운영 · 마케팅",
    roles: "SNS 운영 · 마케팅",
    period: "2024년 8월 – 2025년 1월",
    description:
      "SNS 계정을 운영하면서 콘텐츠 기획부터 촬영, 편집, 업로드까지 직접 맡았습니다. 런던의 마이크로·푸드 인플루언서 30명 이상이 참여한 이벤트를 준비했고, QR 가입과 이메일 마케팅을 연결한 멤버십 프로그램을 만들어 재방문을 늘렸습니다.",
    stats: [
      { value: "80만+", label: "SNS 콘텐츠 오가닉 노출" },
      { value: "30+", label: "인플루언서 게시물" },
      { value: "250+", label: "수집한 고객 이메일" },
    ],
  },
  sound: {
    title: "Novation Launchpad — 샘플 제작",
    roles: "사운드 디자인 · 샘플 제작",
    description: "Novation Launchpad용 아마피아노·아프로비츠 샘플 팩 제작에 참여했습니다.",
    skills: ["사운드 디자인", "오디오 편집", "신스 프로그래밍", "편곡", "보컬 에디팅·튜닝"],
    tools: en.creativeProjects.sound.tools,
  },
};

export const education = {
  heading: "강의 · 워크숍",
  teaching: [
    { org: "VibeLab", role: "대표 / 프로듀싱 강사" },
    { org: "Mixroom", role: "DJ 강사" },
    { org: "JAM Music Academy", role: "미디 · 프로듀싱 강사" },
    { org: "Lion Music", role: "미디 · 프로듀싱 강사" },
    { org: "ACE Studio — IMSTA FESTA Seoul 2026", role: "시연 강사" },
  ],
  additional: [
    "프로듀싱 개인 레슨",
    "DJ 개인 레슨",
    "프로듀싱 멘토링",
    "온라인 마스터클래스",
    "커리큘럼 개발",
    "교육 콘텐츠 제작",
  ],
  aceStudio: "IMSTA FESTA Seoul 2026에 초청받아 ACE Studio 시연 강의를 진행했습니다.",
};

export const about = {
  heading: "About",
  bio: [
    "조양래는 음악 프로듀서이자 DJ입니다. 곡을 만들고, 무대에 서고, 해외 아티스트들과 함께 일하며 경력을 쌓아 왔습니다.",
    "경력의 상당 부분을 런던과 유럽에서 보냈습니다. 해외 아티스트의 레코딩 작업에 참여했고, 30개가 넘는 도시에서 DJ로 공연했으며, 한국 아티스트의 해외 투어와 레코딩 현장에서 통역을 맡았습니다.",
    "음악 활동과 함께 교육 브랜드와 여러 프로젝트를 꾸려 왔고, 현장에서 쌓은 경험을 콘텐츠와 강의로 나누고 있습니다.",
    "지금은 서울에서 활동하고 있습니다.",
  ],
  expertise: [
    {
      title: "음악 프로덕션 · 레코딩",
      items: "프로듀싱, 편곡, 기타, 레코딩 지원, 보컬 에디팅",
    },
    {
      title: "DJ · 공연",
      items: "DJ 공연, 선곡, 해외 이벤트, 라이브 무대",
    },
    {
      title: "해외 음악 프로젝트",
      items: "한영 통역, 현지 팀과의 소통, 아티스트 협업",
    },
    {
      title: "교육 · 크리에이티브 비즈니스",
      items: "음악 교육, 콘텐츠 전략, 커리큘럼 개발, 디지털 마케팅",
    },
  ],
  education: [
    { school: "호원대학교", detail: "실용음악과 베이스 전공" },
    { school: "Ravensbourne University London", detail: "BA (Hons) Music Production" },
    { school: "University of Surrey", detail: "Creative Music Technology 일부 과정 이수" },
    { school: "Google", detail: "디지털 마케팅 & 이커머스 Professional Certificate" },
  ],
  military: {
    detail: "의무경찰 경찰악대 — 베이스",
    note: "",
  },
};

export const collaborations = [
  { label: "크레딧 · 프로젝트", names: en.collaborations[0].names },
  { label: "음악 산업 · 투어", names: en.collaborations[1].names },
  { label: "공연장 · 플랫폼", names: en.collaborations[2].names },
  { label: "음악 기술 · 교육", names: en.collaborations[3].names },
];

export const navItems = [
  { label: "작업", id: "work" },
  { label: "공연", id: "performance" },
  { label: "프로젝트", id: "projects" },
  { label: "소개", id: "about" },
  { label: "연락처", id: "contact" },
];

export const ui = {
  switchLabel: "영어로 보기 (Switch to English)",
  skip: "본문으로 바로가기",
  labels: {
    music: "음악",
    performance: "공연",
    international: "해외 프로젝트",
    projects: "프로젝트",
    education: "강의",
    about: "소개",
    contact: "연락처",
  },
  exploreWork: "Selected Works",
  getInTouch: "Contact",
  heroPhoto: "프로필 사진",
  artwork: "커버 이미지",
  listen: "듣기",
  additionalCredits: "추가 크레딧",
  toBeConfirmed: "(확인 중)",
  livePhoto: "공연 사진",
  vibelabVisual: "VibeLab 이미지",
  vibelabKicker: "음악 교육 브랜드",
  visitVibelab: "VibeLab 인스타그램 보기",
  heroAlt: "조양래 프로필 사진",
  liveAlt: "DJ 공연 중인 조양래",
  vibelabLabel: "VibeLab",
  vibelabLinkPending: "VibeLab 링크 준비 중",
  eventsKicker: "이벤트",
  marketingKicker: "마케팅",
  soundKicker: "사운드 디자인",
  tools: "사용 툴",
  novationArtwork: "Ableton Live 작업 화면",
  additionalExperience: "그 밖의 활동",
  collaborationsKicker: "함께한 이름들",
  collaborationsNote:
    "레코딩 크레딧, 통역, DJ 공연, 교육 등 함께한 방식은 각각 다릅니다.",
  downloadCv: "CV 다운로드",
  cvPending: "CV 준비 중",
  expertise: "전문 분야",
  educationKicker: "학력",
  military: "병역",
  contactHeading: "Contact",
  contactLead: "프로듀싱, 협업, DJ 섭외, 채용, 레슨 문의 모두 편하게 연락 주세요.",
  enquiries: [
    "프로듀싱 · 레코딩",
    "프로젝트 협업",
    "DJ 섭외",
    "채용 · 업무 제안",
    "레슨 · 멘토링",
  ],
  email: "이메일",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  toBeAdded: "추가 예정",
  footerTag: "음악 프로듀서 · DJ · 크리에이터",
};

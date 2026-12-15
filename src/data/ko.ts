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
    "서울을 기반으로 활동하는 음악 프로듀서이자 DJ 조양래의 포트폴리오입니다. 런던과 유럽에서 쌓은 음악 제작, DJ 공연, 해외 아티스트 협업 및 프로젝트 경험을 소개합니다.",
  heroHeadline: "음악과 문화를 잇고, 새로운 아이디어를 실현합니다.",
  heroText:
    "음악 프로듀서이자 DJ로서 음악 제작과 공연을 비롯해 해외 음악 프로젝트와 다양한 창작 활동에 참여해 왔습니다. 런던을 중심으로 유럽에서 경력을 쌓았으며, 현재는 서울에서 활동하고 있습니다.",
};

// Korean overrides per credit id. Artist names, covers and links stay as in en.ts.
const creditKo: Record<string, Partial<Credit>> = {
  "kyle-whos-taking-you-home": { role: "기타 연주", note: "공식 크레딧" },
  "chillmonday-wish": { role: "아티스트 명의 발매곡" },
  "chillmonday-anything-can-happen": { role: "아티스트 명의 발매곡" },
  "the-gil": { title: "단편 영화", role: "음악 편곡" },
  "mantra-of-the-cosmos-domino-bones": { role: "어시스턴트 엔지니어" },
  "novation-launchpad-sample-pack": {
    title: "아마피아노 · 아프로비츠 샘플 팩",
    role: "샘플 제작",
    note: "상업용 샘플 팩의 사운드 디자인 및 제작.",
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
  umbrella: "프로듀싱 · 기타 연주 · 보컬 에디팅 · 믹싱 보조 · 편곡",
  intro:
    "하우스, UK 개러지, 드럼 앤 베이스 등 일렉트로닉 음악부터 힙합, R&B, 아프로비츠, 팝까지 다양한 장르에서 해외 아티스트 및 독립 발매 음원의 프로듀싱과 레코딩에 참여했습니다.",
  stats: [
    "약 10년의 음악 프로듀싱 경력",
    "20개 이상의 음원 발매 프로젝트 참여",
    "해외 아티스트 및 프로듀서와의 협업",
  ],
};

export const performance = {
  heading: "주요 공연 이력",
  intro:
    "영국과 유럽 30개 이상의 도시에서 DJ로 활동했습니다. 스타디움, 미술관, 클럽은 물론 라디오 방송에서도 DJ 세트를 선보였습니다.",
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
    "해외 투어와 공연, 레코딩 세션에서 한영 통역을 맡아 아티스트와 현지 음악 제작진 간의 원활한 소통을 지원했습니다.",
  projects: [
    { title: "TXT 유럽 투어", role: "한영 통역" },
    { title: "ATEEZ 런던 콘서트", role: "한영 통역" },
    { title: "AOMG 유럽 투어", role: "한영 통역" },
    { title: "Sion 유럽 투어", role: "한영 통역" },
    { title: "Yugyeom 런던 공연", role: "한영 통역" },
    { title: "LUNA 런던 공연", role: "한영 통역" },
    { title: "JAURIM — Abbey Road Studios", role: "레코딩 세션 통역" },
  ],
  positioning: [
    "글로벌 음악 산업 실무 경험",
    "다양한 문화권 간의 커뮤니케이션",
    "아티스트 및 제작진과의 협업",
    "공연 및 레코딩 현장 경험",
  ],
};

export const creativeProjects = {
  heading: "크리에이티브 프로젝트 · 비즈니스",
  vibelab: {
    title: "VibeLab Music",
    roles: "설립자 · 음악 교육 · 콘텐츠 및 마케팅",
    description:
      "직접 설립한 음악 교육 브랜드 VibeLab입니다. 브랜드 기획과 커리큘럼 개발부터 디지털 콘텐츠 제작, 1:1 레슨 및 멘토링까지 운영하고 있습니다.",
    skills: [
      "음악 교육 브랜드 기획",
      "커리큘럼 설계",
      "디지털 콘텐츠 제작",
      "음악 프로듀싱 및 DJ 교육",
      "디지털 마케팅 및 SNS 전략",
      "팔로워 및 잠재 고객층 확대",
      "1:1 레슨 및 멘토링",
    ],
    stats: [
      { value: "210만+", label: "인스타그램 릴스 누적 조회수" },
      { value: "60.3만", label: "릴스 단일 영상 최고 조회수" },
      { value: "1만", label: "인스타그램 최고 팔로워 수" },
    ],
  },
  events: {
    title: "영국 K-pop 파티",
    roles: "이벤트 기획 및 운영 · DJ",
    description:
      "영국 여러 도시에서 열린 K-pop 파티의 기획, 운영 및 현장 진행을 맡았으며 DJ로도 참여했습니다.",
  },
  saba: {
    title: "SABA — SNS 운영 · 마케팅",
    roles: "SNS 운영 및 마케팅",
    period: "2024년 8월 ~ 2025년 1월",
    description:
      "SNS 계정 운영과 콘텐츠 제작을 담당하며 대본 작성부터 촬영, 편집, 업로드까지 전 과정을 진행했습니다. 런던의 마이크로 인플루언서와 푸드 인플루언서 30명 이상이 참여한 이벤트를 기획·운영했으며, 고객의 재방문을 유도하기 위해 QR코드 가입과 이메일 마케팅을 연계한 멤버십 프로그램을 구축했습니다.",
    stats: [
      { value: "80만+", label: "SNS 콘텐츠 자연 노출 수" },
      { value: "30+", label: "인플루언서 콘텐츠 게시 건수" },
      { value: "250+", label: "확보한 고객 이메일 주소 수" },
    ],
  },
  sound: {
    title: "Novation Launchpad — 샘플 제작",
    roles: "사운드 디자인 및 샘플 제작",
    description: "Novation Launchpad용 아마피아노 및 아프로비츠 샘플 팩 제작에 참여했습니다.",
    skills: ["사운드 디자인", "오디오 편집", "신디사이저 프로그래밍", "편곡", "보컬 에디팅 및 튜닝"],
    tools: en.creativeProjects.sound.tools,
  },
};

export const education = {
  heading: "음악 교육 · 워크숍",
  teaching: [
    { org: "VibeLab", role: "설립자 / 음악 프로듀싱 강사" },
    { org: "Mixroom", role: "DJ 강사" },
    { org: "JAM Music Academy", role: "미디 · 음악 프로듀싱 강사" },
    { org: "Lion Music", role: "미디 · 음악 프로듀싱 강사" },
    { org: "ACE Studio — IMSTA FESTA Seoul 2026", role: "제품 시연 강사" },
  ],
  additional: [
    "1:1 음악 프로듀싱 레슨",
    "1:1 DJ 레슨",
    "프로듀싱 멘토링",
    "온라인 마스터클래스",
    "커리큘럼 개발",
    "교육 콘텐츠 제작",
  ],
  aceStudio: "IMSTA FESTA Seoul 2026에 초청되어 음악 제작 소프트웨어 ACE Studio의 활용법을 소개하고 시연했습니다.",
};

export const about = {
  heading: "About",
  bio: [
    "음악 프로듀서이자 DJ인 조양래입니다. 음악 제작과 해외 아티스트 협업, DJ 공연을 비롯해 다양한 창작 프로젝트에 참여해 왔습니다.",
    "런던을 중심으로 유럽에서 활동하며 해외 아티스트의 레코딩 작업에 참여했고, 30개 이상의 도시에서 DJ로 공연했습니다. 또한 해외 음악 투어와 레코딩 세션에서 한영 통역을 담당했습니다.",
    "음악 활동과 더불어 교육 프로그램과 다양한 창작 프로젝트를 기획해 왔습니다. 음악 산업 현장에서 쌓은 경험을 바탕으로 콘텐츠와 교육을 만들고, 다양한 문화권의 사람들과 소통하며 활동 영역을 넓혀 왔습니다.",
    "현재는 서울을 기반으로 활동하고 있습니다.",
  ],
  expertise: [
    {
      title: "음악 프로듀싱 · 레코딩",
      items: "프로듀싱, 편곡, 기타 연주, 레코딩 지원, 보컬 에디팅",
    },
    {
      title: "DJ · 공연",
      items: "DJ 공연, 선곡, 해외 이벤트 및 라이브 무대",
    },
    {
      title: "해외 음악 프로젝트",
      items: "한영 통역, 다양한 문화권의 팀과의 소통, 아티스트 협업",
    },
    {
      title: "음악 교육 · 크리에이티브 비즈니스",
      items: "음악 교육, 콘텐츠 전략, 커리큘럼 개발, 디지털 마케팅, 창작 프로젝트 기획",
    },
  ],
  education: [
    { school: "호원대학교", detail: "실용음악과 베이스 전공" },
    { school: "Ravensbourne University London", detail: "BA (Hons) Music Production" },
    { school: "University of Surrey", detail: "Creative Music Technology 과정 일부 이수" },
    { school: "Google", detail: "디지털 마케팅 및 이커머스 전문 인증서" },
  ],
  military: {
    detail: "의무경찰 악대 — 베이스 연주",
    note: "",
  },
};

export const collaborations = [
  { label: "크레딧 · 프로젝트", names: en.collaborations[0].names },
  { label: "음악 산업 및 해외 투어", names: en.collaborations[1].names },
  { label: "공연 장소 및 플랫폼", names: en.collaborations[2].names },
  { label: "음악 기술 및 교육", names: en.collaborations[3].names },
];

export const navItems = [
  { label: "음악", id: "work" },
  { label: "공연", id: "performance" },
  { label: "프로젝트", id: "projects" },
  { label: "소개", id: "about" },
  { label: "연락처", id: "contact" },
];

export const ui = {
  switchLabel: "영어로 보기",
  skip: "본문으로 바로가기",
  labels: {
    music: "음악",
    performance: "공연",
    international: "해외 프로젝트",
    projects: "프로젝트",
    education: "교육",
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
  vibelabKicker: "자체 음악 교육 브랜드",
  visitVibelab: "VibeLab 인스타그램 보기",
  heroAlt: "조양래 프로필 사진",
  liveAlt: "DJ 공연 중인 조양래",
  vibelabLabel: "VibeLab",
  vibelabLinkPending: "VibeLab 링크 준비 중",
  eventsKicker: "이벤트 운영",
  marketingKicker: "마케팅",
  soundKicker: "사운드 디자인",
  tools: "사용 도구",
  novationArtwork: "Ableton Live 편곡 작업 화면",
  additionalExperience: "기타 활동 이력",
  collaborationsKicker: "주요 협업 및 활동",
  collaborationsNote:
    "음원 크레딧, 통역 참여, DJ 공연 장소, 교육 활동 등 다양한 경력을 소개하는 목록입니다. 직접 의뢰를 받은 고객사 목록을 의미하지는 않습니다.",
  downloadCv: "이력서 다운로드",
  cvPending: "이력서 준비 중",
  expertise: "전문 분야",
  educationKicker: "학력",
  military: "병역",
  contactHeading: "Contact",
  contactLead: "음악 제작, 프로젝트 협업, DJ 섭외, 채용 제안 및 레슨 관련 문의는 아래 연락처로 보내 주세요.",
  enquiries: [
    "음악 제작 · 레코딩",
    "크리에이티브 프로젝트 협업",
    "DJ 섭외",
    "채용 및 업무 제안",
    "교육 및 멘토링",
  ],
  email: "이메일",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  toBeAdded: "추가 예정",
  footerTag: "음악 프로듀서 · DJ · 크리에이터",
};

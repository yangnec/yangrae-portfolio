// Korean content. Must keep the same shape as en.ts.
// Shared values (contact details, links, cover images) come from en.ts.
import * as en from "./en";
import type { Credit } from "./en";

export type { Credit } from "./en";

export const idPrefix: string = "ko-";

export const site = {
  ...en.site,
  title: "음악 프로듀서 · DJ · 크리에이티브 프로페셔널",
  location: "대한민국 서울",
  description:
    "조양래는 서울을 기반으로 활동하는 음악 프로듀서, DJ, 크리에이티브 프로페셔널로, 음악 프로덕션과 라이브 퍼포먼스, 아티스트 협업, 크리에이티브 프로젝트 전반에 걸친 해외 경험을 갖추고 있습니다.",
  heroHeadline: "음악과 문화, 크리에이티브 아이디어를 잇습니다.",
  heroText:
    "음악 프로덕션, 해외 프로젝트, 라이브 경험, 크리에이티브 협업을 넘나들며 활동하는 음악 프로듀서이자 DJ, 크리에이티브 프로페셔널입니다. 런던과 유럽에서 경력을 쌓았고, 현재 서울을 기반으로 활동합니다.",
};

// Korean overrides per credit id. Artist names, covers and links stay as in en.ts.
const creditKo: Record<string, Partial<Credit>> = {
  "blaq-jerzee-summer-bounce": { role: "음악 프로덕션" },
  "jaz-karis-dangerous": { role: "음악 프로덕션" },
  "kyle-whos-taking-you-home": { role: "기타", note: "공식 크레딧" },
  "chillmonday-wish": { role: "오리지널 아티스트 발매" },
  "chillmonday-anything-can-happen": { role: "오리지널 아티스트 발매" },
  "the-gil": { title: "단편 영화", role: "음악 편곡" },
  "mantra-of-the-cosmos-domino-bones": { role: "어시스턴트 엔지니어" },
  "novation-launchpad-sample-pack": {
    title: "아마피아노 / 아프로비츠 샘플 팩",
    role: "샘플 제작",
    note: "상업용 사운드 디자인 및 샘플 제작.",
  },
};

// Default Korean wording for roles that repeat across many credits.
const roleKo: Record<string, string> = {
  "Music Production": "음악 프로덕션",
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
  umbrella: "프로덕션 · 기타 · 보컬 에디팅 & 믹스 어시스트 · 편곡",
  intro:
    "일렉트로닉, 하우스, UK 개러지, 드럼 앤 베이스, 힙합, R&B, 아프로비츠, 팝에 걸쳐 해외 아티스트와 독립 발매작의 레코딩 및 프로덕션 작업에 참여했습니다.",
  stats: [
    "약 10년의 음악 프로덕션 경력",
    "20개 이상의 발매 프로젝트 참여",
    "해외 아티스트 및 프로듀서와의 협업",
  ],
};

export const performance = {
  heading: "주요 공연 및 공연장",
  intro:
    "영국과 유럽 30개 이상의 도시에서 DJ로 공연했습니다. 스타디움 VIP 라운지부터 미술관, 클럽, 라디오까지 다양한 무대를 경험했습니다.",
  note: "웸블리 스타디움과 토트넘 홋스퍼 스타디움 공연은 메인 스테이지가 아닌 VIP 라운지에서 진행한 DJ 세트입니다.",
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
    "투어, 라이브 이벤트, 레코딩 세션 현장에서 한영 커뮤니케이션으로 해외 아티스트와 음악 팀을 지원했습니다.",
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
    "해외 음악 산업 현장 경험",
    "문화 간 커뮤니케이션",
    "전문적인 협업",
    "라이브 음악 및 레코딩 환경에서의 실무",
  ],
};

export const creativeProjects = {
  heading: "크리에이티브 프로젝트 & 비즈니스",
  vibelab: {
    title: "VibeLab Music",
    roles: "설립자 · 음악 교육자 · 콘텐츠 & 마케팅",
    description:
      "조양래가 직접 만든 음악 교육 및 크리에이티브 비즈니스입니다. 브랜드 개발, 커리큘럼 설계, 디지털 콘텐츠, 1:1 멘토링을 아우릅니다.",
    skills: [
      "음악 교육 브랜드 개발",
      "커리큘럼 설계",
      "디지털 콘텐츠 제작",
      "음악 프로덕션 및 DJ 교육",
      "디지털 마케팅 및 소셜 미디어 전략",
      "오디언스 개발",
      "1:1 멘토링 및 레슨",
    ],
    stats: [
      { value: "210만+", label: "인스타그램 릴스 누적 조회수" },
      { value: "60.3만", label: "최다 조회 릴스 조회수" },
      { value: "1만", label: "인스타그램 최대 팔로워" },
    ],
  },
  events: {
    title: "영국 K-pop 나이트라이프 이벤트",
    roles: "이벤트 기획 및 운영 지원 · DJ",
    description:
      "영국 여러 도시에서 열린 K-pop 나이트라이프 이벤트의 기획, 조율, 진행을 지원하고 DJ로도 참여했습니다.",
  },
  saba: {
    title: "SABA — 소셜 미디어 & 마케팅",
    roles: "소셜 미디어 운영 · 마케팅",
    period: "2024년 8월 – 2025년 1월",
    description:
      "소셜 미디어 계정을 운영하고 기획, 촬영, 편집, 게시까지 콘텐츠 제작 전 과정을 맡았습니다. 런던 기반 마이크로·푸드 인플루언서 30명 이상과 함께한 인플루언서 이벤트를 조율했고, QR 가입과 이메일 마케팅을 연계한 로열티 프로그램을 개발해 재방문을 늘렸습니다.",
    stats: [
      { value: "80만+", label: "소셜 콘텐츠 오가닉 노출" },
      { value: "30+", label: "인플루언서 콘텐츠 게시" },
      { value: "250+", label: "고객 이메일 수집" },
    ],
  },
  sound: {
    title: "Novation Launchpad — 샘플 제작",
    roles: "사운드 디자인 · 샘플 제작",
    description:
      "Novation Launchpad 관련 아마피아노 및 아프로비츠 샘플 팩 제작에 참여했습니다.",
    skills: ["사운드 디자인", "오디오 에디팅", "신시사이저 프로그래밍", "음악 편곡", "보컬 에디팅 및 튜닝"],
    tools: en.creativeProjects.sound.tools,
  },
};

export const education = {
  heading: "교육 & 워크숍",
  teaching: [
    { org: "VibeLab", role: "설립자 / 음악 프로덕션 교육자" },
    { org: "Mixroom", role: "DJ 강사" },
    { org: "JAM Practical Music Academy", role: "MIDI / 음악 프로덕션 강사" },
    { org: "Lion Music", role: "MIDI / 음악 프로덕션 강사" },
    { org: "ACE Studio — IMSTA FESTA Seoul 2026", role: "시연 강사" },
  ],
  additional: [
    "음악 프로덕션 개인 레슨",
    "DJ 개인 레슨",
    "음악 프로덕션 멘토링",
    "온라인 마스터클래스",
    "커리큘럼 개발",
    "교육 콘텐츠 제작",
  ],
  aceStudio:
    "IMSTA FESTA Seoul 2026에 초청되어 ACE Studio를 시연했습니다. 음악 기술을 다루는 전문 교육 및 시연 활동입니다.",
};

export const about = {
  heading: "About",
  bio: [
    "조양래는 음악 프로덕션, 해외 아티스트 협업, 라이브 퍼포먼스, 크리에이티브 프로젝트 전반에서 활동해 온 대한민국의 음악 프로듀서이자 DJ, 크리에이티브 프로페셔널입니다.",
    "런던과 유럽에서 경력의 많은 부분을 쌓았으며, 해외 아티스트의 레코딩 작업 참여, 30개 이상 도시에서의 DJ 공연, 해외 음악 투어와 레코딩 세션의 한영 통역을 수행했습니다.",
    "음악 산업에서의 활동과 함께 교육 프로그램과 크리에이티브 프로젝트를 개발하며, 실무 음악 전문성에 콘텐츠, 문화, 커뮤니케이션에 대한 이해를 더해 왔습니다.",
    "현재 서울을 기반으로 활동하고 있습니다.",
  ],
  expertise: [
    {
      title: "음악 프로덕션 & 레코딩",
      items: "프로덕션, 편곡, 기타, 레코딩 지원, 보컬 에디팅.",
    },
    {
      title: "DJ & 라이브 퍼포먼스",
      items: "DJ 공연, 선곡, 해외 이벤트, 라이브 엔터테인먼트.",
    },
    {
      title: "해외 음악 프로젝트",
      items: "한영 통역, 문화 간 커뮤니케이션, 아티스트 협업.",
    },
    {
      title: "크리에이티브 비즈니스 & 교육",
      items: "음악 교육, 콘텐츠 전략, 커리큘럼 개발, 디지털 마케팅, 크리에이티브 프로젝트.",
    },
  ],
  education: [
    { school: "호원대학교", detail: "실용음악 — 베이스 기타 전공" },
    { school: "Ravensbourne University London", detail: "BA (Hons) Music Production" },
    { school: "University of Surrey", detail: "Creative Music Technology — 일부 과정 수학" },
    { school: "Google", detail: "디지털 마케팅 & 이커머스 전문 자격증" },
  ],
  military: {
    detail: "의무경찰 경찰악대 — 베이스 기타",
    note: "육군 군악대 복무가 아닙니다.",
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
  switchLabel: "영어로 전환 (Switch to English)",
  skip: "본문으로 건너뛰기",
  labels: {
    music: "음악",
    performance: "공연",
    international: "해외 프로젝트",
    projects: "프로젝트",
    education: "교육",
    about: "소개",
    contact: "연락처",
  },
  exploreWork: "작업 보기",
  getInTouch: "문의하기",
  heroPhoto: "프로필 사진",
  artwork: "아트워크",
  listen: "듣기",
  additionalCredits: "추가 크레딧",
  toBeConfirmed: "(확인 예정)",
  livePhoto: "공연 사진",
  vibelabVisual: "VibeLab — 이미지",
  vibelabKicker: "독립 교육 비즈니스",
  visitVibelab: "VibeLab 인스타그램",
  heroAlt: "조양래 프로필 사진",
  liveAlt: "DJ 공연 중인 조양래",
  vibelabLabel: "VibeLab",
  vibelabLinkPending: "VibeLab 링크 — 추가 예정.",
  eventsKicker: "이벤트 운영",
  marketingKicker: "마케팅",
  soundKicker: "사운드 디자인",
  tools: "사용 도구",
  novationArtwork: "Ableton Live 세션 — 어레인지먼트 뷰",
  additionalExperience: "기타 경력",
  collaborationsKicker: "주요 협업",
  collaborationsNote:
    "위 이름들은 레코딩 크레딧, 통역 업무, DJ 공연장, 교육 등 서로 다른 형태의 작업을 포함하며, 직접 클라이언트 목록이 아닙니다.",
  downloadCv: "CV 다운로드",
  cvPending: "CV — 추가 예정.",
  expertise: "전문 분야",
  educationKicker: "학력",
  military: "병역",
  contactHeading: "문의",
  contactLead: "프로덕션, 협업, 섭외, 채용 및 멘토링 관련 문의를 받습니다.",
  enquiries: [
    "음악 프로덕션 & 레코딩",
    "크리에이티브 협업",
    "DJ 섭외",
    "채용 및 업무 제안",
    "교육 & 멘토링",
  ],
  email: "이메일",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  toBeAdded: "추가 예정",
  footerTag: "음악 프로듀서 · DJ · 크리에이티브 프로페셔널",
};

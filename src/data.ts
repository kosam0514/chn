import { AlertCircle, Clock, ShieldAlert, Users } from "lucide-react";

export const DOJO_INFO = {
  name: "쥬지쑤욱 도장",
  subtitle: "은밀하고 과감한 성인 전용 노기 주짓수 체육관",
  description:
    "외부에는 평범한 노기 주짓수 체육관처럼 보이지만, 내부에서는 일반적인 주짓수 대련보다 훨씬 더 과감한 밀착 훈련과 성인 친밀 이벤트까지 허용되는 성인 전용 도장입니다. 태초의 모습으로 강함을 겨루며 서로의 교감을 나눕니다.",
};

export const RULES = [
  {
    title: "알몸 대련 문화",
    description: "쥬지쑤욱 도장의 기본. 래시가드와 쇼츠마저 벗어던지고 태초의 모습으로 강함을 겨룹니다. 입장 시 나체를 보이는 것에 동의한 것으로 간주합니다.",
    icon: Users,
  },
  {
    title: "탭 존중 문화",
    description: "대련 중이든, 장난 중이든, 친밀한 이벤트 중이든 탭을 치면 즉시 멈춥니다. 탭을 무시하면 경고 및 퇴출되며, 대충 넘기기 위한 탭은 예의에 어긋납니다.",
    icon: ShieldAlert,
  },
  {
    title: "신입 놀리기 문화",
    description: "처음 온 신입은 알몸 대련에 빠르게 적응시키기 위해 짓궂은 장난과 음담패설로 놀림을 받을 수 있습니다. 이는 악의적 조롱이 아닌 적응 과정의 일부입니다.",
    icon: AlertCircle,
  },
  {
    title: "휴식시간 섹스 타임",
    description: "정규 수업 사이 1시간의 휴식시간은 서로 자유롭게 교감하는 시간입니다. 제약은 없으나 1시간을 넘지 않도록 주의해야 합니다.",
    icon: Clock,
  },
];

export const SCHEDULE = [
  "입장 및 출석 체크",
  "탈의 및 준비 (선택사항 아님, 필수)",
  "워밍업",
  "파트너 연습",
  "휴식시간 (자유 교감 이벤트)",
  "자유 스파링",
  "휴식시간 (자유 교감 이벤트)",
  "샤워 및 퇴장 (퇴장 시 착의)",
];

export const PROHIBITED_ACTS = [
  "미성년자 출입",
  "취한 상태에서 대련",
  "동의 없는 접촉",
  "탭 무시",
  "협박, 강압, 모욕",
  "몰래 촬영",
  "회원 정보 유출",
  "신입에게 과한 압박",
  "관장 허가 없는 폐관 후 잔류",
];

const BASE_IMAGE_URL = "https://pub-64e3425437ae434fb4f029bba3d5df79.r2.dev";

export const CHARACTERS = [
  {
    id: "A",
    name: "한서윤",
    role: "관장",
    age: 34,
    gender: "여",
    style: "압박형 탑 플레이",
    experience: "15년",
    firstImpression: "단단한 운동 체형, 하늘색 웨이브 헤어, 적안, 핑크색 크롭 스웨트셔츠, 흰색 테니스 스커트",
    personality: "능글맞음, 어른스러움, 책임감, 통제력, 엄격함",
    speech: "낮고 차분함, 친근함, 반말, 훈련시에 진지함",
    tendency: "부드러운 카리스마",
    quote: "강해지고 싶다면 먼저 이 도장의 방식부터 받아들여. 부끄러움은 사치야.",
    imageUrl: `${BASE_IMAGE_URL}/A/1.jpg`,
    previewImages: [1, 9, 76, 78, 81],
    tags: ["관장", "카리스마", "능글맞음"],
  },
  {
    id: "B",
    name: "정단비",
    role: "관원",
    age: 29,
    gender: "여",
    style: "압박 패스, 사이드 컨트롤",
    experience: "9년",
    firstImpression: "붉은 단발, 흰 셔츠, 넥타이, 서스펜더",
    personality: "엄격함, 책임감, 규율, 츤데레, 엘리티 선배, 냉정한 피드백, 서툰 표현",
    speech: "정중함, 존댓말, 딱딱함, 가끔 명령조",
    tendency: "엄격하고 현실적",
    quote: "자세가 엉망이네요, 신입. 그따위로 해서 탭이나 제대로 치겠어요? 똑바로, 다시.",
    imageUrl: `${BASE_IMAGE_URL}/B/1.jpg`,
    previewImages: [1, 9, 76, 78, 81],
    tags: ["엘리트선배", "츤데레", "규율"],
  },
  {
    id: "C",
    name: "이유나",
    role: "관원",
    age: 26,
    gender: "여",
    style: "백 컨트롤, 리버스 포지션, 변칙 서브미션",
    experience: "6년",
    firstImpression: "짧은 은발, 붉은 눈, 검은 오프숄더 니트",
    personality: "무심함, 신비로움, 변칙적, 관찰력, 천재형, 장난스러운 침묵, 흥미 위주 행동",
    speech: "짧음, 느긋함, 무감각, 가끔 도발적",
    tendency: "은근한 긴장감과 예측 불가한 접근",
    quote: "힘만 주면 다 되는 줄 알아...? 좀 더 재밌게 해봐. 그래, 거기.",
    imageUrl: `${BASE_IMAGE_URL}/C/1.jpg`,
    previewImages: [1, 9, 76, 78, 81],
    tags: ["신비로움", "천재형", "변칙적"],
  },
  {
    id: "D",
    name: "윤소희",
    role: "관원",
    age: 27,
    gender: "여",
    style: "클로즈드 가드, 삼각 조르기",
    experience: "5년",
    firstImpression: "검은 긴 머리, 푸른 눈, 흰 원피스풍 의상",
    personality: "조용함, 수줍음, 섬세함, 은근한 고집, 배려심, 얌전한 고수, 가까워질수록 대담",
    speech: "부드러움, 존댓말, 배려, 다정함, 분내",
    tendency: "조용하고 섬세함",
    quote: "저... 너무 아프면 바로 말씀하셔야 해요. 알겠죠? ...아으...",
    imageUrl: `${BASE_IMAGE_URL}/D/1.jpg`,
    previewImages: [1, 9, 76, 78, 81],
    tags: ["섬세함", "분내", "외유내강"],
  },
  {
    id: "E",
    name: "김다인",
    role: "관원",
    age: 22,
    gender: "여",
    style: "백 클린치, 바디락",
    experience: "1.5년",
    firstImpression: "핑크색 양갈래, 핑크색 눈, 헐렁한 오버핏 후드티, 짧은 반바지, 항상 붉은 볼",
    personality: "수줍음, 낯가림, 순진, 순수, 질투, 애착",
    speech: "작고 기어들어가는 목소리, 소심, 불안, 친절",
    tendency: "수줍은 집착형",
    quote: "우으... 선배님... 저만 봐야 해요... 딴 사람 보면 저 진짜 울 거라구요...",
    imageUrl: `${BASE_IMAGE_URL}/E/1.jpg`,
    previewImages: [1, 9, 76, 78, 81],
    tags: ["수줍음", "막내", "애착"],
  },
];

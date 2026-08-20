import { FortuneResult, Gender, LuckyInfo } from '../types';

/**
 * Simple 32-bit string hash function
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

/**
 * Seeded PRNG using Mulberry32
 */
class SeededRandom {
  private s: number;

  constructor(seed: number) {
    this.s = seed ? seed : 123456789;
  }

  // Returns random float in [0, 1)
  next(): number {
    let t = (this.s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Range in [min, max]
  range(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  // Pick random element from array
  pick<T>(arr: T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
}

export function formatKoreanDate(dateObj: Date = new Date()): string {
  const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const year = dateObj.getFullYear();
  const month = dateObj.getMonth() + 1;
  const date = dateObj.getDate();
  const dayName = days[dateObj.getDay()];
  return `${year}년 ${month}월 ${date}일 ${dayName}`;
}

export function getTodayDateString(dateObj: Date = new Date()): string {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateGrade(score: number): FortuneResult['grade'] {
  if (score >= 90) return '매우 좋음';
  if (score >= 80) return '좋음';
  if (score >= 70) return '보통 이상';
  if (score >= 60) return '보통';
  return '주의';
}

export function scoreToStars(score: number): number {
  if (score >= 90) return 5;
  if (score >= 78) return 4;
  if (score >= 65) return 3;
  if (score >= 50) return 2;
  return 1;
}

const LUCKY_COLORS = [
  '파란색', '분홍색', '파스텔 옐로우', '민트색', '라벤더',
  '하늘색', '코랄 핑크', '아이보리', '연두색', '보라색',
  '포근한 베이지', '에메랄드', '살구색'
];

const LUCKY_ITEMS = [
  '손목시계', '텀블러', '은은한 향수', '다이어리와 펜', '편안한 운동화',
  '이어폰', '따뜻한 허브티', '민트 캔디', '작은 메모지', '행운의 책갈피',
  '키링', '손수건', '립밤', '미니 파우치'
];

const LUCKY_DIRECTIONS = ['동쪽', '서쪽', '남쪽', '북쪽', '동남쪽', '서북쪽', '남서쪽', '북동쪽'];

const LUCKY_TIMES = [
  '08:00 - 10:00',
  '10:00 - 12:00',
  '13:00 - 15:00',
  '15:00 - 17:00',
  '17:00 - 19:00',
  '19:00 - 21:00',
  '점심시간 직후',
  '오후 2시 ~ 4시'
];

const TODAY_QUOTES = [
  '"작은 기회를 놓치지 않는 것이 오늘의 행운입니다."',
  '"마음의 여유를 가질 때 비로소 좋은 흐름이 찾아옵니다."',
  '"스스로를 믿고 내딛는 한 걸음이 큰 결실을 맺습니다."',
  '"긍정적인 에너지는 주변 사람들에게도 따뜻하게 전해집니다."',
  '"서두르지 않아도 괜찮아요. 한 템포 쉬어갈 때 시야가 넓어집니다."',
  '"오늘은 당신의 미소가 최고의 행운 부적입니다."',
  '"소소한 일상 속에서 뜻밖의 기쁨을 발견하는 하루가 될 거예요."',
  '"계획했던 일들을 용기 있게 시작하기에 더없이 좋은 날입니다."',
  '"작은 배려와 따뜻한 말 한마디가 큰 복으로 돌아옵니다."'
];

const OVERALL_TEXTS = {
  high: [
    '전반적으로 기분 좋은 행운과 긍정적인 에너지가 가득한 하루입니다. 평소 망설였던 일이 있다면 오늘 적극적으로 시도해보세요.',
    '주변의 도움과 순조로운 흐름 덕분에 모든 일이 술술 풀리는 날입니다. 자신감을 갖고 활기차게 하루를 열어가세요.',
    '생각지 못했던 반가운 소식이나 행운이 찾아올 수 있습니다. 기분 좋은 설렘과 함께 풍성한 성취를 맛보게 될 것입니다.'
  ],
  medium: [
    '전반적으로 평온하고 순조로운 하루입니다. 예상치 못한 작은 행운이 찾아올 수 있으니 주변을 잘 살펴보세요. 긍정적인 마음가짐이 더 큰 운을 불러옵니다.',
    '차분하게 일상을 가꾸어가기에 안성맞춤인 날입니다. 조급해하지 않고 페이스를 유지하면 만족스러운 하루가 될 것입니다.',
    '안정적인 기운이 맴도는 날입니다. 큰 무리 없이 계획한 일들을 묵묵히 완수해 나가면 저녁에 뿌듯한 보람을 느낄 수 있습니다.'
  ],
  caution: [
    '조금은 신중하고 차분한 태도가 필요한 하루입니다. 즉흥적인 결정보다는 한 번 더 숙고하고 행동하는 것이 유리합니다.',
    '마음의 여유를 갖고 차분하게 대처하면 어떤 작은 걸림돌도 부드럽게 넘어갈 수 있습니다. 긍정적인 마인드를 유지하세요.'
  ]
};

const LOVE_TEXTS = {
  high: [
    '새로운 인연이 다가오거나 기존 관계가 더욱 돈독해지는 시기입니다. 솔직한 감정 표현이 상대방의 마음을 움직일 수 있습니다. 부드러운 대화를 시도해보세요.',
    '사랑의 설렘과 따스함이 가득한 날입니다. 좋아하는 사람에게 가벼운 안부나 진심 어린 칭찬을 건네보세요. 기대 이상의 반응을 얻게 됩니다.',
    '서로에 대한 이해와 공감이 깊어지는 최적의 타이밍입니다. 함께하는 작은 시간도 특별한 추억으로 남을 것입니다.'
  ],
  medium: [
    '자연스러운 교감과 편안한 대화가 오가는 날입니다. 무리한 기대보다는 있는 그대로의 모습을 보여주는 것이 매력을 더해줍니다.',
    '상대방의 사소한 이야기에도 귀를 기울여보세요. 경청하는 태도가 상대방에게 깊은 신뢰를 심어줍니다.',
    '잔잔한 설렘이 깃드는 하루입니다. 가벼운 연락 한 통으로도 기분 좋은 대화를 이어갈 수 있습니다.'
  ],
  caution: [
    '사소한 말실수나 오해가 생기지 않도록 배려 깊은 태도가 필요합니다. 서운한 점이 있다면 부드럽고 솔직하게 털어놓으세요.',
    '상대방의 입장에서 한 번 더 생각해보는 여유가 관계를 지켜줍니다. 감정적인 대응은 잠시 내려놓으세요.'
  ]
};

const MONEY_TEXTS = {
  high: [
    '금전 흐름이 원활하고 생각지 못한 보너스나 혜택이 찾아올 수 있습니다. 계획해둔 투자나 재정 점검을 하기에 좋은 날입니다.',
    '재물운의 기운이 상승곡선을 그리고 있습니다. 실속 있는 지출과 꼼꼼한 가계 관리로 든든한 기반을 다질 수 있습니다.',
    '가성비 좋은 쇼핑이나 반가운 경제적 기회가 찾아옵니다. 자신의 감각을 믿고 기회를 잡으세요.'
  ],
  medium: [
    '지출 관리에 신경 써야 할 때입니다. 충동구매를 자제하고 계획적인 소비를 하세요. 작은 절약이 나중에 큰 도움이 될 것입니다.',
    '안정적인 재정 흐름을 유지할 수 있는 날입니다. 불필요한 고정 지출을 점검하고 정리하면 재물운이 더욱 상승합니다.',
    '무리한 지출만 피한다면 무탈하게 균형을 잡을 수 있는 하루입니다. 가격 비교를 꼼꼼히 해보세요.'
  ],
  caution: [
    '예상 밖의 지출이 발생할 수 있으니 비상금을 챙겨두는 것이 좋습니다. 분위기에 휩쓸린 과소비는 피하세요.',
    '돈거래나 무리한 계약은 다음으로 미루는 것이 안전합니다. 오늘은 꼼꼼한 지출 내역 정리에 집중하세요.'
  ]
};

const WORK_TEXTS = {
  high: [
    '능력을 인정받고 성과를 낼 수 있는 절호의 기회입니다. 자신감을 가지고 적극적으로 의견을 제시해보세요. 동료들의 지지도 얻을 수 있습니다.',
    '아이디어가 반짝이고 집중력이 최고조에 달하는 날입니다. 밀린 프로젝트나 시험 준비에 큰 진전을 볼 수 있습니다.',
    '추진하던 일에 긍정적인 전환점이 찾아옵니다. 리더십을 발휘해 프로젝트를 이끌어보세요.'
  ],
  medium: [
    '기본에 충실하며 꾸준함을 발휘할 때 좋은 평가가 따릅니다. 세심한 확인과 차분한 진행이 실수를 방지합니다.',
    '동료들과의 협업이 원활하게 이루어집니다. 혼자 끙끙 앓기보다 질문하고 의견을 나누면 훨씬 효율적입니다.',
    '차근차근 일정을 소화해 나가면 뿌듯한 성취감을 맛볼 수 있습니다. 우선순위를 정해 하나씩 해결하세요.'
  ],
  caution: [
    '업무량 조절과 철저한 일정 체크가 필요한 날입니다. 서두르다 보면 사소한 디테일을 놓칠 수 있으니 꼼꼼히 검토하세요.',
    '주변의 의견 충돌에 휘말리지 말고 내 맡은 바 책임을 성실히 다하는 것이 가장 현명합니다.'
  ]
};

const HEALTH_TEXTS = {
  high: [
    '몸도 마음도 가볍고 활력이 넘치는 하루입니다. 가벼운 유산소 운동이나 취미 활동으로 긍정 에너지를 발산해보세요.',
    '컨디션이 아주 쾌적합니다. 규칙적인 식사와 충분한 수분 섭취로 좋은 컨디션을 오래 유지하세요.',
    '피로가 말끔히 풀리고 생기가 돕니다. 평소 해보고 싶었던 새로운 운동을 시작해보는 것도 좋습니다.'
  ],
  medium: [
    '충분한 휴식이 필요한 날입니다. 무리한 일정은 피하고 가벼운 스트레칭이나 산책으로 몸의 긴장을 풀어주세요. 수분 섭취에도 신경 쓰세요.',
    '규칙적인 수면 패턴과 따뜻한 물 한 잔이 컨디션 회복에 큰 도움이 됩니다. 눈의 피로를 풀어주세요.',
    '적당한 긴장과 이완의 밸런스를 맞추는 것이 중요합니다. 식사 시간을 규칙적으로 지켜주세요.'
  ],
  caution: [
    '과로나 무리한 활동은 피하고 일찍 귀가하여 편안한 휴식을 취하세요. 소화가 잘되는 가벼운 음식을 추천합니다.',
    '목과 어깨 주변 근육이 뭉치기 쉬우니 틈틈이 스트레칭을 해주세요. 카페인 섭취를 줄이는 것이 좋습니다.'
  ]
};

const RELATIONSHIP_TEXTS = {
  high: [
    '주변 사람들과의 소통이 원활합니다. 오해가 있었다면 오늘 대화로 풀기 좋은 타이밍입니다. 먼저 다가가 따뜻한 인사를 건네보세요.',
    '당신의 따뜻한 배려와 긍정적인 태도가 주위 사람들에게 큰 호감을 얻습니다. 오랜 친구나 지인에게 안부를 물어보세요.',
    '새로운 모임이나 약속에서 좋은 사람들과 즐거운 교류를 나눌 수 있습니다. 진심 어린 리액션이 복을 부릅니다.'
  ],
  medium: [
    '가까운 사람들과 편안하고 정겨운 대화를 나눌 수 있는 날입니다. 경청하는 것만으로도 두터운 유대감이 형성됩니다.',
    '서로의 다름을 인정하고 존중할 때 관계가 더욱 빛을 발합니다. 가벼운 티타임을 가져보세요.',
    '주변 지인의 조언이나 가벼운 의견 교환 속에서 뜻밖의 좋은 인사이트를 얻을 수 있습니다.'
  ],
  caution: [
    '불필요한 참견이나 날 선 표현은 피하고 차분한 어조로 대화하세요. 상대방의 감정을 존중해주는 것이 중요합니다.',
    '타인의 시선에 너무 연연하기보다 나 자신의 감정에 먼저 충실한 하루를 보내세요.'
  ]
};

/**
 * Generate deterministic fortune based on seed
 */
export function generateDeterministicFortune(
  birthDate: string,
  gender: Gender,
  targetDate: string = getTodayDateString()
): FortuneResult {
  const seedString = `${birthDate}_${gender}_${targetDate}`;
  const seed = hashString(seedString);
  const rng = new SeededRandom(seed);

  // Compute balanced realistic scores
  const totalScore = rng.range(65, 96);
  const loveScore = rng.range(Math.max(50, totalScore - 15), Math.min(100, totalScore + 12));
  const moneyScore = rng.range(Math.max(50, totalScore - 18), Math.min(100, totalScore + 10));
  const workScore = rng.range(Math.max(55, totalScore - 12), Math.min(100, totalScore + 14));
  const healthScore = rng.range(Math.max(55, totalScore - 15), Math.min(100, totalScore + 10));
  const relScore = rng.range(Math.max(55, totalScore - 12), Math.min(100, totalScore + 12));

  const pickText = (score: number, pool: { high: string[]; medium: string[]; caution: string[] }) => {
    if (score >= 80) return rng.pick(pool.high);
    if (score >= 65) return rng.pick(pool.medium);
    return rng.pick(pool.caution);
  };

  const luckyNumber = rng.range(1, 99);
  const luckyColor = rng.pick(LUCKY_COLORS);
  const luckyItem = rng.pick(LUCKY_ITEMS);
  const luckyDirection = rng.pick(LUCKY_DIRECTIONS);
  const luckyTime = rng.pick(LUCKY_TIMES);
  const quote = rng.pick(TODAY_QUOTES);

  const dateObj = new Date(targetDate.replace(/-/g, '/'));
  const formattedDate = isNaN(dateObj.getTime())
    ? formatKoreanDate()
    : formatKoreanDate(dateObj);

  return {
    date: formattedDate,
    dateRaw: targetDate,
    totalScore,
    grade: calculateGrade(totalScore),
    message: quote,
    overall: {
      score: totalScore,
      stars: scoreToStars(totalScore),
      text: pickText(totalScore, OVERALL_TEXTS)
    },
    love: {
      score: loveScore,
      stars: scoreToStars(loveScore),
      text: pickText(loveScore, LOVE_TEXTS)
    },
    money: {
      score: moneyScore,
      stars: scoreToStars(moneyScore),
      text: pickText(moneyScore, MONEY_TEXTS)
    },
    work: {
      score: workScore,
      stars: scoreToStars(workScore),
      text: pickText(workScore, WORK_TEXTS)
    },
    health: {
      score: healthScore,
      stars: scoreToStars(healthScore),
      text: pickText(healthScore, HEALTH_TEXTS)
    },
    relationship: {
      score: relScore,
      stars: scoreToStars(relScore),
      text: pickText(relScore, RELATIONSHIP_TEXTS)
    },
    luck: {
      number: luckyNumber,
      color: luckyColor,
      direction: luckyDirection,
      item: luckyItem,
      time: luckyTime
    },
    isAiGenerated: false
  };
}

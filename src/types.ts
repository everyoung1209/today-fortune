export type Gender = 'male' | 'female';

export interface UserBirthInfo {
  year: string;
  month: string;
  day: string;
  gender: Gender;
}

export interface CategoryFortune {
  score: number;
  text: string;
  stars: number;
}

export interface LuckyInfo {
  number: number;
  color: string;
  direction: string;
  item: string;
  time: string;
}

export interface FortuneResult {
  date: string;
  dateRaw: string;
  totalScore: number;
  grade: '매우 좋음' | '좋음' | '보통 이상' | '보통' | '주의';
  message: string;
  overall: CategoryFortune;
  love: CategoryFortune;
  money: CategoryFortune;
  work: CategoryFortune;
  health: CategoryFortune;
  relationship: CategoryFortune;
  luck: LuckyInfo;
  isAiGenerated?: boolean;
}

export interface FortuneRequest {
  birthDate: string; // YYYY-MM-DD
  gender: Gender;
  todayDate?: string; // YYYY-MM-DD
}

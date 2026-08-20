import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { generateDeterministicFortune, formatKoreanDate, getTodayDateString, scoreToStars, calculateGrade } from './src/utils/fortuneGenerator';
import { FortuneResult, Gender } from './src/types';

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Fortune generation API
  app.post('/api/fortune', async (req, res) => {
    const { birthDate, gender, todayDate } = req.body as {
      birthDate: string;
      gender: Gender;
      todayDate?: string;
    };

    if (!birthDate) {
      return res.status(400).json({ error: '생년월일을 입력해주세요.' });
    }

    const targetDate = todayDate || getTodayDateString();
    const fallbackFortune = generateDeterministicFortune(birthDate, gender || 'female', targetDate);

    try {
      const ai = getGeminiClient();
      if (!ai) {
        // Return seeded fallback if Gemini is not configured
        return res.json({
          ...fallbackFortune,
          isAiGenerated: false,
        });
      }

      // Prompt aligned with PRD section 12 & 21
      const prompt = `당신은 사용자의 하루를 긍정적이고 따뜻하게 응원하는 전문 오늘의 운세 에디터입니다.
다음 사용자 정보를 바탕으로 오늘의 맞춤형 운세를 작성해주세요.

- 생년월일: ${birthDate}
- 성별: ${gender === 'male' ? '남성' : '여성'}
- 오늘 날짜: ${targetDate}
- 기준 종합 점수: ${fallbackFortune.totalScore}점
- 연애운 점수: ${fallbackFortune.love.score}점
- 금전운 점수: ${fallbackFortune.money.score}점
- 직장/사업운 점수: ${fallbackFortune.work.score}점
- 건강운 점수: ${fallbackFortune.health.score}점
- 인간관계운 점수: ${fallbackFortune.relationship.score}점

지침:
1. 불안감을 조성하거나 질병, 사고, 극단적인 예측을 확정적으로 하지 마세요.
2. 부드럽고 친절한 존댓말(해요체)로 작성하세요.
3. 각 운세 항목(전체운, 연애운, 금전운, 직장/사업운, 건강운, 인간관계운)은 2~3문장의 구체적이고 현실적인 긍정 조언으로 작성하세요.
4. "오늘의 한마디(message)"는 마음을 울리는 짧고 인상적인 한 줄 명언/격려 문구로 작성하세요 (따옴표 포함).
5. 행운의 아이템, 행운의 색, 행운의 숫자(1~99), 행운의 방향, 행운의 시간대를 알맞게 제안하세요.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              totalScore: { type: Type.INTEGER, description: '종합 운세 점수 (0-100)' },
              message: { type: Type.STRING, description: '오늘의 한마디 문구' },
              overallText: { type: Type.STRING, description: '전체운 설명 2~3문장' },
              loveText: { type: Type.STRING, description: '연애운 설명 2~3문장' },
              moneyText: { type: Type.STRING, description: '금전운 설명 2~3문장' },
              workText: { type: Type.STRING, description: '직장/사업운 설명 2~3문장' },
              healthText: { type: Type.STRING, description: '건강운 설명 2~3문장' },
              relationshipText: { type: Type.STRING, description: '인간관계운 설명 2~3문장' },
              luckyNumber: { type: Type.INTEGER, description: '행운의 숫자 (1~99)' },
              luckyColor: { type: Type.STRING, description: '행운의 색상 (예: 파란색, 분홍색)' },
              luckyDirection: { type: Type.STRING, description: '행운의 방향 (예: 동쪽, 남동쪽)' },
              luckyItem: { type: Type.STRING, description: '행운의 아이템 (예: 손목시계, 텀블러)' },
              luckyTime: { type: Type.STRING, description: '행운의 시간 (예: 15:00 - 17:00)' },
            },
            required: [
              'totalScore',
              'message',
              'overallText',
              'loveText',
              'moneyText',
              'workText',
              'healthText',
              'relationshipText',
              'luckyNumber',
              'luckyColor',
              'luckyDirection',
              'luckyItem',
              'luckyTime',
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');

      const totalScore = parsed.totalScore ?? fallbackFortune.totalScore;
      const dateObj = new Date(targetDate.replace(/-/g, '/'));
      const formattedDate = isNaN(dateObj.getTime())
        ? formatKoreanDate()
        : formatKoreanDate(dateObj);

      const result: FortuneResult = {
        date: formattedDate,
        dateRaw: targetDate,
        totalScore,
        grade: calculateGrade(totalScore),
        message: parsed.message || fallbackFortune.message,
        overall: {
          score: totalScore,
          stars: scoreToStars(totalScore),
          text: parsed.overallText || fallbackFortune.overall.text,
        },
        love: {
          score: fallbackFortune.love.score,
          stars: fallbackFortune.love.stars,
          text: parsed.loveText || fallbackFortune.love.text,
        },
        money: {
          score: fallbackFortune.money.score,
          stars: fallbackFortune.money.stars,
          text: parsed.moneyText || fallbackFortune.money.text,
        },
        work: {
          score: fallbackFortune.work.score,
          stars: fallbackFortune.work.stars,
          text: parsed.workText || fallbackFortune.work.text,
        },
        health: {
          score: fallbackFortune.health.score,
          stars: fallbackFortune.health.stars,
          text: parsed.healthText || fallbackFortune.health.text,
        },
        relationship: {
          score: fallbackFortune.relationship.score,
          stars: fallbackFortune.relationship.stars,
          text: parsed.relationshipText || fallbackFortune.relationship.text,
        },
        luck: {
          number: parsed.luckyNumber || fallbackFortune.luck.number,
          color: parsed.luckyColor || fallbackFortune.luck.color,
          direction: parsed.luckyDirection || fallbackFortune.luck.direction,
          item: parsed.luckyItem || fallbackFortune.luck.item,
          time: parsed.luckyTime || fallbackFortune.luck.time,
        },
        isAiGenerated: true,
      };

      return res.json(result);
    } catch (err) {
      console.warn('Gemini API call failed, falling back to deterministic fortune:', err);
      return res.json({
        ...fallbackFortune,
        isAiGenerated: false,
      });
    }
  });

  // Vite middleware in dev or static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Today's Fortune server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});

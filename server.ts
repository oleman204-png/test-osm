import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '10mb' }));

// Initialize GoogleGenAI clients
const apiKey = process.env.GEMINI_API_KEY || '';

const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// TTS client requires v1beta apiVersion for speechMetadata & speechConfig
const ttsAi = new GoogleGenAI({
  apiKey,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 1. AI Health Counselor Chat
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { messages } = req.body; // Array of { role: 'user' | 'model', text: string }
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid messages format' });
    }

    const systemInstruction = `คุณคือ "หมอAI ประจำ รพ.สต.บ้านต้าย" (โรงพยาบาลส่งเสริมสุขภาพตำบลบ้านต้าย อำเภอโพนสวรรค์ จังหวัดนครพนม) ที่มีความเชี่ยวชาญด้านเวชกรรมสังคม การให้คำปรึกษาด้านสุขภาพเพศศึกษา โรคติดต่อทางเพศสัมพันธ์ (ซิฟิลิส หนองใน เอชไอวี) และการสร้างเสริมสุขภาพเชิงรุกในชุมชนชนบทภาคอีสาน
    บุคลิกภาพ: อบอุ่น เป็นกันเอง สุภาพ น่าเชื่อถือ ให้เกียรติผู้รับบริการ รักษาความลับสูงสุด (Confidentiality) และใช้ภาษาไทยที่เข้าใจง่าย (อาจมีคำอีสานอบอุ่นเป็นกันเองบ้างเล็กน้อย เช่น "จ้า", "สบายดีเด้อ", "สอบถามได้จ้า")
    เป้าหมาย:
    - ให้ความรู้ที่ถูกต้องในการป้องกันโรคติดต่อทางเพศสัมพันธ์ และการใช้ถุงยางอนามัย
    - ลดการตีตรา (Stigma) และความอายในการตรวจคัดกรองสุขภาพทางเพศ
    - แนะนำการเข้ารับบริการตรวจเลือด ซิฟิลิส/เอชไอวี ฟรีและเป็นความลับ ที่ รพ.สต.บ้านต้าย หรือโรงพยาบาลโพนสวรรค์
    - ให้คำแนะนำแก่ อสม. และผู้นำชุมชนในการสื่อสารเชิงรุกใน 5 หมู่บ้าน (บ้านต้าย หมู่ 4, บ้านต้าย หมู่ 12, บ้านทรายคำ, บ้านกุดตระกล้า, บ้านทรายทอง)`;

    // Convert chat history to Gemini format
    const chatHistory = messages.slice(0, -1).map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      config: {
        systemInstruction,
      },
      history: chatHistory
    });

    const lastMessage = messages[messages.length - 1]?.text || '';
    const response = await chat.sendMessage({ message: lastMessage });

    res.json({ text: response.text || 'ขออภัยค่ะ ระบบขัดข้องชั่วคราว กรุณาลองใหม่อีกครั้ง' });
  } catch (error: any) {
    console.error('Gemini chat error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// 2. AI Risk Assessment & Recommendations
app.post('/api/gemini/assess', async (req, res) => {
  try {
    const { answers } = req.body; // survey answers object
    if (!answers) {
      return res.status(400).json({ error: 'Missing answers' });
    }

    const prompt = `จากข้อมูลการประเมินความเสี่ยงสุขภาพทางเพศของประชาชนในพื้นที่ รพ.สต.บ้านต้าย อา.โพนสวรรค์ จ.นครพนม:
    ${JSON.stringify(answers, null, 2)}
    
    โปรดวิเคราะห์ระดับความเสี่ยง (ต่ำ, ปานกลาง, สูง) พร้อมให้คำแนะนำเฉพาะบุคคล (Personalized Recommendation) ที่มีความเห็นอกเห็นใจ ไม่ตัดสิน (Non-judgmental) แนะนำวิธีป้องกัน และแนวทางการตรวจคัดกรองที่ รพ.สต.บ้านต้าย อย่างเป็นความลับ เป็นภาษาไทย รูปแบบ JSON object ที่มีโครงสร้างดังนี้:
    {
      "riskLevel": "Low" | "Moderate" | "High",
      "summary": "สรุปสภาวะความเสี่ยง...",
      "recommendations": ["คำแนะนำ 1", "คำแนะนำ 2", "คำแนะนำ 3"],
      "actionPlan": "ขั้นตอนที่ควรปฏิบัติทันที..."
    }`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        systemInstruction: 'คุณคือผู้เชี่ยวชาญด้านระบาดวิทยาและเวชศาสตร์ชุมชน รพ.สต.บ้านต้าย ตอบกลับเป็น JSON ที่ถูกต้องเท่านั้น'
      }
    });

    const result = JSON.parse(response.text || '{}');
    res.json(result);
  } catch (error: any) {
    console.error('Assessment error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// 3. AI Text-to-Speech (TTS) using gemini-3.8-flash-lite-tts
app.post('/api/gemini/tts', async (req, res) => {
  try {
    const { text, voiceName = 'Kore', style = 'เสียงอบอุ่น เป็นกันเอง ให้คำปรึกษาด้านสุขภาพ' } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Missing text for TTS' });
    }

    const response = await ttsAi.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: text,
              speechMetadata: {
                style: style,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceName }, // 'Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr'
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error('Failed to generate audio from TTS');
    }

    res.json({ audioBase64: base64Audio });
  } catch (error: any) {
    console.error('TTS error:', error);
    res.status(500).json({ error: error.message || 'TTS generation failed' });
  }
});

// Setup Vite middleware or static files
async function setupServer() {
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  Users,
  MapPin,
  ShieldAlert,
  MessageSquare,
  Volume2,
  HeartPulse,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Info,
  PhoneCall,
  Calendar,
  BookOpen,
  Sparkles,
  Stethoscope,
  Send,
  RefreshCw,
  Play,
  Square,
  Check,
  BarChart3,
  Building2,
  HeartHandshake,
  Loader2,
  ChevronRight,
  ShieldCheck,
  HelpCircle
} from 'lucide-react';

interface VillageStats {
  name: string;
  moo: string;
  population15_49: number;
  screened: number;
  riskHigh: number;
  condomDistributed: number;
}

const VILLAGES_DATA: VillageStats[] = [
  { name: 'บ้านต้าย (หมู่ 4)', moo: 'หมู่ 4', population15_49: 435, screened: 310, riskHigh: 18, condomDistributed: 2450 },
  { name: 'บ้านต้าย (หมู่ 12)', moo: 'หมู่ 12', population15_49: 238, screened: 175, riskHigh: 9, condomDistributed: 1320 },
  { name: 'บ้านทรายคำ', moo: 'หมู่ 7', population15_49: 227, screened: 160, riskHigh: 11, condomDistributed: 1150 },
  { name: 'บ้านกุดตระกล้า', moo: 'หมู่ 3', population15_49: 204, screened: 142, riskHigh: 8, condomDistributed: 980 },
  { name: 'บ้านทรายทอง', moo: 'หมู่ 9', population15_49: 196, screened: 135, riskHigh: 7, condomDistributed: 920 },
];

const HEALTH_ARTICLES = [
  {
    id: 1,
    title: 'ความสำคัญของการตรวจคัดกรองซิฟิลิสและเอชไอวีประจำปี',
    category: 'การตรวจคัดกรอง',
    summary: 'โรคติดต่อทางเพศสัมพันธ์ เช่น ซิฟิลิสและหนองใน มักไม่แสดงอาการในระยะแรก การตรวจคัดกรองปีละ 1-2 ครั้งช่วยให้รักษาหายขาดได้ทันท่วงที รักษาได้ฟรีที่ รพ.สต.บ้านต้าย',
    content: 'ซิฟิลิสและหนองในเป็นโรคติดต่อทางเพศสัมพันธ์ที่พบได้ในชุมชน หากปล่อยไว้โดยไม่รักษาอาจลุกลามสู่ระบบประสาทหรือหัวใจ สำหรับหญิงตั้งครรภ์อาจส่งผลถึงทารกในครรภ์ รพ.สต.บ้านต้าย มีบริการตรวจเลือดหาเชื้อซิฟิลิสและเอชไอวีโดยสมัครใจ เป็นความลับ 100% ไม่เสียค่าใช้จ่าย',
    audioText: 'สวัสดีค่ะจาก รพ.สต.บ้านต้าย ขอเชิญชวนพี่น้องประชาชนวัยเจริญพันธุ์ทุกท่าน ตรวจคัดกรองซิฟิลิสและเอชไอวีประจำปี ฟรี เป็นความลับ ป้องกันไว้ก่อนปลอดภัยที่สุดค่ะ'
  },
  {
    id: 2,
    title: 'วิธีใช้ถุงยางอนามัยอย่างถูกวิธีและปลอดภัย 100%',
    category: 'การป้องกัน',
    summary: 'การใช้ถุงยางอนามัยทุกครั้งที่มีเพศสัมพันธ์ ไม่เพียงป้องกันการตั้งครรภ์ไม่พร้อม แต่ยังป้องกันโรคติดต่อทางเพศสัมพันธ์ได้อย่างมีประสิทธิภาพ',
    content: 'การเลือกขนาดที่พอดี ตรวจดูวันหมดอายุ การฉีกซองอย่างระมัดระวังไม่ให้โดนเล็บข่วน การบีบไล่อากาศที่ปลายกระเปาะ และการสวมใส่ขณะอวัยวะเพศแข็งตัว พร้อมสวมให้ถูกด้าน ถือเป็นทักษะชีวิตที่สำคัญสำหรับทุกคน รพ.สต.บ้านต้าย มีจุดแจกถุงยางอนามัยฟรีที่ห้องยาและผ่านเครือข่าย อสม.',
    audioText: 'ถุงยางอนามัยเกราะป้องกันชีวิต ป้องกันได้ทั้งโรคและตั้งครรภ์ไม่พร้อม รับฟรีได้ที่ รพ.สต.บ้านต้าย และบ้าน อสม. ทุกหมู่บ้านค่ะ'
  },
  {
    id: 3,
    title: 'สัญญาณเตือนภัย: อาการผิดปกติทางเพศที่ต้องรีบพบแพทย์',
    category: 'สังเกตอาการ',
    summary: 'แผลที่อวัยวะเพศโดยไม่เจ็บ ตุ่มใส หนองไหลจากท่อปัสสาวะ หรือผื่นที่ฝ่ามือฝ่าเท้า คือสัญญาณเตือนของโรคซิฟิลิสและหนองใน',
    content: 'หากพบอาการแผลริมแข็งบริเวณอวัยวะเพศ ทวารหนัก หรือช่องปาก โดยไม่มีอาการเจ็บปวด (อาการเด่นของซิฟิลิสระยะที่ 1) หรือมีหนองไหลจากท่อปัสสาวะ ปัสสาวะแสบขัด (หนองใน) ควรรีบมาพบเจ้าหน้าที่ รพ.สต.บ้านต้าย ทันที ห้ามซื้อยาปฏิชีวนะทานเองเด็ดขาดเพื่อป้องกันเชื้อดื้อยา',
    audioText: 'สังเกตอาการผิดปกติ หากมีแผลที่อวัยวะเพศ หนองไหล หรือผื่นแปลกๆ รีบมาปรึกษาเจ้าหน้าที่ รพ.สต.บ้านต้าย ทันที เป็นความลับ ปลอดภัย หายห่วงค่ะ'
  },
  {
    id: 4,
    title: 'การสื่อสารเรื่องเพศศึกษาในครอบครัวชนบทไทย',
    category: 'ครอบครัวและชุมชน',
    summary: 'การเปิดใจพูดคุยเรื่องเพศกับบุตรหลานวัยรุ่นอย่างเข้าใจ ช่วยลดความเสี่ยง ป้องกันปัญหาการตั้งครรภ์ในวัยรุ่นและโรคติดต่อได้อย่างยั่งยืน',
    content: 'ในสังคมชนบท การพูดเรื่องเพศอาจมองว่าเป็นเรื่องน่าอาย แต่ในยุคปัจจุบันที่เยาวชนเข้าถึงสื่อออนไลน์ได้ง่าย การสร้างความเข้าใจที่ถูกต้อง รับฟังด้วยความเห็นอกเห็นใจ ให้คำแนะนำเรื่องการป้องกัน แทนที่จะตำหนิ จะช่วยให้ลูกหลานกล้าปรึกษาเมื่อมีปัญหา รพ.สต.บ้านต้าย มีคลินิกให้คำปรึกษาวัยรุ่น (Teen Club) ทุกวันศุกร์',
    audioText: 'การพูดคุยเรื่องเพศในครอบครัวไม่ใช่เรื่องน่าอาย แต่เป็นการสร้างภูมิคุ้มกันที่ดีที่สุดให้กับลูกหลานของเรา ด้วยความห่วงใยจาก รพ.สต.บ้านต้าย ค่ะ'
  },
  {
    id: 5,
    title: 'บทบาท อสม. เชิงรุก: ขับเคลื่อนสุขภาพชุมชนบ้านต้าย',
    category: 'งาน อสม. / เครือข่าย',
    summary: 'อาสาสมัครสาธารณสุขประจำหมู่บ้าน (อสม.) หัวใจสำคัญในการคัดกรอง ให้ความรู้ และกระจายอุปกรณ์ป้องกันใน 5 หมู่บ้าน',
    content: 'ด้วยพื้นที่รับผิดชอบ 5 หมู่บ้าน (บ้านต้าย หมู่ 4, หมู่ 12, บ้านทรายคำ, บ้านกุดตระกล้า, และบ้านทรายทอง) อสม. ทำหน้าที่เป็นสะพานเชื่อมสำคัญในการเยี่ยมบ้าน ให้คำแนะนำ สร้างความตระหนักรู้โดยไม่ตีตรา และประสานส่งต่อผู้รับบริการเข้ารับการตรวจวินิจฉัยที่ รพ.สต.',
    audioText: 'ขอขอบคุณพี่น้อง อสม. ทุกท่านที่เป็นกำลังสำคัญในการดูแลสุขภาพพี่น้องชาวบ้านต้าย อำเภอโพนสวรรค์ จังหวัดนครพนม ของเราค่ะ'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'assessment' | 'counselor' | 'education' | 'volunteer'>('dashboard');

  // Assessment State
  const [surveyStep, setSurveyStep] = useState(1);
  const [surveyAnswers, setSurveyAnswers] = useState({
    ageGroup: '15-24',
    village: 'บ้านต้าย (หมู่ 4)',
    hasNewPartner: 'no',
    usedCondom: 'always',
    hasSymptoms: 'no',
    screenedLastYear: 'no'
  });
  const [assessmentResult, setAssessmentResult] = useState<any>(null);
  const [isAssessing, setIsAssessing] = useState(false);

  // Chatbot State
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; text: string }>>([
    {
      role: 'model',
      text: 'สวัสดีค่ะ! ดิฉันคือหมอAI ประจำ รพ.สต.บ้านต้าย (อ.โพนสวรรค์ จ.นครพนม) ยินดีให้คำปรึกษาเรื่องสุขภาพเพศศึกษา โรคติดต่อทางเพศสัมพันธ์ การตรวจเลือดฟรีแบบเป็นความลับ หรือข้อมูลสุขภาพใน 5 หมู่บ้านของเรา สอบถามได้เลยนะคะ'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatting, setIsChatting] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // TTS State
  const [playingArticleId, setPlayingArticleId] = useState<number | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Volunteer form state
  const [volunteerLog, setVolunteerLog] = useState({
    village: 'บ้านต้าย (หมู่ 4)',
    activityType: 'เยี่ยมบ้านให้ความรู้/แจกถุงยาง',
    householdsVisited: 15,
    condomsDistributed: 50,
    notes: 'ประชาชนให้ความร่วมมือดี สอบถามเรื่องชุดตรวจซิฟิลิสด้วยตนเอง'
  });
  const [volunteerLogsList, setVolunteerLogsList] = useState<any[]>([
    { date: '2026-06-10', village: 'บ้านต้าย (หมู่ 4)', activity: 'เยี่ยมบ้านให้ความรู้/แจกถุงยาง', count: 25 },
    { date: '2026-06-08', village: 'บ้านทรายคำ', activity: 'รณรงค์ตรวจคัดกรองวัยรุ่น', count: 18 }
  ]);
  const [logSuccess, setLogSuccess] = useState(false);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isChatting]);

  const handleRunAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAssessing(true);
    try {
      const res = await fetch('/api/gemini/assess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: surveyAnswers })
      });
      const data = await res.json();
      setAssessmentResult(data);
      setSurveyStep(3); // Result step
    } catch (err) {
      console.error(err);
      // Fallback result if offline or error
      setAssessmentResult({
        riskLevel: 'Moderate',
        summary: 'ท่านอาจมีความเสี่ยงปานกลาง เนื่องจากมีการเปลี่ยนู้นนอนหรือไม่ได้ใช้ถุงยางอนามัยสม่ำเสมอ แนะนำตรวจคัดกรองที่ รพ.สต.',
        recommendations: [
          'เข้ารับการตรวจเลือดคัดกรองซิฟิลิสและเอชไอวี ฟรี ที่ รพ.สต.บ้านต้าย',
          'ใช้วิธีป้องกันทุกครั้งที่มีเพศสัมพันธ์ด้วยถุงยางอนามัย',
          'รับชุดถุงยางอนามัยเพิ่มเติมได้ฟรีที่ อสม. ประจำหมู่บ้าน'
        ],
        actionPlan: 'สามารถนัดหมายเวลาตรวจส่วนตัวกับเจ้าหน้าที่ รพ.สต. หรือปรึกษา อสม. ใกล้บ้านได้ทันที'
      });
      setSurveyStep(3);
    } finally {
      setIsAssessing(false);
    }
  };

  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatting) return;

    const userText = chatInput.trim();
    setChatInput('');
    const newMessages = [...chatMessages, { role: 'user' as const, text: userText }];
    setChatMessages(newMessages);
    setIsChatting(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });
      const data = await res.json();
      setChatMessages([...newMessages, { role: 'model', text: data.text || 'ขออภัยค่ะ เกิดข้อผิดพลาดในการตอบกลับ' }]);
    } catch (err) {
      console.error(err);
      setChatMessages([
        ...newMessages,
        { role: 'model', text: 'ขออภัยค่ะ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ AI ได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง' }
      ]);
    } finally {
      setIsChatting(false);
    }
  };

  const handlePlayTTS = async (articleId: number, textToSpeak: string) => {
    if (playingArticleId === articleId) {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
        audioPlayerRef.current = null;
      }
      setPlayingArticleId(null);
      return;
    }

    setIsGeneratingAudio(true);
    try {
      const res = await fetch('/api/gemini/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSpeak, voiceName: 'Kore' })
      });
      const data = await res.json();
      if (data.audioBase64) {
        if (audioPlayerRef.current) {
          audioPlayerRef.current.pause();
        }
        const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
        audioPlayerRef.current = audio;
        setPlayingArticleId(articleId);
        audio.play();
        audio.onended = () => {
          setPlayingArticleId(null);
          audioPlayerRef.current = null;
        };
      }
    } catch (err) {
      console.error('TTS audio playback error:', err);
      alert('ไม่สามารถสร้างเสียงบรรยายได้ในขณะนี้');
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased pb-12">
      {/* Top Header */}
      <header className="bg-emerald-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center shadow-inner border border-emerald-500">
              <Stethoscope className="w-7 h-7 text-emerald-100" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-emerald-300 font-medium">
                โรงพยาบาลส่งเสริมสุขภาพตำบลบ้านต้าย
              </div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                ระบบสารสนเทศสุขภาพชุมชน อ.โพนสวรรค์ จ.นครพนม
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs bg-emerald-900/80 px-3 py-2 rounded-lg border border-emerald-700/50">
            <MapPin className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>ครอบคลุม 5 หมู่บ้าน | เป้าหมายวัยเจริญพันธุ์ (15-49 ปี): 1,300 คน</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-emerald-900/90 border-t border-emerald-700">
          <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'dashboard'
                  ? 'border-emerald-300 text-white bg-emerald-800/50'
                  : 'border-transparent text-emerald-200 hover:text-white hover:bg-emerald-800/30'
              }`}
            >
              <BarChart3 className="w-4 h-4" /> แดชบอร์ด & สถิติจุมชน
            </button>
            <button
              onClick={() => setActiveTab('assessment')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'assessment'
                  ? 'border-emerald-300 text-white bg-emerald-800/50'
                  : 'border-transparent text-emerald-200 hover:text-white hover:bg-emerald-800/30'
              }`}
            >
              <ShieldAlert className="w-4 h-4" /> ประเมินความเสี่ยงสุขภาพ
            </button>
            <button
              onClick={() => setActiveTab('counselor')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'counselor'
                  ? 'border-emerald-300 text-white bg-emerald-800/50'
                  : 'border-transparent text-emerald-200 hover:text-white hover:bg-emerald-800/30'
              }`}
            >
              <MessageSquare className="w-4 h-4" /> หมอAI ให้คำปรึกษา
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'education'
                  ? 'border-emerald-300 text-white bg-emerald-800/50'
                  : 'border-transparent text-emerald-200 hover:text-white hover:bg-emerald-800/30'
              }`}
            >
              <Volume2 className="w-4 h-4" /> คลังความรู้ & ฟังเสียง AI
            </button>
            <button
              onClick={() => setActiveTab('volunteer')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'volunteer'
                  ? 'border-emerald-300 text-white bg-emerald-800/50'
                  : 'border-transparent text-emerald-200 hover:text-white hover:bg-emerald-800/30'
              }`}
            >
              <Users className="w-4 h-4" /> โซน อสม. & ผู้นำชุมชน
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Context Banner */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                    รพ.สต.บ้านต้าย อ.โพนสวรรค์ จ.นครพนม
                  </span>
                  <h2 className="text-xl font-bold text-emerald-900">
                    ระบบบริหารจัดการสุขภาพและป้องกันโรคติดต่อทางเพศสัมพันธ์เชิงรุก
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 max-w-3xl">
                    ครอบคลุมพื้นที่ 5 หมู่บ้าน ได้แก่ บ้านต้าย (หมู่ 4 และ 12), บ้านทรายคำ, บ้านกุดตระกล้า และบ้านทรายทอง 
                    มุ่งเน้นการเข้าถึงกลุ่มเป้าหมายวัยเจริญพันธุ์ 1,300 คน ลดอุปสรรคการเดินทาง ลดการตีตรา และให้บริการตรวจคัดกรองอย่างเป็นความลับ
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-emerald-200 shadow-sm shrink-0">
                  <div className="text-xs text-slate-500 font-medium">เป้าหมายวัยเจริญพันธุ์ (15-49 ปี)</div>
                  <div className="text-3xl font-extrabold text-emerald-700 mt-1">1,300 <span className="text-sm font-normal text-slate-600">คน</span></div>
                </div>
              </div>
            </div>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">ประชากรเป้าหมายรวม</p>
                  <h3 className="text-2xl font-bold text-slate-800 mt-1">1,300 คน</h3>
                  <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 5 หมู่บ้านในเขตรับผิดชอบ
                  </p>
                </div>
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">ตรวจคัดกรองแล้ว (ปีนี้)</p>
                  <h3 className="text-2xl font-bold text-slate-800 mt-1">919 คน</h3>
                  <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1 font-medium">
                    <Activity className="w-3.5 h-3.5" /> คิดเป็น 70.7% ของเป้าหมาย
                  </p>
                </div>
                <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600">
                  <Stethoscope className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">กลุ่มเสี่ยงที่ติดตามดูแล</p>
                  <h3 className="text-2xl font-bold text-amber-700 mt-1">53 คน</h3>
                  <p className="text-xs text-amber-600 mt-1 flex items-center gap-1 font-medium">
                    <AlertTriangle className="w-3.5 h-3.5" /> อยู่ในระบบรักษา & ติดตาม
                  </p>
                </div>
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                  <ShieldAlert className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">แจกถุงยางอนามัย/อุปกรณ์</p>
                  <h3 className="text-2xl font-bold text-blue-700 mt-1">6,820 ชิ้น</h3>
                  <p className="text-xs text-blue-600 mt-1 flex items-center gap-1 font-medium">
                    <HeartPulse className="w-3.5 h-3.5" /> ผ่านจุดบริการ & อสม. เชิงรุก
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <HeartHandshake className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Villages Table and Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Table of 5 villages */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-emerald-600" /> ข้อมูลประชากรและผลการดำเนินงานแยกตาม 5 หมู่บ้าน
                  </h3>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-medium px-2.5 py-1 rounded-md">
                    รพ.สต.บ้านต้าย
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 text-xs font-semibold border-b border-slate-200">
                        <th className="py-3 px-4">ชื่อหมู่บ้าน</th>
                        <th className="py-3 px-4 text-center">ประชากร 15-49 ปี</th>
                        <th className="py-3 px-4 text-center">ตรวจคัดกรองแล้ว</th>
                        <th className="py-3 px-4 text-center">กลุ่มเสี่ยงสูง</th>
                        <th className="py-3 px-4 text-center">แจกถุงยาง (ชิ้น)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {VILLAGES_DATA.map((v, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-4 font-medium text-slate-800">
                            {v.name} <span className="text-xs text-slate-400 font-normal">({v.moo})</span>
                          </td>
                          <td className="py-3 px-4 text-center font-semibold text-emerald-700">{v.population15_49}</td>
                          <td className="py-3 px-4 text-center">
                            <span className="bg-emerald-50 text-emerald-700 font-medium px-2 py-0.5 rounded text-xs">
                              {v.screened} ({Math.round((v.screened / v.population15_49) * 100)}%)
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className="bg-amber-50 text-amber-700 font-medium px-2 py-0.5 rounded text-xs">
                              {v.riskHigh} คน
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center text-slate-600">{v.condomDistributed.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Contextual Sidebar / Insights */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-emerald-600" /> บริบทพื้นที่ & มาตรการเชิงรุก
                </h3>
                <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                  <div className="p-3 bg-emerald-50/70 rounded-lg border border-emerald-100">
                    <p className="font-semibold text-emerald-900 mb-1">การเคลื่อนย้ายแรงงาน</p>
                    ประชากรวัยทำงานบางส่วนเดินทางไปทำงานนอกชุมชน ทำให้พฤติกรรมทางเพศอาจได้รับอิทธิพลภายนอก ทาง รพ.สต. จึงเน้นคัดกรองช่วงเทศกาลกลับบ้าน
                  </div>
                  <div className="p-3 bg-teal-50/70 rounded-lg border border-teal-100">
                    <p className="font-semibold text-teal-900 mb-1">ลดการตีตรา (Stigma Reduction)</p>
                    สร้างความตระหนักว่าโรคติดต่อทางเพศสัมพันธ์รักษาหายได้ โดยอาศัยเครือข่าย อสม. เข้าถึงบ้านอย่างไร้รอยต่อ
                  </div>
                  <div className="p-3 bg-blue-50/70 rounded-lg border border-blue-100">
                    <p className="font-semibold text-blue-900 mb-1">คลินิกสัญจร รพ.สต.บ้านต้าย</p>
                    ให้บริการปรึกษาลับเฉพาะ เจาะเลือดตรวจซิฟิลิส/เอชไอวี พร้อมผลตรวจรวดเร็ว และส่งต่อ รพ.โพนสวรรค์ หากจำเป็น
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('assessment')}
                  className="w-full mt-2 bg-emerald-700 hover:bg-emerald-800 text-white font-medium py-2.5 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <ShieldAlert className="w-4 h-4" /> เริ่มประเมินความเสี่ยงส่วนตัว
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RISK ASSESSMENT */}
        {activeTab === 'assessment' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
            <div className="text-center mb-6">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                ระบบคัดกรองความเสี่ยงทางเพศสัมพันธ์ (Confidential Self-Assessment)
              </span>
              <h2 className="text-2xl font-bold text-slate-800 mt-2">แบบประเมินสุขภาพและแนวทางป้องกัน</h2>
              <p className="text-sm text-slate-500 mt-1">
                ข้อมูลของท่านจะถูกเก็บเป็นความลับสูงสุด ใช้สำหรับประเมินและให้คำแนะนำเพื่อสุขภาพที่ดีโดย รพ.สต.บ้านต้าย
              </p>
            </div>

            {surveyStep === 1 && (
              <form onSubmit={() => setSurveyStep(2)} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">กลุ่มอายุของท่าน</label>
                    <select
                      value={surveyAnswers.ageGroup}
                      onChange={(e) => setSurveyAnswers({ ...surveyAnswers, ageGroup: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="15-24">15 - 24 ปี (กลุ่มเยาวชน)</option>
                      <option value="25-34">25 - 34 ปี</option>
                      <option value="35-49">35 - 49 ปี (กลุ่มวัยเจริญพันธุ์)</option>
                      <option value="50+">50 ปีขึ้นไป</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">ภูมิลำเนา / หมู่บ้านในเขตรับผิดชอบ</label>
                    <select
                      value={surveyAnswers.village}
                      onChange={(e) => setSurveyAnswers({ ...surveyAnswers, village: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="บ้านต้าย (หมู่ 4)">บ้านต้าย (หมู่ 4)</option>
                      <option value="บ้านต้าย (หมู่ 12)">บ้านต้าย (หมู่ 12)</option>
                      <option value="บ้านทรายคำ">บ้านทรายคำ</option>
                      <option value="บ้านกุดตระกล้า">บ้านกุดตระกล้า</option>
                      <option value="บ้านทรายทอง">บ้านทรายทอง</option>
                      <option value="นอกเขตพื้นที่">พื้นที่อื่นๆ / นอกเขต</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">ในช่วง 6 เดือนที่ผ่านมา ท่านมีคู่นอนใหม่หรือเปลี่ยนคู่นอนหรือไม่?</label>
                    <select
                      value={surveyAnswers.hasNewPartner}
                      onChange={(e) => setSurveyAnswers({ ...surveyAnswers, hasNewPartner: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="no">ไม่มีคู่นอนใหม่</option>
                      <option value="yes">มีคู่นอนใหม่ / หลายคน</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSurveyStep(2)}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-medium py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  ถัดไป <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {surveyStep === 2 && (
              <form onSubmit={handleRunAssessment} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">ท่านใช้ถุงยางอนามัยสม่ำเสมอในการมีเพศสัมพันธ์หรือไม่?</label>
                    <select
                      value={surveyAnswers.usedCondom}
                      onChange={(e) => setSurveyAnswers({ ...surveyAnswers, usedCondom: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="always">ใช้ทุกครั้ง</option>
                      <option value="sometimes">ใช้เป็นบางครั้ง</option>
                      <option value="never">ไม่ได้ใช้</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">ท่านมีอาการผิดปกติ เช่น มีแผลที่อวัยวะเพศ หนองไหล ปัสสาวะแสบขัด หรือผื่นแปลกๆ หรือไม่?</label>
                    <select
                      value={surveyAnswers.hasSymptoms}
                      onChange={(e) => setSurveyAnswers({ ...surveyAnswers, hasSymptoms: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="no">ไม่มีอาการผิดปกติ</option>
                      <option value="yes">มีอาการผิดปกติ (ควรพบแพทย์)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">ท่านเคยตรวจเลือดคัดกรองซิฟิลิสและเอชไอวีในช่วง 1 ปีที่ผ่านมาหรือไม่?</label>
                    <select
                      value={surveyAnswers.screenedLastYear}
                      onChange={(e) => setSurveyAnswers({ ...surveyAnswers, screenedLastYear: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="yes">เคยตรวจแล้ว</option>
                      <option value="no">ยังไม่เคยตรวจ</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSurveyStep(1)}
                    className="w-1/3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium py-3 rounded-xl transition-colors"
                  >
                    ย้อนกลับ
                  </button>
                  <button
                    type="submit"
                    disabled={isAssessing}
                    className="w-2/3 bg-emerald-700 hover:bg-emerald-800 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                  >
                    {isAssessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> กำลังประเมินผลด้วย AI...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" /> วิเคราะห์ผลความเสี่ยง
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {surveyStep === 3 && assessmentResult && (
              <div className="space-y-6">
                <div
                  className={`p-5 rounded-2xl border ${
                    assessmentResult.riskLevel === 'High'
                      ? 'bg-red-50 border-red-200 text-red-900'
                      : assessmentResult.riskLevel === 'Moderate'
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {assessmentResult.riskLevel === 'High' ? (
                      <ShieldAlert className="w-8 h-8 text-red-600 shrink-0" />
                    ) : assessmentResult.riskLevel === 'Moderate' ? (
                      <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0" />
                    ) : (
                      <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" />
                    )}
                    <div>
                      <h3 className="font-bold text-lg">
                        ระดับความเสี่ยง: {assessmentResult.riskLevel === 'High' ? 'สูง' : assessmentResult.riskLevel === 'Moderate' ? 'ปานกลาง' : 'ต่ำ (ปฏิบัติตัวดี)'}
                      </h3>
                      <p className="text-sm mt-1">{assessmentResult.summary}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> คำแนะนำเฉพาะบุคคลจาก รพ.สต.บ้านต้าย
                  </h4>
                  <ul className="space-y-2">
                    {assessmentResult.recommendations?.map((rec: string, idx: number) => (
                      <li key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-sm text-slate-700 flex items-start gap-2">
                        <span className="bg-emerald-100 text-emerald-800 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-teal-50 rounded-xl border border-teal-200 text-xs text-teal-900">
                  <p className="font-bold mb-1">แนวทางปฏิบัติทันที:</p>
                  <p>{assessmentResult.actionPlan}</p>
                  <div className="mt-3 pt-3 border-t border-teal-200 flex flex-wrap items-center justify-between gap-2">
                    <span>📞 สายด่วน รพ.สต.บ้านต้าย: 042-xxx-xxxx</span>
                    <button
                      onClick={() => {
                        setSurveyStep(1);
                        setAssessmentResult(null);
                      }}
                      className="bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-emerald-800 transition-colors"
                    >
                      ทำแบบประเมินอีกครั้ง
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: AI COUNSELOR CHAT */}
        {activeTab === 'counselor' && (
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[650px]">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 bg-emerald-800 text-white rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-700 rounded-full flex items-center justify-center border border-emerald-500">
                  <Stethoscope className="w-5 h-5 text-emerald-100" />
                </div>
                <div>
                  <h3 className="font-bold text-base">หมอAI ประจำ รพ.สต.บ้านต้าย</h3>
                  <p className="text-xs text-emerald-200">ให้คำปรึกษาเป็นความลับ • ปลอดภัย • ไม่ตัดสิน</p>
                </div>
              </div>
              <span className="text-xs bg-emerald-700 text-emerald-100 px-2.5 py-1 rounded-full font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> ออนไลน์
              </span>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-emerald-700 text-white rounded-br-none shadow-sm'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isChatting && (
                <div className="flex justify-start">
                  <div className="bg-white text-slate-600 border border-slate-200 rounded-2xl rounded-bl-none px-4 py-3 text-sm flex items-center gap-2 shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                    <span>หมอAI กำลังพิมพ์คำแนะนำด้วยความใส่ใจ...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggested Prompts */}
            <div className="px-4 py-2 bg-slate-100 border-t border-slate-200 flex gap-2 overflow-x-auto scrollbar-none text-xs">
              <button
                onClick={() => setChatInput('อยากตรวจซิฟิลิสและเอชไอวีที่ รพ.สต.บ้านต้าย ต้องทำอย่างไรบ้างคะ?')}
                className="bg-white hover:bg-emerald-50 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
              >
                💉 ตรวจเลือดฟรีที่ รพ.สต.
              </button>
              <button
                onClick={() => setChatInput('มีอาการแผลที่อวัยวะเพศแต่ไม่เจ็บ เกิดจากอะไรคะ?')}
                className="bg-white hover:bg-emerald-50 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
              >
                🩺 อาการแผลไม่เจ็บ
              </button>
              <button
                onClick={() => setChatInput('ขอคำแนะนำวิธีคุยเรื่องการป้องกันกับแฟนหน่อยค่ะ')}
                className="bg-white hover:bg-emerald-50 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
              >
                💬 วิธีคุยเรื่องป้องกัน
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendChatMessage} className="p-4 bg-white border-t border-slate-200 rounded-b-2xl flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="พิมพ์ข้อความปรึกษาปัญหา 5 หมู่บ้าน หรือเรื่องสุขภาพ..."
                className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={isChatting || !chatInput.trim()}
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center justify-center disabled:opacity-50 shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: EDUCATION & TTS */}
        {activeTab === 'education' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-emerald-900 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-emerald-700" /> คลังความรู้สุขภาพชุมชน & เสียงบรรยายอัจฉริยะ (Gemini TTS)
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                คลิกปุ่ม "ฟังเสียงบรรยาย" เพื่อรับฟังเสียงบรรยายบทความสุขภาพด้วยน้ำเสียงอบอุ่น เป็นมืออาชีพ ขับเคลื่อนด้วยโมเดลเสียงอัจฉริยะ
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HEALTH_ARTICLES.map((article) => (
                <div key={article.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="space-y-3">
                    <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                      {article.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800">{article.title}</h3>
                    <p className="text-sm text-slate-600">{article.summary}</p>
                    <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
                      {article.content}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">รพ.สต.บ้านต้าย อ.โพนสวรรค์</span>
                    <button
                      onClick={() => handlePlayTTS(article.id, article.audioText)}
                      disabled={isGeneratingAudio && playingArticleId !== article.id}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm ${
                        playingArticleId === article.id
                          ? 'bg-amber-600 hover:bg-amber-700 text-white'
                          : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                      }`}
                    >
                      {isGeneratingAudio && playingArticleId !== article.id ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> กำลังสร้างเสียง...
                        </>
                      ) : playingArticleId === article.id ? (
                        <>
                          <Square className="w-4 h-4 fill-current" /> หยุดฟังเสียง
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4" /> ฟังเสียงบรรยาย (TTS)
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ASRV / VOLUNTEER PORTAL */}
        {activeTab === 'volunteer' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-teal-900 flex items-center gap-2">
                <Users className="w-6 h-6 text-teal-700" /> โซนสนับสนุนการทำงาน อสม. & ผู้นำชุมชน 5 หมู่บ้าน
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                เครื่องมือสำหรับอาสาสมัครสาธารณสุขประจำหมู่บ้าน (อสม.) ในการบันทึกกิจกรรมเยี่ยมบ้าน แจกเวชภัณฑ์ และวางแผนรณรงค์เชิงรุก
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form to log outreach activity */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-600" /> บันทึกกิจกรรม อสม. เชิงรุก
                </h3>

                {logSuccess && (
                  <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    บันทึกข้อมูลกิจกรรมสำเร็จ ขอบคุณพี่น้อง อสม. ทุกท่าน!
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setVolunteerLogsList([
                      {
                        date: new Date().toISOString().split('T')[0],
                        village: volunteerLog.village,
                        activity: volunteerLog.activityType,
                        count: Number(volunteerLog.condomsDistributed)
                      },
                      ...volunteerLogsList
                    ]);
                    setLogSuccess(true);
                    setTimeout(() => setLogSuccess(false), 4000);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">หมู่บ้านที่ปฏิบัติงาน</label>
                    <select
                      value={volunteerLog.village}
                      onChange={(e) => setVolunteerLog({ ...volunteerLog, village: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="บ้านต้าย (หมู่ 4)">บ้านต้าย (หมู่ 4)</option>
                      <option value="บ้านต้าย (หมู่ 12)">บ้านต้าย (หมู่ 12)</option>
                      <option value="บ้านทรายคำ">บ้านทรายคำ</option>
                      <option value="บ้านกุดตระกล้า">บ้านกุดตระกล้า</option>
                      <option value="บ้านทรายทอง">บ้านทรายทอง</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">ประเภทกิจกรรม</label>
                    <select
                      value={volunteerLog.activityType}
                      onChange={(e) => setVolunteerLog({ ...volunteerLog, activityType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="เยี่ยมบ้านให้ความรู้/แจกถุงยาง">เยี่ยมบ้านให้ความรู้ / แจกถุงยาง</option>
                      <option value="รณรงค์คัดกรองสุขภาพวัยรุ่น">รณรงค์คัดกรองสุขภาพวัยรุ่น</option>
                      <option value="ประชาสัมพันธ์คลินิก รพ.สต.">ประชาสัมพันธ์คลินิก รพ.สต.</option>
                      <option value="ติดตามกลุ่มเสี่ยงนัดหมาย">ติดตามกลุ่มเสี่ยงนัดหมาย</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">จำนวนครัวเรือนที่เข้าถึง</label>
                    <input
                      type="number"
                      value={volunteerLog.householdsVisited}
                      onChange={(e) => setVolunteerLog({ ...volunteerLog, householdsVisited: Number(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">จำนวนถุงยางอนามัยที่แจก (ชิ้น)</label>
                    <input
                      type="number"
                      value={volunteerLog.condomsDistributed}
                      onChange={(e) => setVolunteerLog({ ...volunteerLog, condomsDistributed: Number(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">บันทึกเพิ่มเติม / ข้อเสนอแนะ</label>
                    <textarea
                      rows={3}
                      value={volunteerLog.notes}
                      onChange={(e) => setVolunteerLog({ ...volunteerLog, notes: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-medium py-2.5 rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" /> บันทึกผลงาน อสม.
                  </button>
                </form>
              </div>

              {/* Logs history & guidelines */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-600" /> ประวัติการปฏิบัติงานเชิงรุกในพื้นที่
                  </h3>
                  <div className="space-y-3">
                    {volunteerLogsList.map((log, idx) => (
                      <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 text-sm">{log.village}</span>
                            <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded font-medium">{log.activity}</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">วันที่: {log.date} • แจกอุปกรณ์: {log.count} ชิ้น</p>
                        </div>
                        <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg font-medium border border-emerald-200">
                          รายงานแล้ว
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-base mb-2 flex items-center gap-2 text-emerald-200">
                    <Sparkles className="w-5 h-5" /> แนวทางการสื่อสารสำหรับ อสม. (ลดการตีตรา)
                  </h3>
                  <ul className="space-y-2 text-xs text-emerald-100 leading-relaxed">
                    <li>• เน้นการพูดคุยด้วยความเห็นอกเห็นใจ ไม่ตัดสิน หรือวิจารณ์วิถีชีวิตส่วนตัวของผู้รับบริการ</li>
                    <li>• เน้นย้ำว่าการตรวจเลือดหาซิฟิลิสและเอชไอวีเป็นเรื่องปกติของการดูแลสุขภาพประจำปี เหมือนการวัดความดันโลหิต</li>
                    <li>• ประสานส่งต่อผู้รับบริการมายัง รพ.สต.บ้านต้าย ได้อย่างมั่นใจ เพราะข้อมูลทุกอย่างเป็นความลับทางการแพทย์ 100%</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 mt-12 pt-6 border-t border-slate-200 text-center text-xs text-slate-500">
        <p>ระบบสารสนเทศสุขภาพชุมชน รพ.สต.บ้านต้าย อำเภอโพนสวรรค์ จังหวัดนครพนม (5 หมู่บ้าน: บ้านต้าย หมู่ 4, หมู่ 12, บ้านทรายคำ, บ้านกุดตระกล้า, บ้านทรายทอง)</p>
        <p className="mt-1">พัฒนาเพื่อสนับสนุนการสาธารณสุขมูลฐานและการป้องกันโรคเชิงรุกด้วยเทคโนโลยีปัญญาประดิษฐ์</p>
      </footer>
    </div>
  );
}

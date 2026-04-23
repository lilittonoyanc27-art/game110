import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  User, 
  Trophy, 
  ChevronRight, 
  RotateCcw, 
  Sparkles, 
  Zap, 
  Heart,
  Music2,
  Mic2
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---

interface Question {
  id: number;
  sentence: string;
  translation: string;
  options: string[];
  correct: string;
}

// --- Data: 20 Questions (Tocar Conjugations) ---

const QUESTIONS: Question[] = [
  { id: 1, sentence: "Yo ____ el piano cada día.", translation: "Ես ամեն օր դաշնամուր եմ նվագում:", options: ["toco", "tocas", "toca"], correct: "toco" },
  { id: 2, sentence: "Tú ____ la guitarra muy bien.", translation: "Դու շատ լավ կիթառ ես նվագում:", options: ["tocas", "toca", "tocamos"], correct: "tocas" },
  { id: 3, sentence: "Él ____ el violín en la orquesta.", translation: "Նա ջութակ է նվագում նվագախմբում:", options: ["toco", "toca", "tocan"], correct: "toca" },
  { id: 4, sentence: "Nosotros ____ la flauta.", translation: "Մենք ֆլեյտա ենք նվագում:", options: ["tocamos", "tocáis", "tocan"], correct: "tocamos" },
  { id: 5, sentence: "Ustedes ____ la batería con energía.", translation: "Դուք (հոգնակի) էներգիայով եք հարվածային գործիքներ նվագում:", options: ["toca", "tocamos", "tocan"], correct: "tocan" },
  { id: 6, sentence: "Ella ____ a la puerta.", translation: "Նա թակում է դուռը:", options: ["toco", "toca", "tocas"], correct: "toca" },
  { id: 7, sentence: "¿____ tú el arpa?", translation: "Դու տավիղ նվագո՞ւմ ես:", options: ["Toco", "Tocas", "Toca"], correct: "Tocas" },
  { id: 8, sentence: "Mis hermanos ____ el saxofón.", translation: "Իմ եղբայրները սաքսոֆոն են նվագում:", options: ["tocan", "toca", "tocamos"], correct: "tocan" },
  { id: 9, sentence: "Yo ____ el timbre.", translation: "Ես զանգը տալիս եմ:", options: ["toco", "tocas", "toca"], correct: "toco" },
  { id: 10, sentence: "Vosotros ____ el clarinete.", translation: "Դուք (Իսպանիայում) կլարնետ եք նվագում:", options: ["tocamos", "tocáis", "tocan"], correct: "tocáis" },
  { id: 11, sentence: "El músico ____ la trompeta.", translation: "Երաժիշտը շեփոր է նվագում:", options: ["toca", "toco", "tocan"], correct: "toca" },
  { id: 12, sentence: "Nosotros ____ el bajo eléctrico.", translation: "Մենք բաս-կիթառ ենք նվագում:", options: ["tocamos", "tocas", "tocan"], correct: "tocamos" },
  { id: 13, sentence: "Ellas ____ una canción hermosa.", translation: "Նրանք գեղեցիկ երգ են նվագում:", options: ["toco", "toca", "tocan"], correct: "tocan" },
  { id: 14, sentence: "¿Usted ____ el violonchelo?", translation: "Դուք (հարգալից) թավջութակ նվագո՞ւմ եք:", options: ["toco", "toca", "tocas"], correct: "toca" },
  { id: 15, sentence: "Tú ____ los platillos.", translation: "Դու ծնծղաներ ես նվագում:", options: ["tocas", "toca", "toco"], correct: "tocas" },
  { id: 16, sentence: "Los niños ____ las campanas.", translation: "Երեխաները զանգերն են հնչեցնում:", options: ["toca", "tocamos", "tocan"], correct: "tocan" },
  { id: 17, sentence: "Yo ____ la pandereta.", translation: "Ես դափ եմ նվագում:", options: ["toco", "toca", "tocas"], correct: "toco" },
  { id: 18, sentence: "Nosotros ____ el acordeón.", translation: "Մենք ակորդեոն ենք նվագում:", options: ["tocas", "tocamos", "tocan"], correct: "tocamos" },
  { id: 19, sentence: "Él ____ mi hombro para saludar.", translation: "Նա դիպչում է իմ ուսին ողջունելու համար:", options: ["toco", "toca", "tocan"], correct: "toca" },
  { id: 20, sentence: "¿Quién ____ la armónica?", translation: "Ո՞վ է շրթհարմոն նվագում:", options: ["toco", "toca", "tocas"], correct: "toca" }
];

// --- Components ---

const PlayerAvatar = ({ name, color, isActive, jump, score }: { 
  name: string; 
  color: string; 
  isActive: boolean; 
  jump: boolean;
  score: number;
}) => (
  <div className="flex flex-col items-center gap-4">
    <div className="relative">
      <motion.div 
        animate={{ 
          y: jump ? -100 : 0,
          scale: isActive ? 1.1 : 0.9,
          opacity: isActive ? 1 : 0.5
        }}
        transition={{ 
          y: { type: "spring", stiffness: 300, damping: 10 },
          duration: 0.3 
        }}
        className={`w-28 h-28 md:w-36 md:h-36 rounded-full flex items-center justify-center border-4 ${color} shadow-2xl relative bg-stone-900 overflow-hidden`}
      >
        <User size={80} className="text-white opacity-80" />
        {isActive && (
           <motion.div 
             animate={{ opacity: [0, 1, 0] }}
             transition={{ repeat: Infinity, duration: 1.5 }}
             className="absolute inset-0 bg-white/10"
           />
        )}
      </motion.div>
      
      {/* Name Tag */}
      <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest text-white shadow-lg ${color.split(' ')[0]}`}>
        {name}
      </div>

      {jump && (
        <motion.div 
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0], y: -50 }}
          className="absolute top-0 left-0 text-yellow-400"
        >
          <Sparkles size={32} />
        </motion.div>
      )}
    </div>

    {/* Score Display */}
    <div className="bg-stone-900 border border-stone-800 px-6 py-2 rounded-2xl">
       <span className="text-2xl font-black italic text-white">{score}</span>
    </div>
  </div>
);

export default function TocarChallenge() {
  const [view, setView] = useState<'intro' | 'play' | 'result'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState({ Gor: 0, Gayane: 0 });
  const [turn, setTurn] = useState<'Gor' | 'Gayane'>('Gor');
  const [feedback, setFeedback] = useState<{ correct: boolean } | null>(null);
  const [isJumping, setIsJumping] = useState(false);

  const startChallenge = () => {
    setView('play');
    setCurrentIdx(0);
    setScores({ Gor: 0, Gayane: 0 });
    setTurn('Gor');
    setFeedback(null);
  };

  const handleAnswer = (opt: string) => {
    if (feedback) return;
    const isCorrect = opt === QUESTIONS[currentIdx].correct;
    
    if (isCorrect) {
      setScores(s => ({ ...s, [turn]: s[turn] + 1 }));
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 600);
    }
    
    setFeedback({ correct: isCorrect });

    // Auto next after delay
    setTimeout(() => {
      if (currentIdx < QUESTIONS.length - 1) {
        setCurrentIdx(c => c + 1);
        setTurn(t => t === 'Gor' ? 'Gayane' : 'Gor');
        setFeedback(null);
      } else {
        setView('result');
        confetti({ particleCount: 200, spread: 70, origin: { y: 0.6 } });
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#08080c] text-white font-sans p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute top-[-10%] right-[-10%] rotate-12"><Music size={400} /></div>
        <div className="absolute bottom-[-10%] left-[-10%] -rotate-12"><Music2 size={350} /></div>
      </div>

      <AnimatePresence mode="wait">

        {/* INTRO */}
        {view === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -50 }}
            className="z-10 text-center space-y-12 max-w-lg"
          >
            <div className="space-y-6">
              <div className="flex justify-center gap-8">
                 <div className="p-1 rounded-full bg-gradient-to-tr from-orange-600 to-yellow-500">
                    <div className="w-24 h-24 rounded-full bg-stone-900 flex items-center justify-center">
                       <User size={50} className="text-orange-500" />
                    </div>
                 </div>
                 <div className="p-1 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500">
                    <div className="w-24 h-24 rounded-full bg-stone-900 flex items-center justify-center">
                       <User size={50} className="text-blue-500" />
                    </div>
                 </div>
              </div>
              <h1 className="text-6xl md:text-7xl font-black italic tracking-tighter uppercase leading-none">
                Tocar <span className="text-indigo-500">Master</span>
              </h1>
              <p className="text-stone-400 font-bold italic text-lg max-w-sm mx-auto">
                Մրցույթ Գոռի և Գայանեի միջև: Ընտրե՛ք "Tocar" բայի ճիշտ խոնարհումը և թռեք դեպի հաղթանակ:
              </p>
            </div>

            <button 
              onClick={startChallenge}
              className="w-full py-8 bg-indigo-600 hover:bg-indigo-500 rounded-[50px] font-black text-4xl uppercase italic tracking-tighter shadow-3xl transition-all active:scale-95 flex items-center justify-center gap-4 border-b-[10px] border-indigo-900"
            >
              Start Game <Zap size={40} className="animate-pulse" />
            </button>
          </motion.div>
        )}

        {/* PLAY */}
        {view === 'play' && (
          <motion.div 
            key="play"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="z-10 w-full max-w-4xl flex flex-col items-center gap-12"
          >
            {/* Progress Bar */}
            <div className="w-full max-w-md bg-stone-900 h-2 rounded-full overflow-hidden">
               <motion.div 
                 animate={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
                 className="h-full bg-indigo-500"
               />
            </div>

            {/* Players Stage */}
            <div className="grid grid-cols-2 gap-12 md:gap-32 items-end w-full max-w-2xl px-4 h-64">
               <PlayerAvatar 
                 name="Gor" 
                 color="border-orange-500 bg-orange-600" 
                 isActive={turn === 'Gor'} 
                 jump={turn === 'Gor' && isJumping}
                 score={scores.Gor}
               />
               <PlayerAvatar 
                 name="Gayane" 
                 color="border-blue-500 bg-blue-600" 
                 isActive={turn === 'Gayane'} 
                 jump={turn === 'Gayane' && isJumping}
                 score={scores.Gayane}
               />
            </div>

            {/* Question Card */}
            <div className="w-full bg-stone-900 border-2 border-stone-800 p-8 md:p-12 rounded-[50px] space-y-6 text-center shadow-4xl relative">
               <div className="flex justify-center mb-4">
                  <div className={`px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${turn === 'Gor' ? 'border-orange-500/50 text-orange-400' : 'border-blue-500/50 text-blue-400'}`}>
                     {turn}'s Turn
                  </div>
               </div>
               <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter text-white">
                 {QUESTIONS[currentIdx].sentence.split('____').map((part, i) => (
                   <span key={i}>
                     {part}
                     {i === 0 && <span className="text-indigo-500 underline decoration-4 md:decoration-8 underline-offset-[8px]">____</span>}
                   </span>
                 ))}
               </h2>
               <p className="text-stone-400 font-bold italic text-lg md:text-xl">
                 {QUESTIONS[currentIdx].translation}
               </p>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
               {QUESTIONS[currentIdx].options.map(opt => {
                 const isCorrectStatus = opt === QUESTIONS[currentIdx].correct;
                 return (
                   <button
                     key={opt}
                     disabled={!!feedback}
                     onClick={() => handleAnswer(opt)}
                     className={`
                       py-6 md:py-8 rounded-[35px] font-black text-3xl uppercase italic tracking-tighter transition-all border-b-[6px]
                       ${feedback 
                         ? (isCorrectStatus ? 'bg-emerald-600 border-emerald-900 border-b-0 translate-y-2' : 'bg-stone-900 border-stone-950 opacity-20')
                         : 'bg-stone-800 border-stone-950 text-white hover:bg-stone-700 active:translate-y-1 active:border-b-0'
                       }
                     `}
                   >
                     {opt}
                   </button>
                 );
               })}
            </div>
            
            {/* Feedback Mini HUD */}
            <div className="h-12">
               {feedback && (
                 <motion.div 
                   initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                   className={`flex items-center gap-3 font-black uppercase text-xs tracking-widest ${feedback.correct ? 'text-emerald-500' : 'text-rose-500'}`}
                 >
                    {feedback.correct ? <Sparkles size={16} /> : <Zap size={16} />}
                    {feedback.correct ? "Great Jump!" : "Oops! Missed"}
                 </motion.div>
               )}
            </div>
          </motion.div>
        )}

        {/* RESULT */}
        {view === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center space-y-12 max-w-lg w-full"
          >
            <div className="relative inline-block">
               <Trophy size={140} className="text-yellow-500 drop-shadow-[0_0_60px_rgba(234,179,8,0.5)] animate-bounce" />
            </div>

            <div className="bg-stone-900/80 border border-stone-800 p-10 rounded-[60px] space-y-8 backdrop-blur-2xl">
               <h2 className="text-6xl font-black italic tracking-tighter uppercase leading-none">Game Over</h2>
               
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-8 rounded-[40px] bg-orange-600/20 border border-orange-500/30">
                     <p className="text-[10px] font-black uppercase text-orange-500 mb-2">Gor</p>
                     <p className="text-6xl font-black italic">{scores.Gor}</p>
                  </div>
                  <div className="p-8 rounded-[40px] bg-blue-600/20 border border-blue-500/30">
                     <p className="text-[10px] font-black uppercase text-blue-500 mb-2">Gayane</p>
                     <p className="text-6xl font-black italic">{scores.Gayane}</p>
                  </div>
               </div>

               <div className="bg-indigo-500/10 p-6 rounded-3xl border border-indigo-500/20">
                  <p className="text-2xl font-black italic text-indigo-400 leading-tight">
                    {scores.Gor > scores.Gayane ? "🎙️ Գոռը նվաճեց բեմը: Նա իսկական մաեստրո է:" : 
                     scores.Gayane > scores.Gor ? "🎹 Գայանեն փայլեց իր գիտելիքներով: Հաղթանակ:" : 
                     "✨ Հիանալի դուետ: Դուք երկուսդ էլ լավագույնն եք:"}
                  </p>
               </div>
            </div>

            <button 
              onClick={() => setView('intro')}
              className="w-full py-9 bg-white text-black rounded-[50px] font-black text-4xl uppercase italic tracking-tighter shadow-3xl active:scale-95 transition-all flex items-center justify-center gap-4"
            >
              Play Again <RotateCcw size={40} />
            </button>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Footer Info */}
      <footer className="fixed bottom-8 flex flex-col items-center gap-2 opacity-10 pointer-events-none">
         <div className="flex gap-4">
            <Music size={16} />
            <Music2 size={16} />
            <Mic2 size={16} />
         </div>
         <p className="text-[10px] font-black uppercase tracking-[1em]">Tocar Form Challenge</p>
      </footer>

    </div>
  );
}

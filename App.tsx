import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Gamepad2, Sun, Moon, Sparkles, CheckSquare, GraduationCap, Award, Compass, Heart,
  Trophy, CheckCircle2, AlertCircle, RotateCcw, ChevronRight, ArrowRight, Info, MessageSquare, Volume2, Search
} from 'lucide-react';

// ==========================================
// 1. TYPES & INTERFACES
// ==========================================
export interface Lesson {
  id: string;
  titleArm: string;
  titleEsp: string;
  content: string;
  points: string[];
  examples: {
    esp: string;
    arm: string;
    explanation?: string;
  }[];
}

export interface VocabularyItem {
  word: string;
  gender: 'el' | 'la';
  meaning: string;
}

// ==========================================
// 2. STATIC THEORY & VOCABULARY DATA
// ==========================================
export const LESSONS: Lesson[] = [
  {
    id: 'superlatives',
    titleArm: 'Pretérito Perfecto + գերադրական աստիճան',
    titleEsp: 'Estructura Clave',
    content: 'Այս կաղապարով մենք հարցնում ենք կամ պատմում մեր կյանքի «ամենա...» փորձառությունների մասին:',
    points: [
      'Կառուցվածք՝ ¿Cuál es el/la + գոյական + más + ածական + que + Pretérito Perfecto?',
      'Հայերեն իմաստը՝ Ո՞րն է ամենա... բանը, որ դու երբևէ ... ես։',
      'Օրինակ՝ ¿Cuál es la mejor película que has visto? (Ո՞րն է ամենալավ ֆիլմը, որ դու տեսել ես։)'
    ],
    examples: [
      { esp: '¿Cuál es la mejor película que has visto?', arm: 'Ո՞րն է ամենալավ ֆիլմը, որ դու տեսել ես։' },
      { esp: 'La mejor película que he visto es Titanic.', arm: 'Ամենալավ ֆիլմը, որ ես տեսել եմ, «Տիտանիկն» է։' },
      { esp: '¿Cuál es la ciudad más bonita que has visitado?', arm: 'Ո՞րն է ամենագեղեցիկ քաղաքը, որ դու այցելել ես։' },
      { esp: 'La ciudad más bonita que he visitado es Barcelona.', arm: 'Ամենագեղեցիկ քաղաքը, որ ես այցելել եմ, Բարսելոնան է։' },
      { esp: '¿Cuál es el libro más interesante que has leído?', arm: 'Ո՞րն է ամենահետաքրքիր գիրքը, որ դու կարդացել ես։' },
      { esp: 'El libro más interesante que he leído es este libro.', arm: 'Ամենահետաքրքիր գիրքը, որ ես կարդացել եմ, այս գիրքն է։' },
      { esp: '¿Cuál es la comida más rica que has probado?', arm: 'Ո՞րն է ամենահամեղ ուտելիքը, որ դու փորձել ես։' },
      { esp: 'La comida más rica que he probado es la paella.', arm: 'Ամենահամեղ ուտելիքը, որ ես փորձել եմ, պաեյան է։' },
      { esp: '¿Cuál es el examen más difícil que has hecho?', arm: 'Ո՞րն է ամենադժվար քննությունը, որ դու հանձնել / արել ես։' },
      { esp: 'El examen más difícil que he hecho es el examen de español.', arm: 'Ամենադժվար քննությունը, որ ես արել եմ, իսպաներենի քննությունն է։' }
    ]
  },
  {
    id: 'el_la_choice',
    titleArm: 'El / la ինչպե՞ս ընտրել',
    titleEsp: 'Artículos Definidos',
    content: 'Իսպաներենում գոյականներն ունեն սեռ։ Ըստ դրա ընտրում ենք որոշյալ հոդը:',
    points: [
      'Արական սեռի բառերի համար օգտագործում ենք "el": el libro, el viaje, el restaurante, el día:',
      'Իգական սեռի բառերի համար օգտագործում ենք "la": la película, la ciudad, la comida, la canción:',
      'Ուշադրություն. "el día" արական է, չնայած վերջանում է "a"-ով:'
    ],
    examples: [
      { esp: '¿Cuál es el libro más interesante que has leído?', arm: 'Ո՞րն է ամենահետաքրքիր գիրքը, որ դու կարդացել ես։ (libro - արական)' },
      { esp: '¿Cuál es la canción más bonita que has escuchado?', arm: 'Ո՞րն է ամենագեղեցիկ երգը, որ դու լսել ես։ (canción - իգական)' }
    ]
  },
  {
    id: 'mas_adjective',
    titleArm: 'más + ածական (Գերադրական աստիճան)',
    titleEsp: 'Superlativos con "más"',
    content: 'Համեմատություն և գերադրական աստիճան կազմելու համար ածականից առաջ ավելացնում ենք "más" (ավելի / ամենա) բառը:',
    points: [
      'más bonito — ամենագեղեցիկ / ավելի գեղեցիկ',
      'más interesante — ամենահետաքրքիր / ավելի հետաքրքիր',
      'más difícil — ամենադժվար / ավելի դժվար',
      'más fácil — ամենահեշտ / ավելի հեշտ',
      'más divertido — ամենազվարճալի / ավելի զվարճալի',
      'más caro — ամենաթանկ / ավելի թանկ'
    ],
    examples: [
      { esp: '¿Cuál es el lugar más bonito que has visitado?', arm: 'Ո՞րն է ամենագեղեցիկ վայրը, որ դու այցելել ես։' }
    ]
  },
  {
    id: 'exception_mejor',
    titleArm: 'Մի կարևոր բացառություն՝ mejor',
    titleEsp: 'Excepción: Mejor',
    content: '«Լավ» ածականի գերադրական ձևը անկանոն է: Չենք ասում "más buena", այլ օգտագործում ենք "mejor":',
    points: [
      'bueno → mejor (լավ → ավելի լավ / լավագույն)',
      'la mejor película (լավագույն ֆիլմը)',
      'el mejor jugador (լավագույն խաղացողը)',
      'la mejor comida (լավագույն ուտելիքը)'
    ],
    examples: [
      { esp: 'la mejor película', arm: 'լավագույն ֆիլմը (առանց "más"-ի)' },
      { esp: 'el mejor jugador', arm: 'լավագույն խաղացողը' }
    ]
  },
  {
    id: 'reflexives',
    titleArm: 'Pretérito Perfecto վերադարձական բայերի հետ',
    titleEsp: 'Verbos Reflexivos',
    content: 'Վերադարձական բայերի (օրինակ՝ levantarse - վեր կենալ) խոնարհումը անցյալ ժամանակաձևում:',
    points: [
      'Կառուցվածք՝ մասնիկ + haber + participio:',
      'Վերադարձական մասնիկը (me, te, se...) ՄԻՇՏ դրվում է օժանդակ բայից (haber) առաջ:',
      'Կաղապար՝ me/te/se/nos/os/se + haber + participio:'
    ],
    examples: [
      { esp: 'Me he levantado.', arm: 'Ես վեր եմ կացել։ (me - ինձ, he - եմ, levantado - վեր կացած)' }
    ]
  },
  {
    id: 'pronouns_table',
    titleArm: 'Վերադարձական մասնիկները և Levantarse բայը',
    titleEsp: 'Pronombres y Conjugación',
    content: 'Դերանունների և «Levantarse» (վեր կենալ) բայի լիարժեք խոնարհումը Pretérito Perfecto-ում:',
    points: [
      'yo → me he levantado (Ես վեր եմ կացել)',
      'tú → te has levantado (Դու վեր ես կացել)',
      'él / ella / usted → se ha levantado (Նա վեր է կացել)',
      'nosotros / nosotras → nos hemos levantado (Մենք վեր ենք կացել)',
      'vosotros / vosotras → os habéis levantado (Դուք վեր եք կացել)',
      'ellos / ellas / ustedes → se han levantado (Նրանք վեր են կացել)'
    ],
    examples: [
      { esp: 'Yo me he levantado temprano.', arm: 'Ես շուտ եմ վեր կացել։' },
      { esp: 'Ellos se han levantado tarde.', arm: 'Նրանք ուշ են վեր կացել։' }
    ]
  },
  {
    id: 'reflexive_examples',
    titleArm: 'Օրինակներ վերադարձական բայերով',
    titleEsp: 'Otros Verbos Reflexivos',
    content: 'Մի շարք կարևոր վերադարձական բայեր, որոնք հաճախ են օգտագործվում առօրյայում:',
    points: [
      'Ducharse (լոգանք ընդունել)՝ Me he duchado (Ես լոգանք եմ ընդունել)',
      'Lavarse (լվացվել)՝ Me he lavado las manos (Ես ձեռքերս լվացել եմ)',
      'Vestirse (հագնվել)՝ Me he vestido (Ես հագնվել եմ)',
      'Acostarse (պառկել / քնել գնալ)՝ Me he acostado tarde (Ես ուշ եմ պառկել)',
      'Despertarse (արթնանալ)՝ Me he despertado a las siete (Ես արթնացել եմ ժամը 7-ին)'
    ],
    examples: [
      { esp: 'Carlos se ha lavado la cara.', arm: 'Կառլոսը դեմքն է լվացել։' },
      { esp: 'Lucía se ha vestido rápido.', arm: 'Լուսիան արագ հագնվել է։' },
      { esp: '¿Te has acostado temprano?', arm: 'Դու շո՞ւտ ես պառկել։' }
    ]
  },
  {
    id: 'strict_rule',
    titleArm: 'Շատ կարևոր կանոն (Դիրքը)',
    titleEsp: 'Regla Estricta de Posición',
    content: 'Վերադարձական մասնիկները (me, te, se) չի կարելի դնել participio-ից հետո այս ձևում:',
    points: [
      'ՃԻՇՏ Է՝ Me he levantado. (Ես վեր եմ կացել։)',
      'ՍԽԱԼ Է՝ He levantadome.',
      'ՃԻՇՏ Է՝ Te has duchado. (Դու լոգանք ես ընդունել։)',
      'ՍԽԱԼ Է՝ Has duchadote.'
    ],
    examples: [
      { esp: 'Me he vestido bien.', arm: 'Ես լավ եմ հագնվել։ (Ոչ թե He vestidome bien)' }
    ]
  },
  {
    id: 'sentence_types',
    titleArm: 'Հարցական և ժխտական ձևեր',
    titleEsp: 'Frases Interrogativas y Negativas',
    content: 'Ինչպես հարցնել կամ մերժել վերադարձական բայերով Pretérito Perfecto-ում:',
    points: [
      'Հարցականում պահպանվում է նույն հերթականությունը՝ ¿Te has levantado? (Դու վեր կացե՞լ ես։)',
      'Ժխտականում "no"-ն դրվում է վերադարձական մասնիկից ԱՌԱՋ: Կառուցվածք՝ no + me/te... + haber + participio:',
      'Օրինակ՝ No me he levantado. (Ես վեր չեմ կացել։)'
    ],
    examples: [
      { esp: '¿Te has duchado?', arm: 'Դու լոգանք ընդունե՞լ ես։' },
      { esp: 'Carlos no se ha despertado.', arm: 'Կառլոսը չի արթնացել։' },
      { esp: 'No nos hemos vestido.', arm: 'Մենք չենք հագնվել։' }
    ]
  },
  {
    id: 'combined_theme',
    titleArm: 'Երկու թեման միասին',
    titleEsp: 'Temas Combinados',
    content: 'Կարող ենք գերադրական հարցի մեջ օգտագործել վերադարձական բայ:',
    points: [
      'Օրինակ՝ ¿Cuál es el día más raro en que te has levantado tarde?',
      'Հայերեն՝ Ո՞րն է ամենատարօրինակ օրը, երբ դու ուշ ես վեր կացել։',
      'A1-A2 մակարդակի համար խորհուրդ է տրվում նախ վարժ տիրապետել առանձին ձևերին:'
    ],
    examples: [
      { esp: '¿A qué hora te has levantado hoy?', arm: 'Այսօր ժամը քանիսի՞ն ես վեր կացել։' }
    ]
  }
];

export const VOCABULARY: VocabularyItem[] = [
  { word: 'libro', gender: 'el', meaning: 'գիրք' },
  { word: 'viaje', gender: 'el', meaning: 'ճանապարհորդություն' },
  { word: 'restaurante', gender: 'el', meaning: 'ռեստորան' },
  { word: 'día', gender: 'el', meaning: 'օր' },
  { word: 'película', gender: 'la', meaning: 'ֆիլմ' },
  { word: 'ciudad', gender: 'la', meaning: 'քաղաք' },
  { word: 'comida', gender: 'la', meaning: 'ուտելիք' },
  { word: 'canción', gender: 'la', meaning: 'երգ' },
  { word: 'lugar', gender: 'el', meaning: 'վայր' },
  { word: 'examen', gender: 'el', meaning: 'քննություն' }
];

export const CONJUGATIONS_LIST = [
  { pronounArm: 'Ես', pronounEsp: 'Yo', reflexive: 'me', haber: 'he', participio: 'levantado' },
  { pronounArm: 'Դու', pronounEsp: 'Tú', reflexive: 'te', haber: 'has', participio: 'levantado' },
  { pronounArm: 'Նա', pronounEsp: 'Él/Ella', reflexive: 'se', haber: 'ha', participio: 'levantado' },
  { pronounArm: 'Մենք', pronounEsp: 'Nosotros', reflexive: 'nos', haber: 'hemos', participio: 'levantado' },
  { pronounArm: 'Դուք', pronounEsp: 'Vosotros', reflexive: 'os', haber: 'habéis', participio: 'levantado' },
  { pronounArm: 'Նրանք', pronounEsp: 'Ellos/Ellas', reflexive: 'se', haber: 'han', participio: 'levantado' }
];

// ==========================================
// 3. SOUND SYNTHESIZER
// ==========================================
const playSound = (type: 'correct' | 'incorrect' | 'click' | 'powerup' | 'win') => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    if (type === 'correct') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'incorrect') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === 'powerup') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.4);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.45);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } else if (type === 'win') {
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + index * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + index * 0.08 + 0.25);
        osc.start(ctx.currentTime + index * 0.08);
        osc.stop(ctx.currentTime + index * 0.08 + 0.25);
      });
    }
  } catch (e) {
    console.warn("Audio Context init block", e);
  }
};

// ==========================================
// 4. MAIN INTEGRATED COMPONENT (App.tsx)
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState<'lessons' | 'games'>('lessons');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);

  // Initialize theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-100/70 dark:bg-zinc-950 text-slate-800 dark:text-zinc-100 font-sans transition-colors duration-200">
      
      {/* Header bar */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b-2 border-indigo-500/10 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-[#4f46e5] flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <GraduationCap className="h-6 w-6 stroke-[2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-widest text-[#4f46e5] dark:text-indigo-400 uppercase font-mono">HablaEspanol.am</span>
                <span className="text-[10px] bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 font-mono px-2 py-0.5 rounded-full font-bold">A2 ELEMENTARY</span>
              </div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-zinc-50 tracking-tight">
                Իսպաներենի Ինտերակտիվ Ուսուցում
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800 dark:text-zinc-400 transition-colors cursor-pointer border border-transparent hover:border-slate-200"
              title="Փոխել գիշերային ռեժիմը"
            >
              {darkMode ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-slate-700" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body container */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* Banner/Hero area matching the Vibrant palette cards */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#4f46e5] via-[#4338ca] to-[#3730a3] rounded-[24px] p-6 md:p-8 text-white shadow-xl shadow-indigo-500/10 space-y-6">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute left-1/3 bottom-0 translate-y-12 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />

          <div className="relative max-w-3xl space-y-3 z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold backdrop-blur-xs font-mono border border-white/10">
              <Sparkles className="h-3.5 w-3.5 text-yellow-300 fill-yellow-300 animate-pulse" />
              Pretérito Perfecto 🕹️ Գերադրական & Վերադարձական բայեր
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              Տիրապետի՛ր իսպաներենի անցյալ ժամանակաձևին և գերադրական աստիճանին հայերենով:
            </h2>
            <p className="text-sm md:text-base text-indigo-100 leading-relaxed max-w-xl font-medium">
              Սովորի՛ր քերականությունը մանրամասն օրինակներով, անկանոն մասնիկների աղյուսակներով և ամրապնդի՛ր ստացված գիտելիքները 6 կրթական ինտերակտիվ խաղերով։
            </p>
          </div>

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/10 z-10">
            <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10 hover:bg-white/15 transition-all">
              <span className="text-[10px] text-indigo-200 block font-bold uppercase tracking-wider font-mono">Քերականական Կանոններ</span>
              <span className="text-2xl font-black font-mono mt-1 block">12 ԴԱՍ</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10 hover:bg-white/15 transition-all">
              <span className="text-[10px] text-indigo-200 block font-bold uppercase tracking-wider font-mono">Ինտերակտիվ Խաղեր</span>
              <span className="text-2xl font-black font-mono mt-1 block">6 ԽԱՂ</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10 hover:bg-white/15 transition-all">
              <span className="text-[10px] text-indigo-200 block font-bold uppercase tracking-wider font-mono">Կիրառելիություն</span>
              <span className="text-2xl font-black font-mono mt-1 block">A2 LEVEL</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/10 hover:bg-white/15 transition-all">
              <span className="text-[10px] text-indigo-200 block font-bold uppercase tracking-wider font-mono">Մեթոդաբանություն</span>
              <span className="text-2xl font-black font-mono mt-1 block">Գործնական</span>
            </div>
          </div>
        </div>

        {/* Tab switcher styled after Vibrant Palette sidebar/navigation structure but responsive */}
        <div className="flex bg-slate-200/50 dark:bg-zinc-900/60 p-1.5 rounded-2xl max-w-md gap-1 border border-slate-300/30 dark:border-zinc-800">
          <button
            onClick={() => setActiveTab('lessons')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'lessons'
                ? 'bg-white dark:bg-zinc-800 text-[#4f46e5] dark:text-indigo-400 shadow-md border-b-2 border-indigo-500'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-zinc-300 hover:bg-slate-100/50 dark:hover:bg-zinc-800/30'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Դասեր
          </button>
          <button
            onClick={() => setActiveTab('games')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'games'
                ? 'bg-white dark:bg-zinc-800 text-[#4f46e5] dark:text-indigo-400 shadow-md border-b-2 border-indigo-500'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-zinc-300 hover:bg-slate-100/50 dark:hover:bg-zinc-800/30'
            }`}
          >
            <Gamepad2 className="h-4 w-4" />
            Խաղեր
          </button>
        </div>

        {/* Page contents placement */}
        <div className="min-h-[500px]">
          {activeTab === 'lessons' ? (
            <TheorySectionComponent />
          ) : (
            <GamesSectionComponent score={score} setScore={setScore} />
          )}
        </div>

      </main>

      {/* Footer Area */}
      <footer className="bg-white dark:bg-zinc-900 border-t-2 border-slate-200/50 dark:border-zinc-800 mt-20 py-10 text-center text-xs text-slate-400 dark:text-zinc-500 space-y-2">
        <p className="font-bold text-slate-500 dark:text-zinc-400 text-sm flex items-center justify-center gap-1">
          <span>HablaEspanol.am</span>
          <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
          <span>© 2026. Իսպաներենի ինքնուսուցում հայերենով</span>
        </p>
        <p className="max-w-md mx-auto">Իմպլեմենտացված է ըստ Pretérito Perfecto-ի և գերադրական աստիճանի կրթական կուրսի տեսության։</p>
      </footer>
    </div>
  );
}

// ==========================================
// 5. INNER THEORY SECTION COMPONENT
// ==========================================
function TheorySectionComponent() {
  const [selectedLesson, setSelectedLesson] = useState(LESSONS[0].id);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickTestSelections, setQuickTestSelections] = useState<{ [key: string]: string }>({});
  const [showFeedback, setShowFeedback] = useState<{ [key: string]: boolean }>({});

  const filteredLessons = LESSONS.filter(lesson => 
    lesson.titleArm.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lesson.titleEsp.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lesson.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeLesson = LESSONS.find(l => l.id === selectedLesson) || LESSONS[0];

  const handleTestSelect = (questionId: string, choice: string) => {
    setQuickTestSelections(prev => ({ ...prev, [questionId]: choice }));
    setShowFeedback(prev => ({ ...prev, [questionId]: false }));
  };

  const verifyTest = (questionId: string, correct: string) => {
    playSound(quickTestSelections[questionId] === correct ? 'correct' : 'incorrect');
    setShowFeedback(prev => ({ ...prev, [questionId]: true }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar: Lessons List */}
      <div className={`lg:col-span-4 space-y-4 ${mobileShowDetail ? 'hidden lg:block' : 'block'}`}>
        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 dark:text-zinc-500">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Փնտրել դասեր..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm text-slate-800 dark:text-zinc-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:focus:ring-indigo-400"
          />
        </div>

        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 scrollbar-none">
          {filteredLessons.map((lesson, idx) => {
            const isActive = lesson.id === selectedLesson;
            return (
              <button
                key={lesson.id}
                onClick={() => {
                  playSound('click');
                  setSelectedLesson(lesson.id);
                  setMobileShowDetail(true);
                  setTimeout(() => {
                    const el = document.getElementById('active-lesson-card');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }, 80);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center group cursor-pointer ${
                  isActive 
                    ? 'bg-[#4f46e5] border-transparent text-white shadow-md' 
                    : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="text-[10px] font-mono tracking-wider opacity-60 uppercase">Դաս {idx + 1}</div>
                  <h4 className="font-bold text-sm line-clamp-1">{lesson.titleArm}</h4>
                  <p className={`text-xs ${isActive ? 'text-indigo-200' : 'text-slate-400 dark:text-zinc-500'} line-clamp-1`}>
                    {lesson.titleEsp}
                  </p>
                </div>
                <ChevronRight className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${isActive ? 'text-white' : 'text-[#4f46e5]'}`} />
              </button>
            );
          })}
          {filteredLessons.length === 0 && (
            <div className="text-center py-8 text-sm text-slate-400">Դասեր չեն գտնվել:</div>
          )}
        </div>

        {/* Highlight Note Box */}
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 p-4 space-y-2">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
            <Info className="h-4 w-4" />
            Իսպաներենի Ուսուցման Կանոն
          </div>
          <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed font-sans font-medium">
            Վերադարձական մասնիկները (me, te, se) չի կարելի դնել participio-ից հետո այս ձևում: <strong className="underline">Me he levantado</strong> - Ճիշտ է, <strong className="line-through">He levantadome</strong> - Սխալ է:
          </p>
        </div>
      </div>

      {/* Main Lesson Content View */}
      <div id="active-lesson-card" className={`scroll-mt-24 lg:col-span-8 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 md:p-8 space-y-8 shadow-xs ${mobileShowDetail ? 'block' : 'hidden lg:block'}`}>
        {mobileShowDetail && (
          <button
            onClick={() => {
              playSound('click');
              setMobileShowDetail(false);
              window.scrollTo({ top: 380, behavior: 'smooth' });
            }}
            className="lg:hidden flex items-center gap-2 mb-4 px-4 py-2.5 bg-indigo-50 dark:bg-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-700/80 border border-indigo-100 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shadow-xs"
          >
            <ArrowRight className="h-4 w-4 rotate-180 text-[#4f46e5] dark:text-indigo-400" />
            Հետ դեպի դասերի ցանկ
          </button>
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLesson.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="space-y-6"
          >
            {/* Header */}
            <div className="border-b border-gray-150 dark:border-zinc-800 pb-5">
              <span className="text-xs font-mono font-bold text-[#4f46e5] dark:text-indigo-400 uppercase tracking-widest">{activeLesson.titleEsp}</span>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-zinc-50 mt-1">
                {activeLesson.titleArm}
              </h3>
              <p className="text-sm text-slate-500 dark:text-zinc-400 mt-2 font-sans font-medium py-1">
                {activeLesson.content}
              </p>
            </div>

            {/* List Points */}
            <div className="space-y-3.5">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Կարևոր կետեր և կառուցվածք՝</h4>
              <div className="grid grid-cols-1 gap-2.5">
                {activeLesson.points.map((point, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/50 dark:bg-zinc-900/40 border border-slate-200 dark:border-zinc-800 text-sm text-slate-700 dark:text-zinc-300 font-medium font-sans"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Section: Levantarse conjugation table */}
            {activeLesson.id === 'pronouns_table' && (
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Ամբողջական Խոնարհման Աղյուսակ (Levantarse)՝</h4>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-zinc-800">
                  <table className="min-w-full divide-y divide-slate-200 dark:divide-zinc-800">
                    <thead className="bg-slate-50 dark:bg-zinc-900/80">
                      <tr>
                        <th className="px-4 py-2.5 text-left text-[11px] font-mono font-bold text-slate-500 uppercase">Հայերեն</th>
                        <th className="px-4 py-2.5 text-left text-[11px] font-mono font-bold text-slate-500 uppercase">Դերանուն</th>
                        <th className="px-4 py-2.5 text-left text-[11px] font-mono font-bold text-slate-500 uppercase text-[#4f46e5] dark:text-indigo-400">Մասնիկ + Haber</th>
                        <th className="px-4 py-2.5 text-left text-[11px] font-mono font-bold text-slate-500 uppercase">Participio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-zinc-800 bg-white dark:bg-zinc-900">
                      {CONJUGATIONS_LIST.map((c, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-zinc-800/50">
                          <td className="px-4 py-2.5 text-sm font-semibold">{c.pronounArm}</td>
                          <td className="px-4 py-2.5 text-sm font-mono text-slate-500">{c.pronounEsp}</td>
                          <td className="px-4 py-2.5 text-sm font-mono font-bold text-[#4f46e5] dark:text-indigo-400">{c.reflexive} {c.haber}</td>
                          <td className="px-4 py-2.5 text-sm font-mono text-indigo-600 dark:text-indigo-300">{c.participio}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Examples Grid */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Օրինակներ թարգմանությամբ՝</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeLesson.examples.map((example, index) => (
                  <div 
                    key={index} 
                    className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 flex flex-col justify-between space-y-2 group shadow-xs hover:border-[#4f46e5]/50 dark:hover:border-[#4f46e5]/60 transition-colors"
                  >
                    <div>
                      <div className="text-xs uppercase font-mono text-[#4f46e5] dark:text-indigo-400 tracking-widest font-bold">Իսպաներեն՝</div>
                      <div className="text-lg font-bold text-slate-800 dark:text-zinc-100 mt-0.5 leading-snug font-sans">
                        {example.esp}
                      </div>
                    </div>
                    <div className="border-t border-slate-100 dark:border-zinc-800 pt-2 mt-2">
                      <div className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">Հայերեն՝</div>
                      <p className="text-sm font-medium text-slate-600 dark:text-zinc-350">{example.arm}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Practice Test Widget */}
            <div className="pt-6 border-t border-slate-200 dark:border-zinc-800">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-zinc-200">
                  <BookOpen className="h-4 w-4 text-[#4f46e5] dark:text-indigo-400" />
                  Ինքնաստուգման արագ թեստ ({activeLesson.titleEsp})
                </div>
                
                {getQuickQuestion(activeLesson.id) ? (
                  (() => {
                    const qObj = getQuickQuestion(activeLesson.id)!;
                    const choiceSelected = quickTestSelections[activeLesson.id];
                    const tested = showFeedback[activeLesson.id];
                    const isCorrect = choiceSelected === qObj.correct;

                    return (
                      <div className="space-y-3">
                        <p className="text-sm font-semibold text-slate-700 dark:text-zinc-350">{qObj.q}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {qObj.options.map((option) => {
                            const isOptSelected = choiceSelected === option;
                            let btnStyle = "border-slate-200 dark:border-zinc-800 hover:border-indigo-300";
                            if (isOptSelected) {
                              btnStyle = "border-[#4f46e5] bg-indigo-500/5 text-[#4f46e5] dark:text-indigo-400";
                            }
                            if (tested) {
                              if (option === qObj.correct) {
                                btnStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400";
                              } else if (isOptSelected) {
                                btnStyle = "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-400";
                              }
                            }

                            return (
                              <button
                                key={option}
                                disabled={tested}
                                onClick={() => handleTestSelect(activeLesson.id, option)}
                                className={`text-left p-3 rounded-lg border text-sm font-medium transition-all cursor-pointer ${btnStyle}`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>

                        {tested ? (
                          <div className={`p-3 rounded-lg text-xs leading-relaxed ${isCorrect ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-800 dark:text-rose-400'}`}>
                            {isCorrect ? 'Ճիշտ է։ Շատ լավ է ստացվում։' : `Սխալ է ճիշտ պատասխանն է: "${qObj.correct}"`}
                          </div>
                        ) : (
                          <button
                            onClick={() => verifyTest(activeLesson.id, qObj.correct)}
                            disabled={!choiceSelected}
                            className="px-4 py-2 bg-[#4f46e5] hover:bg-opacity-90 disabled:opacity-55 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            Ստուգել
                          </button>
                        )}
                      </div>
                    );
                  })()
                ) : (
                  <p className="text-xs text-slate-400">Այս դասի համար արագ թեստ չկա:</p>
                )}
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Quick helper to fetch specific mini questions for testing
function getQuickQuestion(lessonId: string) {
  switch (lessonId) {
    case 'superlatives':
      return {
        q: 'Ինչպե՞ս կլինի իսպաներեն «Ո՞րն է ամենալավ ֆիլմը, որ դու տեսել ես»:',
        options: [
          '¿Cuál es la mejor película que has visto?',
          '¿Cuál es película mejor que has visto?',
          '¿Cuál es la películas más buena que he visto?',
          '¿Mejor película has visto?'
        ],
        correct: '¿Cuál es la mejor película que has visto?'
      };
    case 'el_la_choice':
      return {
        q: 'Ո՞ր հոդն է ճիշտ "día" (օր) բառի համար:',
        options: ['La día', 'El día', 'Lo día', 'Las día'],
        correct: 'El día'
      };
    case 'mas_adjective':
      return {
        q: 'Ինձպե՞ս կլինի «ամենահամեղ» (համեղ = rico):',
        options: ['más rico', 'más bueno', 'rico', 'mejor rico'],
        correct: 'más rico'
      };
    case 'exception_mejor':
      return {
        q: '«Լավագույն ֆիլմը» թարգմանելիս "más buena película" ձևակերպումը ճի՞շտ է:',
        options: ['Այո, լիովին ճիշտ է', 'Ոչ, ճիշտ է "la mejor película" տարբերակը'],
        correct: 'Ոչ, ճիշտ է "la mejor película" տարբերակը'
      };
    case 'reflexives':
      return {
        q: 'Ինչպե՞ս կլինի «ես վեր եմ կացել» (levantarse - վեր կենալ):',
        options: ['He levantadome', 'Me he levantado', 'Levantado he me', 'Yo he me levantado'],
        correct: 'Me he levantado'
      };
    case 'pronouns_table':
      return {
        q: 'Մենք (nosotros) դեմքի դեպքում ո՞ր վերադարձական մասնիկն ու haber-ն ենք ընտրում:',
        options: ['se han', 'os habéis', 'nos hemos', 'me he'],
        correct: 'nos hemos'
      };
    case 'reflexive_examples':
      return {
        q: 'Ինչպե՞ս կթարգմանեք «Carlos se ha despertado tarde»:',
        options: [
          'Կառլոսը շուտ է արթնացել:',
          'Կառլոսը ուշ է արթնացել:',
          'Կառլոսը լոգանք է ընդունել ուշ:',
          'Կառլոսը չի արթնացել:'
        ],
        correct: 'Կառլոսը ուշ է արթնացել:'
      };
    case 'strict_rule':
      return {
        q: 'Ո՞ր նախադասությունն է սխալ կառուցված:',
        options: [
          'Carlos se ha lavado la cara.',
          'He levantadome tarde hoy.',
          'Me he levantado a las seven.'
        ],
        correct: 'He levantadome tarde hoy.'
      };
    case 'sentence_types':
      return {
        q: 'Ո՞ր տարբերակն է «Ես շուտ չեմ պառկել քնելու» ժխտական նախադասության ճիշտ ձևը:',
        options: [
          'Me he no acostado temprano.',
          'No me he acostado temprano.',
          'No he acostadome temprano.',
          'Me no he acostado temprano.'
        ],
        correct: 'No me he acostado temprano.'
      };
    default:
      return null;
  }
}

// ==========================================
// 6. INNER GAMES CONTAINER
// ==========================================
interface GamesSectionProps {
  score: number;
  setScore: (score: number | ((prev: number) => number)) => void;
}

function GamesSectionComponent({ score, setScore }: GamesSectionProps) {
  const [activeGame, setActiveGame] = useState<number | null>(null);

  const gamesList = [
    {
      id: 1,
      title: '¿Cuál es el/la...? Գերադրական Կառուցիչ',
      desc: 'Կառուցի՛ր նախադասություններ ձեռքով՝ համապատասխանեցնելով հայերեն թարգմանություններին:',
      difficulty: 'Հեշտ',
      color: 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
    },
    {
      id: 2,
      title: 'El թե La - Սեռերի Կողմնորոշում',
      desc: 'Արագ արձագանքի՛ր և դասակարգի՛ր իսպաներեն բառերն ըստ իրենց հոդերի (el/la սեռեր):',
      difficulty: 'Հեշտ',
      color: 'border-amber-500 text-amber-600 dark:text-amber-400'
    },
    {
      id: 3,
      title: 'Վերադարձական Դերանուններ',
      desc: 'Միացրո՛ւ հայերեն դերանունը համապատասխան իսպաներեն "reflexive pronoun + haber" ձևին:',
      difficulty: 'Միջին',
      color: 'border-pink-500 text-pink-650 dark:text-pink-400'
    },
    {
      id: 4,
      title: 'Սխալների Դետեկտիվ (Word Order)',
      desc: 'Գտի՛ր և ուղղի՛ր սխալ դիրքերում գտնվող վերադարձական մասնիկներն ու ժխտումը:',
      difficulty: 'Բարդ',
      color: 'border-sky-500 text-sky-600 dark:text-sky-400'
    },
    {
      id: 5,
      title: 'Participio Volcano (Բայի Մասնիկներ)',
      desc: 'Փորձարկի՛ր քեզ անկանոն և կանոնավոր participio-ների (visto, hecho, leído) աշխարհում:',
      difficulty: 'Միջին',
      color: 'border-violet-500 text-violet-600 dark:text-purple-400'
    },
    {
      id: 6,
      title: 'Mateo Chat Sim (Ինտերակտիվ Երկխոսություն)',
      desc: 'Զրուցի՛ր Մատեոյի հետ իսպաներենով՝ օգտագործելով գերադրական և անցյալ ձևերը:',
      difficulty: 'Բարդ',
      color: 'border-rose-500 text-rose-600 dark:text-rose-450'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white dark:bg-zinc-900 border-2 border-slate-200/40 dark:border-zinc-800 p-6 rounded-2xl gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-yellow-500 animate-pulse" />
            Ինտերակտիվ Խաղերի Կենտրոն
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Ամրապնդի՛ր տեսական գիտելիքները 6 տարբեր կրթական խաղերի միջոցով
          </p>
        </div>
        <div className="flex items-center gap-3 bg-indigo-50 dark:bg-zinc-800 px-4 py-2 rounded-xl border border-indigo-100 dark:border-zinc-700">
          <Trophy className="h-5 w-5 text-yellow-500 fill-yellow-500" />
          <div>
            <div className="text-[10px] uppercase tracking-wider font-mono text-indigo-400 font-bold">Ընդհանուր XP</div>
            <div className="text-lg font-black text-slate-800 dark:text-zinc-100 font-mono">{score}</div>
          </div>
        </div>
      </div>

      {activeGame === null ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gamesList.map((game, i) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`bg-white dark:bg-zinc-900 rounded-2xl border-2 p-6 flex flex-col justify-between shadow-xs hover:shadow-lg relative overflow-hidden group cursor-pointer transition-all border-b-6 ${game.color}`}
              onClick={() => {
                playSound('click');
                setActiveGame(game.id);
              }}
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-400">
                    Խաղ {game.id}
                  </span>
                  <span className="text-xs font-medium text-slate-400 dark:text-zinc-500 flex items-center gap-1">
                    <Compass className="h-3.5 w-3.5" />
                    {game.difficulty}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2 group-hover:text-[#4f46e5] dark:group-hover:text-indigo-400 transition-colors">
                  {game.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-zinc-400 line-clamp-3">
                  {game.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-zinc-800/85 flex items-center justify-between text-sm font-semibold text-[#4f46e5] dark:text-indigo-400 group-hover:translate-x-1 transition-all">
                <span>Խաղալ հիմա</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 min-h-[450px] relative">
          <button 
            onClick={() => {
              playSound('click');
              setActiveGame(null);
            }} 
            className="absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-600 dark:text-slate-350 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Խաղերի Մենյու
          </button>

          <AnimatePresence mode="wait">
            {activeGame === 1 && <GameOneComponent onAddPoints={(p) => setScore(prev => prev + p)} />}
            {activeGame === 2 && <GameTwoComponent onAddPoints={(p) => setScore(prev => prev + p)} />}
            {activeGame === 3 && <GameThreeComponent onAddPoints={(p) => setScore(prev => prev + p)} />}
            {activeGame === 4 && <GameFourComponent onAddPoints={(p) => setScore(prev => prev + p)} />}
            {activeGame === 5 && <GameFiveComponent onAddPoints={(p) => setScore(prev => prev + p)} />}
            {activeGame === 6 && <GameSixComponent onAddPoints={(p) => setScore(prev => prev + p)} />}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

// ==========================================
// GAME 1: ¿Cuál es el/la...? Գերադրական Կառուցիչ
// ==========================================
function GameOneComponent({ onAddPoints }: { onAddPoints: (p: number) => void }) {
  const dataset = [
    {
      arm: 'Ո՞րն է ամենալավ ֆիլմը, որ դու տեսել ես։',
      correct: ['¿Cuál', 'es', 'la', 'mejor', 'película', 'que', 'has', 'visto?'],
      distractors: ['el', 'buena', 'más', 'he', 'hacer']
    },
    {
      arm: 'Ո՞րն է ամենագեղեցիկ քաղաքը, որ դու այցելել ես։',
      correct: ['¿Cuál', 'es', 'la', 'ciudad', 'más', 'bonita', 'que', 'has', 'visitado?'],
      distractors: ['el', 'bonito', 'mejor', 'he', 'visto']
    },
    {
      arm: 'Ո՞րն է ամենահետաքրքիր գիրքը, որ դու կարդացել ես։',
      correct: ['¿Cuál', 'es', 'el', 'libro', 'más', 'interesante', 'que', 'has', 'leído?'],
      distractors: ['la', 'mejor', 'leido', 'he', 'escrito']
    },
    {
      arm: 'Ո՞րն է ամենահամեղ ուտելիքը, որ դու փորձել ես։',
      correct: ['¿Cuál', 'es', 'la', 'comida', 'más', 'rica', 'que', 'has', 'probado?'],
      distractors: ['el', 'mejor', 'rico', 'he', 'visto']
    },
    {
      arm: 'Ո՞րն է ամենադժվար քննությունը, որ դու հանձնել/արել ես։',
      correct: ['¿Cuál', 'es', 'el', 'examen', 'más', 'difícil', 'que', 'has', 'hecho?'],
      distractors: ['la', 'dificil', 'mejor', 'he', 'hacer']
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ isSuccess: boolean; text: string } | null>(null);

  const currentRound = dataset[currentIdx];

  const shuffle = (array: string[]) => {
    return array.map(n => ({ n, r: Math.random() })).sort((a,b) => a.r - b.r).map(v => v.n);
  };

  useEffect(() => {
    if (currentRound) {
      const pool = [...currentRound.correct, ...currentRound.distractors];
      setShuffledOptions(shuffle(pool));
      setSelectedWords([]);
      setFeedback(null);
    }
  }, [currentIdx]);

  const handleWordClick = (word: string, isFromOptions: boolean) => {
    playSound('click');
    if (isFromOptions) {
      setSelectedWords([...selectedWords, word]);
      setShuffledOptions(shuffledOptions.filter(w => w !== word));
    } else {
      setSelectedWords(selectedWords.filter(w => w !== word));
      setShuffledOptions([...shuffledOptions, word]);
    }
  };

  const checkAnswer = () => {
    const isCorrect = JSON.stringify(selectedWords) === JSON.stringify(currentRound.correct);
    if (isCorrect) {
      playSound('correct');
      setFeedback({ isSuccess: true, text: 'Ճիշտ է։ ¡Excelente! XP +15' });
      onAddPoints(15);
    } else {
      playSound('incorrect');
      setFeedback({ 
        isSuccess: false, 
        text: `Ոչ ճիշտ դասավորություն: Ճիշտ կառուցվածքն է՝ "${currentRound.correct.join(' ')}"` 
      });
    }
  };

  const nextQuestion = () => {
    if (currentIdx < dataset.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      playSound('win');
      setFeedback({ isSuccess: true, text: 'Շնորհավոր! Դուք ավարտեցիք այս խաղը: Ընդհանուր ստացաք +30 բոնուս XP!' });
      onAddPoints(30);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="pb-3 border-b border-slate-100 dark:border-zinc-800">
        <h4 className="font-bold text-lg text-emerald-600 flex items-center gap-2">
          Գերադրական Կառուցիչ (Փուլ {currentIdx + 1}/{dataset.length})
        </h4>
        <p className="text-sm text-slate-400 mt-1">
          Սեղմի՛ր բառերին՝ իսպաներեն ճիշտ նախադասությունը հավաքելու համար:
        </p>
      </div>

      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
        <div className="text-xs uppercase tracking-wider font-mono text-emerald-600 dark:text-emerald-400 font-bold mb-1">Հայերեն թարգմանություն՝</div>
        <div className="text-lg font-semibold text-slate-800 dark:text-zinc-200">{currentRound.arm}</div>
      </div>

      <div className="min-h-[70px] bg-slate-50 dark:bg-zinc-900 border-2 border-dashed border-slate-200 dark:border-zinc-800 p-4 rounded-xl flex flex-wrap gap-2 items-center">
        {selectedWords.length === 0 && (
          <span className="text-sm text-slate-400 font-mono">Հավաքի՛ր նախադասությունն այստեղ...</span>
        )}
        {selectedWords.map((word, index) => (
          <button
            key={index}
            onClick={() => handleWordClick(word, false)}
            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium text-sm transition-colors cursor-pointer"
          >
            {word}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-mono text-slate-400 uppercase">Հասանելի բառեր՝</label>
        <div className="flex flex-wrap gap-2 p-4 bg-slate-50/50 dark:bg-zinc-900/40 rounded-xl border border-slate-150 dark:border-zinc-800/80">
          {shuffledOptions.map((word, index) => (
            <button
              key={index}
              onClick={() => handleWordClick(word, true)}
              className="px-3 py-1.5 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 hover:border-emerald-400 dark:hover:border-emerald-550 rounded-lg text-sm text-slate-700 dark:text-slate-300 cursor-pointer shadow-xs"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            feedback.isSuccess 
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-400' 
              : 'bg-rose-500/10 border-rose-500/20 text-rose-800 dark:text-rose-400'
          }`}
        >
          {feedback.isSuccess ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          )}
          <div>
            <p className="text-sm font-medium">{feedback.text}</p>
          </div>
        </div>
      )}

      <div className="flex gap-4">
        {!feedback && (
          <button
            onClick={checkAnswer}
            disabled={selectedWords.length === 0}
            className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-md cursor-pointer"
          >
            Ստուգել պատասխանը
          </button>
        )}
        {feedback && (
          <button
            onClick={nextQuestion}
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-900 dark:bg-zinc-700 dark:hover:bg-zinc-650 text-white font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {currentIdx < dataset.length - 1 ? 'Հաջորդը' : 'Ավարտել'}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// ==========================================
// GAME 2: El թե La - Սեռերի Կողմնորոշում
// ==========================================
function GameTwoComponent({ onAddPoints }: { onAddPoints: (p: number) => void }) {
  const [items, setItems] = useState<typeof VOCABULARY>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isDone, setIsDone] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    setItems([...VOCABULARY].sort(() => Math.random() - 0.5));
  }, []);

  const handleChoice = (choice: 'el' | 'la') => {
    const current = items[currentIdx];
    const isCorrect = current.gender === choice;

    if (isCorrect) {
      playSound('correct');
      setFeedback('Ճիշտ է։ ¡Fascinante! +10 XP');
      onAddPoints(10);
      setStats(prev => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }));
    } else {
      playSound('incorrect');
      let ruleHelp = current.word === 'día' 
        ? 'Ուշադրությո՛ւն. "día"-ն բացառություն է՝ այն արական սեռի է (el día)։'
        : `"${current.word}"-ը ${current.gender === 'el' ? 'արական' : 'իգական'} սեռի է:`;
      setFeedback(`Սխալ է: ${ruleHelp}`);
      setStats(prev => ({ ...prev, total: prev.total + 1 }));
    }
  };

  const nextWord = () => {
    setFeedback(null);
    if (currentIdx < items.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsDone(true);
      playSound('win');
      onAddPoints(20);
    }
  };

  if (items.length === 0) return null;

  const current = items[currentIdx];

  return (
    <div className="space-y-6 pt-4">
      <div className="pb-3 border-b border-slate-100 dark:border-zinc-800">
        <h4 className="font-bold text-lg text-amber-600 flex items-center gap-2">
          El թե La - Սեռերի Կողմնորոշում ({currentIdx + 1}/{items.length})
        </h4>
        <p className="text-sm text-slate-400 mt-1">
          Ընտրի՛ր ճիշտ որոշյալ հոդը (el/la սեռեր):
        </p>
      </div>

      {!isDone ? (
        <div className="space-y-6">
          <div className="flex flex-col items-center justify-center py-8 bg-slate-50 dark:bg-zinc-900 rounded-2xl border-2 border-dashed border-slate-150 dark:border-zinc-800/80">
            <span className="text-5xl font-extrabold text-amber-500 dark:text-amber-400 tracking-tight">
              {current.word}
            </span>
            <div className="text-sm text-slate-450 mt-2 font-mono">Իմաստը՝ «{current.meaning}»</div>
          </div>

          {feedback ? (
            <div
              className={`p-4 rounded-xl border ${
                feedback.includes('Ճիշտ') 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-400'
                  : 'bg-rose-500/10 border-rose-500/20 text-rose-800 dark:text-rose-400'
              }`}
            >
              <p className="text-sm font-semibold">{feedback}</p>
              <button
                onClick={nextWord}
                className="mt-3 px-4 py-2 bg-slate-800 dark:bg-zinc-700 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
              >
                Հաջորդ բառը
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleChoice('el')}
                className="py-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-2xl tracking-widest shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
              >
                EL <span className="block text-xs font-normal font-sans opacity-85 mt-1">(արական)</span>
              </button>
              <button
                onClick={() => handleChoice('la')}
                className="py-6 rounded-2xl bg-pink-500 hover:bg-pink-650 text-white font-extrabold text-2xl tracking-widest shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
              >
                LA <span className="block text-xs font-normal font-sans opacity-85 mt-1">(իգական)</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12 space-y-4">
          <Trophy className="h-16 w-16 text-yellow-500 mx-auto animate-bounce" />
          <h5 className="text-2xl font-bold text-slate-800 dark:text-zinc-100">Հրաշալի՛ է</h5>
          <p className="text-slate-500 dark:text-zinc-400 max-w-sm mx-auto text-sm">
            Դուք հանձնեցիք սեռերի որոշման բոլոր թեստերը: Արդյունք՝ {stats.correct}/{stats.total} ճիշտ պատասխան: Լրացուցիչ ստացաք +20 բոնուս XP!
          </p>
        </div>
      )}
    </div>
  );
}

// ==========================================
// GAME 3: Վերադարձական Դերանուններ
// ==========================================
function GameThreeComponent({ onAddPoints }: { onAddPoints: (p: number) => void }) {
  const dataset = [
    { arm: 'Ես [վեր եմ կացել]', correct: 'me he', options: ['me he', 'te has', 'se ha', 'nos hemos'] },
    { arm: 'Դու [լոգանք ես ընդունել]', correct: 'te has', options: ['te has', 'me he', 'se ha', 'os habéis'] },
    { arm: 'Նա [արթնացել է]', correct: 'se ha', options: ['se ha', 'te has', 'nos hemos', 'se han'] },
    { arm: 'Մենք [լվացվել ենք]', correct: 'nos hemos', options: ['nos hemos', 'os habéis', 'se han', 'me he'] },
    { arm: 'Դուք [հագնվել եք]', correct: 'os habéis', options: ['os habéis', 'nos hemos', 'te has', 'se han'] },
    { arm: 'Նրանք [ուշ են պառկել]', correct: 'se han', options: ['se han', 'se ha', 'nos hemos', 'os habéis'] }
  ];

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);

  const current = dataset[idx];

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    const isOk = option === current.correct;
    setFeedback(isOk);
    if (isOk) {
      playSound('correct');
      onAddPoints(15);
    } else {
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    setSelected(null);
    setFeedback(null);
    if (idx < dataset.length - 1) {
      setIdx(idx + 1);
    } else {
      playSound('win');
      setIdx(999);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="pb-3 border-b border-slate-100 dark:border-zinc-800">
        <h4 className="font-bold text-lg text-pink-500 flex items-center gap-2">
          Վերադարձական Դերանունների Խաղ ({idx < dataset.length ? idx + 1 : dataset.length}/{dataset.length})
        </h4>
        <p className="text-sm text-slate-400 mt-1">
          Ընտրի՛ր ճիշտ դերանունը և «haber» օժանդակ բայը՝ ըստ հայերեն դեմքի:
        </p>
      </div>

      {idx < dataset.length ? (
        <div className="space-y-6">
          <div className="p-6 bg-pink-500/10 border border-pink-500/20 rounded-2xl text-center space-y-1">
            <div className="text-xs font-mono text-pink-600 dark:text-pink-400 uppercase font-bold">Հայերեն դեմքը և բայը՝</div>
            <div className="text-2xl font-bold text-slate-800 dark:text-zinc-100">{current.arm}</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {current.options.map((opt) => {
              const isSelected = selected === opt;
              const isCorrectOpt = opt === current.correct;
              const isWrongOpt = isSelected && !isCorrectOpt;

              let btnStyle = "bg-white dark:bg-zinc-800 border-2 border-slate-100 dark:border-zinc-700 hover:border-pink-300 text-slate-800 dark:text-zinc-200";
              if (selected) {
                if (isCorrectOpt) btnStyle = "bg-pink-500 text-white border-transparent";
                else if (isWrongOpt) btnStyle = "bg-rose-500 text-white border-transparent";
                else btnStyle = "opacity-40 bg-slate-100 border-transparent";
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  disabled={selected !== null}
                  className={`py-4 rounded-xl font-bold font-mono text-lg transition-all transform hover:scale-[1.01] active:scale-95 shadow-xs cursor-pointer ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected && (
            <div
              className={`p-4 rounded-xl border ${
                feedback 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-400' 
                  : 'bg-rose-500/10 border-rose-500/20 text-rose-800 dark:text-rose-400'
              }`}
            >
              {feedback ? (
                <p className="text-sm font-semibold">Ճիշտ է։ +15 XP: Բայի ձևն է՝ {current.correct} + participio։</p>
              ) : (
                <p className="text-sm font-semibold">Սխալ է։ Ճիշտ պատասխանն է: <span className="font-mono text-base font-bold bg-white/40 px-1.5 rounded">{current.correct}</span></p>
              )}
              <button
                onClick={handleNext}
                className="mt-3 px-4 py-2 bg-slate-800 dark:bg-zinc-700 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1"
              >
                Հաջորդը
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12 space-y-4">
          <Trophy className="h-16 w-16 text-emerald-500 mx-auto animate-bounce" />
          <h5 className="text-2xl font-bold text-slate-800 dark:text-zinc-100">Հրաշալի՛ է</h5>
          <p className="text-slate-500 dark:text-zinc-400 max-w-sm mx-auto text-sm">
            Վերադարձական բայերի դերանունների և "haber" օժանդակ բայի կիրառումն այժմ ավելի պարզ է: Դուք յուրացրեցիք այս թեման:
          </p>
        </div>
      )}
    </div>
  );
}

// ==========================================
// GAME 4: Սխալների Դետեկտիվ (Բառերի Դասավորություն)
// ==========================================
function GameFourComponent({ onAddPoints }: { onAddPoints: (p: number) => void }) {
  const dataset = [
    {
      title: 'Դիրքի սխալ (Reflexive Pronoun Position)',
      wrong: 'He levantadome tarde hoy.',
      correct: 'Me he levantado tarde hoy.',
      arm: 'Ես այսօր ուշ եմ վեր կացել։',
      explanation: 'Pretérito Perfecto-ում վերադարձական մասնիկները (me, te, se) չպետք է կպչեն participio-ին: Դրանք ՄԻՇՏ գտնվում են "haber"-ից առաջ:'
    },
    {
      title: 'Ժխտման սխալ (Negative position)',
      wrong: 'Me he no duchado hoy.',
      correct: 'No me he duchado hoy.',
      arm: 'Ես այսօր լոգանք չեմ ընդունել։',
      explanation: 'Ժխտական "no" մասնիկը դրվում է ամենասկզբում՝ վերադարձական մասնիկից և haber-ից առաջ: Strucutre: "no + me + he + participio":'
    },
    {
      title: 'Հարցականի սխալ (Question word order)',
      wrong: '¿Has te levantado temprano?',
      correct: '¿Te has levantado temprano?',
      arm: 'Դու շո՞ւտ ես վեր կացել։',
      explanation: 'Հարցական ձևերում նույնպես մասնիկը դրվում է haber-ից առաջ, չի կարող սեպվել "has" և participio-ի արանքում:'
    },
    {
      title: 'Մասնիկների խառնաշփոթ (Reflexive Pronoun position with negative)',
      wrong: 'Me no he vestido rápido.',
      correct: 'No me he vestido rápido.',
      arm: 'Ես արագ չեմ հագնվել։',
      explanation: 'Չի կարելի "no" մասնիկը տեղադրել դերանունից հետո: Ճիշտ է՝ "No me he vestido":'
    }
  ];

  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState<boolean | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const current = dataset[idx];

  const handleSelection = (option: string) => {
    if (selected) return;
    setSelected(option);
    const isOk = option === current.correct;
    setSolved(isOk);
    if (isOk) {
      playSound('correct');
      onAddPoints(20);
    } else {
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    setSelected(null);
    setSolved(null);
    if (idx < dataset.length - 1) {
      setIdx(idx + 1);
    } else {
      playSound('win');
      setIdx(999);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="pb-3 border-b border-slate-100 dark:border-zinc-800">
        <h4 className="font-bold text-lg text-sky-600 flex items-center gap-2">
          Սխալների Դետեկտիվ ({idx < dataset.length ? idx + 1 : dataset.length}/{dataset.length})
        </h4>
        <p className="text-sm text-slate-400 mt-1">
          Բացահայտի՛ր քերականական սխալ տարբերակը և ընտրի՛ր ճիշտ իսպաներեն կառուցվածքը:
        </p>
      </div>

      {idx < dataset.length ? (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center px-4 py-2 bg-sky-50 dark:bg-zinc-900 border border-sky-100 dark:border-zinc-800 rounded-xl gap-2">
            <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">{current.title}</span>
            <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 rounded font-sans">
              Փոխանցվող իմաստը՝ {current.arm}
            </span>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-mono text-slate-400 uppercase">Ո՞ր տարբերակն է ճիշտ կառուցված՝</label>
            <div className="space-y-3">
              {[current.wrong, current.correct].sort().map((option) => {
                const isSelected = selected === option;
                const isCorrect = option === current.correct;
                
                let cardStyle = "border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800";
                if (selected) {
                  if (isCorrect) {
                     cardStyle = "border-emerald-550 bg-emerald-50 dark:bg-zinc-900 text-emerald-950 dark:text-emerald-400";
                  } else if (isSelected && !isCorrect) {
                     cardStyle = "border-rose-500 bg-rose-50 dark:bg-zinc-900 text-rose-950 dark:text-rose-450";
                  } else {
                     cardStyle = "opacity-45 border-slate-100 bg-slate-200/40";
                  }
                }

                return (
                  <button
                    key={option}
                    disabled={selected !== null}
                    onClick={() => handleSelection(option)}
                    className={`w-full text-left p-4 rounded-xl border-2 font-mono text-lg transition-all flex justify-between items-center cursor-pointer ${cardStyle}`}
                  >
                    <span>{option}</span>
                    {selected && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
                    {selected && isSelected && !isCorrect && <AlertCircle className="h-5 w-5 text-rose-500" />}
                  </button>
                );
              })}
            </div>
          </div>

          {selected && (
            <div
              className="p-5 rounded-xl border bg-slate-50 dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 space-y-2 text-sm"
            >
              <h5 className="font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1">
                {solved ? (
                  <span className="text-emerald-500 font-bold">ՃԻՇՏ Է։</span>
                ) : (
                  <span className="text-rose-500 font-bold">ՍԽԱԼ Է։</span>
                )}
                Բացատրություն (Հայերենով)՝
              </h5>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed">{current.explanation}</p>
              <button
                onClick={handleNext}
                className="mt-4 px-4 py-2 bg-slate-800 dark:bg-zinc-700 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                Հաջորդ սխալը
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12 space-y-4">
          <Trophy className="h-16 w-16 text-sky-500 mx-auto animate-bounce" />
          <h5 className="text-2xl font-bold text-slate-800 dark:text-zinc-100 font-sans">Դուք իսկական դետեկտիվ եք</h5>
          <p className="text-slate-500 dark:text-zinc-400 max-w-sm mx-auto text-sm">
            Այժմ դուք տիրապետում եք վերադարձական մասնիկների դիրքավորմանը և հարցական ու ժխտական ձևերի ճիշտ տեղադրմանը։
          </p>
        </div>
      )}
    </div>
  );
}

// ==========================================
// GAME 5: Participio Volcano (Բայերի Մասնիկներ)
// ==========================================
function GameFiveComponent({ onAddPoints }: { onAddPoints: (p: number) => void }) {
  const dataset = [
    { infinitive: 'ver', arm: 'տեսնել', type: 'Անկանոն', correct: 'visto', options: ['vido', 'verido', 'visto', 'vuelto'] },
    { infinitive: 'hacer', arm: 'անել/հանձնել', type: 'Անկանոն', correct: 'hecho', options: ['hacido', 'hecho', 'hacitado', 'hacido'] },
    { infinitive: 'leer', arm: 'կարդալ', type: 'կանոնավոր (լրացուցիչ շեշտով)', correct: 'leído', options: ['leido', 'leído', 'leto', 'leido'] },
    { infinitive: 'probar', arm: 'փորձել', type: 'Կանոնավոր', correct: 'probado', options: ['probado', 'puesto', 'probiado', 'probecho'] },
    { infinitive: 'ducharse', arm: 'լոգանք ընդունել', type: 'Կանոնավոր', correct: 'duchado', options: ['duchido', 'duchado', 'duchito', 'ducho'] },
    { infinitive: 'escribir', arm: 'գրել', type: 'Անկանոն', correct: 'escrito', options: ['escribido', 'escrito', 'escripto', 'escrito'] }
  ];

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);

  const current = dataset[idx];

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    const isOk = option === current.correct;
    setFeedback(isOk);
    if (isOk) {
      playSound('correct');
      onAddPoints(15);
    } else {
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    setSelected(null);
    setFeedback(null);
    if (idx < dataset.length - 1) {
      setIdx(idx + 1);
    } else {
      playSound('win');
      setIdx(999);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="pb-3 border-b border-slate-100 dark:border-zinc-800">
        <h4 className="font-bold text-lg text-indigo-505 dark:text-indigo-400 flex items-center gap-2">
          Participio Volcano ({idx < dataset.length ? idx + 1 : dataset.length}/{dataset.length})
        </h4>
        <p className="text-sm text-slate-400 mt-1">
          Ընտրի՛ր տրված անդեմ բայերի (Infinitive) համապատասխան Participio ձևը:
        </p>
      </div>

      {idx < dataset.length ? (
        <div className="space-y-6">
          <div className="p-6 bg-[#4f46e5]/10 border border-[#4f46e5]/20 rounded-2xl text-center space-y-2">
            <span className="text-xs uppercase font-mono font-bold bg-[#4f46e5]/20 dark:bg-purple-900 text-indigo-800 dark:text-purple-350 px-2 py-0.5 rounded">
              {current.type} բայ
            </span>
            <div className="text-3xl font-extrabold text-[#4f46e5] dark:text-indigo-400 font-mono tracking-tight">{current.infinitive}</div>
            <div className="text-sm text-slate-450">Հայերեն իմաստը՝ «{current.arm}»</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {current.options.map((opt) => {
              const isSelected = selected === opt;
              const isCorrectOpt = opt === current.correct;
              const isWrongOpt = isSelected && !isCorrectOpt;

              let btnStyle = "bg-white dark:bg-zinc-800 border-2 border-slate-100 dark:border-zinc-700 hover:border-indigo-300 text-slate-800 dark:text-zinc-200";
              if (selected) {
                if (isCorrectOpt) btnStyle = "bg-[#4f46e5] text-white border-transparent shadow-xs";
                else if (isWrongOpt) btnStyle = "bg-rose-500 text-white border-transparent shadow-xs";
                else btnStyle = "opacity-40 bg-slate-100 border-transparent shadow-none";
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  disabled={selected !== null}
                  className={`py-4 rounded-xl font-bold font-mono text-lg transition-all transform hover:scale-[1.01] active:scale-95 cursor-pointer ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected && (
            <div
              className={`p-4 rounded-xl border ${
                feedback 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-400' 
                  : 'bg-rose-500/10 border-rose-500/20 text-rose-800 dark:text-rose-400'
              }`}
            >
              {feedback ? (
                <p className="text-sm font-semibold">Ճիշտ է։ +15 XP: "{current.infinitive}" բայի participio-ն է՝ "{current.correct}"։</p>
              ) : (
                <p className="text-sm font-semibold">Սխալ է։ Ճիշտ է՝ <span className="font-mono text-base font-bold bg-white/40 px-1.5 rounded">{current.correct}</span>։</p>
              )}
              <button
                onClick={handleNext}
                className="mt-3 px-4 py-2 bg-slate-800 dark:bg-zinc-700 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1"
              >
                Հաջորդը
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12 space-y-4">
          <Trophy className="h-16 w-16 text-indigo-500 mx-auto animate-bounce" />
          <h5 className="text-2xl font-bold text-slate-800 dark:text-zinc-100">Հիանալի է</h5>
          <p className="text-slate-500 dark:text-zinc-400 max-w-sm mx-auto text-sm">
            Դուք հաղթահարեցիք Participio Volcano-ն: Անկանոն բայերի ձևերը այլևս ձեզ համար խոչընդոտ չեն:
          </p>
        </div>
      )}
    </div>
  );
}

// ==========================================
// GAME 6: Mateo Chat Sim (Ինտերակտիվ Երկխոսություն)
// ==========================================
interface ChatMsg {
  sender: 'mateo' | 'user';
  text: string;
  translation?: string;
}

function GameSixComponent({ onAddPoints }: { onAddPoints: (p: number) => void }) {
  const steps = [
    {
      question: '¡Hola! ¿Cómo estás? ¿Cómo te ha ido hoy?',
      translation: 'Ողջո՛ւն։ Ինչպե՞ս ես։ Ինչպե՞ս է անցել այսօրդ։',
      choices: [
        { text: 'Me he levantado temprano y todo está perfecto.', isCorrect: true, arm: 'Վաղ եմ վեր կացել և ամեն ինչ կատարյալ է։' },
        { text: 'He levantadome tarde y no me he lavado la cara.', isCorrect: false, arm: 'Ուշ եմ վեր կացել (սխալ դասավորություն) և երեսս չեմ լվացել։' }
      ]
    },
    {
      question: '¿Qué bien! ¿Cuál es la mejor película que has visto en tu vida?',
      translation: 'Ինչ լավ է։ Ո՞րն է ամենալավ ֆիլմը, որ դու տեսել ես կյանքումդ։',
      choices: [
        { text: 'La mejor película que he visto es Titanic.', isCorrect: true, arm: 'Ամենալավ ֆիլմը, որ տեսել եմ, Տիտանիկն է։' },
        { text: 'La película más buena que he visto es Titanic.', isCorrect: false, arm: 'Más buena-ն սխալ ձևակերպում է, ճիշտը mejor-ն է։' }
      ]
    },
    {
      question: 'Interesante. ¿Y cuál es la ciudad más bonita que has visitado?',
      translation: 'Հետաքրքիր է։ Իսկ ո՞րն է ամենագեղեցիկ քաղաքը, որ դու այցելել ես։',
      choices: [
        { text: 'La ciudad más bonita que he visitado es Barcelona.', isCorrect: true, arm: 'Ամենագեղեցիկ քաղաքը, որ ես այցելել եմ, Բարսելոնան է։' },
        { text: 'El ciudad más bonito que he visitado es Barcelona.', isCorrect: false, arm: 'Ciudad-ը իգական սեռի է (la ciudad más bonita)։' }
      ]
    },
    {
      question: '¡A mí también me encanta Barcelona! ¿A qué hora te has acostado anoche?',
      translation: 'Ես նույնպես սիրում եմ Բարսելոնան։ Իսկ ժամը քանիսի՞ն ես պառկել քնելու երեկ գիշեր։',
      choices: [
        { text: 'Me he acostado muy tarde.', isCorrect: true, arm: 'Ես շատ ուշ եմ պառկել։' },
        { text: 'He acostadome muy tarde.', isCorrect: false, arm: 'Սխալ դիրք (He acostadome...' }
      ]
    }
  ];

  const [stepIdx, setStepIdx] = useState(0);
  const [messages, setMessages] = useState<ChatMsg[]>([
    { sender: 'mateo', text: steps[0].question, translation: steps[0].translation }
  ]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleChoice = (choice: { text: string; isCorrect: boolean; arm: string }) => {
    if (attempted) return;
    setAttempted(true);

    setMessages(prev => [...prev, { sender: 'user', text: choice.text, translation: choice.arm }]);

    if (choice.isCorrect) {
      playSound('correct');
      setFeedback('Ճիշտ է։ Mateo-ն ժպտում և հավանում է քո պատասխանը: +20 XP');
      onAddPoints(20);
    } else {
      playSound('incorrect');
      setFeedback('Ոչ ճիշտ տարբերակ: Mateo-ն մի փոքր շփոթված է քո քերականական սխալից։');
    }
  };

  const handleNextStep = () => {
    setAttempted(false);
    setFeedback(null);
    if (stepIdx < steps.length - 1) {
      const nextIdx = stepIdx + 1;
      setStepIdx(nextIdx);
      setMessages(prev => [...prev, { sender: 'mateo', text: steps[nextIdx].question, translation: steps[nextIdx].translation }]);
    } else {
      setIsDone(true);
      playSound('win');
      onAddPoints(30);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="pb-3 border-b border-slate-200 dark:border-zinc-800 flex justify-between items-center">
        <div>
          <h4 className="font-bold text-lg text-rose-500 flex items-center gap-2">
            Mateo Chat Simulator
          </h4>
          <p className="text-sm text-slate-400 mt-1">
            Զրուցի՛ր քո վիրտուալ իսպանախոս ընկերոջ հետ:
          </p>
        </div>
      </div>

      {!isDone ? (
        <div className="space-y-4">
          <div className="h-[270px] bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-4 overflow-y-auto space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-xs ${
                  m.sender === 'user' 
                    ? 'bg-rose-500 text-white rounded-tr-none' 
                    : 'bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-150 rounded-tl-none border border-slate-200'
                }`}>
                  <div className="text-xs tracking-wider opacity-60 font-medium mb-0.5">
                    {m.sender === 'user' ? 'Դուք' : 'Mateo 🇪🇸'}
                  </div>
                  <div className="font-sans font-medium text-sm md:text-base">{m.text}</div>
                  {m.translation && (
                    <div className="text-[11px] mt-1 border-t border-black/10 pt-1 opacity-75 italic block">
                      Հայերեն՝ {m.translation}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {feedback ? (
            <div
              className={`p-4 rounded-xl border ${
                feedback.includes('Ճիշտ') 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-400' 
                  : 'bg-rose-500/10 border-rose-500/20 text-rose-800 dark:text-rose-450'
              }`}
            >
              <p className="text-sm font-semibold">{feedback}</p>
              <button
                onClick={handleNextStep}
                className="mt-3 px-4 py-2 bg-slate-800 dark:bg-zinc-700 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                {stepIdx < steps.length - 1 ? 'Շարունակել զրույցը' : 'Ավարտել զրույցը'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="text-xs font-mono text-slate-400 uppercase">Ինչպե՞ս կպատասխանեք Մատեոյին․</label>
              <div className="grid grid-cols-1 gap-3">
                {steps[stepIdx].choices.map((choice, index) => (
                  <button
                    key={index}
                    onClick={() => handleChoice(choice)}
                    className="w-full text-left p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-rose-400 cursor-pointer transition-all"
                  >
                    <div className="font-mono font-bold text-[#4f46e5] dark:text-indigo-400 text-sm md:text-base">{choice.text}</div>
                    <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Հայերեն՝ {choice.arm}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12 space-y-4">
          <Trophy className="h-16 w-16 text-rose-500 mx-auto animate-bounce animate-duration-1000" />
          <h5 className="text-2xl font-bold text-slate-800 dark:text-zinc-100">Հրաշալի երկխոսություն։</h5>
          <p className="text-slate-500 dark:text-zinc-400 max-w-sm mx-auto text-sm">
            Դուք հաջողությամբ զրուցեցիք Մատեոյի հետ իսպաներենով՝ կիրառելով անցյալ ժամանակաձևերը և գերադրականները։ Լրացուցիչ ստացաք +30 XP!
          </p>
        </div>
      )}
    </div>
  );
}

"use client";
import { createContext, useContext, useEffect, useCallback, type ReactNode } from "react";
import type { Lang } from "./types";

export const STR = {
  en: {
    dir: "ltr",
    nav: { hero: "Intro", manifesto: "Manifesto", about: "About", skills: "Skills", focus: "Focus", experience: "Experience", work: "Work", gallery: "Gallery", credentials: "Credentials", writing: "Writing", contact: "Contact", cta: "Let’s talk" },
    langName: "العربية",
    hero: {
      eyebrow: "Data scientist · AI engineer · 9XAI Fellow · Amman, Jordan",
      title: ["I build AI for the places ", "tech forgets", "."],
      lead: "I am Nagham, a data scientist and AI engineer from Amman. Most of my work happens in places technology usually skips, like women’s health and AI ethics. So I start with the data, look for what is missing, and then build something that helps close that gap.",
      seeWork: "See the work", getInTouch: "Get in touch",
      proof: ["3× national winner", "Healthcare AI", "Data science & ML", "AI ethics", "9XAI Fellow"],
    },
    stats: [
      { n: "3.66", l: "GPA, BSc in Data Science & AI" },
      { n: "3×", l: "National competition wins, 2024–2026" },
      { n: "87", l: "Professional certificates" },
      { n: "18", l: "Articles published with HeForShe" },
    ],
    manifesto: {
      line: ["I bring a balanced tech approach to ", "completely uncharted territory", ". I want to do more than just write code; my focus is on seeking out the persistent, lingering questions the data reveals, and translating them into solutions that actually shift reality."],
    },
    skills: {
      kicker: "Stack", index: "✦", title: ["The tools I reach for — ", "and what they are for."],
      intro: "From wrangling raw data to deploying models, the working toolkit behind every project.",
      pillarsTitle: "Three things I am good at",
      terminalTitle: "stack.sh",
      prompt: "$ stack ai --status",
    },
    about: {
      kicker: "About", index: "01",
      title: ["I look for the gaps ", "everyone else walks past."],
      p: [
        "I have always been drawn to the problems tech tends to overlook, the ones where the data exists and the need is real but nobody is building anything. That curiosity is what took me to Al Hussein Technical University, where I graduated in Data Science & AI with a 3.66 GPA. Along the way I also collected 87 certificates, some technical and some not, because I wanted what I build to hold up outside a classroom.",
        "Since then, my work has moved between healthcare AI, data science and AI ethics, and it keeps coming back to the people most systems miss. For my capstone, for example, I used big data and machine learning to predict postpartum depression in women across the SWANA region, where screening is rare and good data is even rarer. Whatever the project, I work the same way. I find the gap first, then I gather the evidence, and only then do I build the model, so that people end up with something they can actually use.",
        "At the same time, I have never seen the technical side and the human side as two separate things. That is why I led the ACM student chapter, wrote for HeForShe with UN Women, contributed to WikiGap and competed nationally in healthcare and AI. To me it is all one job, which is using what I know to make life measurably better for the people who usually get left out of the plan.",
      ],
      pills: ["Healthcare AI", "Data science & ML", "AI ethics", "Women in tech", "Human rights", "Bilingual · EN / AR"],
    },
    focus: {
      kicker: "What I do", index: "02", title: "Three things I am good at, and where they overlap.",
      pillars: [
        { h: "Data science & machine learning", p: "I work across the whole pipeline. That means cleaning messy real-world data, building the features that matter, training and stress-testing models, and then explaining the result so that someone non-technical can trust it.", s: "python · pandas · numpy · scikit-learn · r · sql" },
        { h: "Applied AI & research", p: "I use neural networks, decision trees and LLM tools on questions I care about, mostly healthcare diagnostics, AI ethics and the women’s-health research I keep coming back to.", s: "neural nets · nlp & llm concepts · ai ethics · big data · hadoop" },
        { h: "Impact & leadership", p: "I have run a student chapter, published on human rights, organised events and taught my peers. In the end, technical skill matters more to me when a whole community can use it.", s: "acm president · heforshe · wikigap · mentoring · public speaking" },
      ],
    },
    experience: { kicker: "The journey", index: "03", title: ["From first-year rep to ", "three-time national winner."], intro: "Every role, win and fellowship since 2021, newest first." },
    work: { kicker: "Selected work", index: "02", title: ["Work where the data changed ", "something real."], featuredKicker: "Big Data · Machine Learning · Women’s Health", featuredTitle: "Predicting Postpartum Depression in SWANA Women", featuredBadge: "Flagship · Research", featuredBody: "For my capstone, I wanted to answer a question most health systems leave open, which is which new mothers are at risk of postpartum depression. Across the SWANA region screening is rare, and reliable data is even rarer. So I built big-data pipelines and machine-learning models that give clinicians and families an early signal backed by evidence." },
    gallery: { kicker: "In the field", index: "✦", title: ["Years of showing up, ", "in pictures."], intro: "Competitions, fellowships, stages, and the teams behind them. Tap any photo to open it.", filters: { all: "All", award: "Awards", experience: "Experience", impact: "Impact" } },
    credentials: { kicker: "Credentials", index: "✦", title: "The receipts.", intro: "88 certificates and recognitions, covering data science, healthcare AI, AI ethics, human rights and language. If a card has a number on it, it opens the full series.", filters: { all: "All", data: "Data & AI", award: "Awards", impact: "Impact" } },
    writing: { kicker: "Writing", index: "✦", title: "Words, outside the code.", intro: "These are essays where I think out loud about the things that do not fit in a notebook cell.", read: "Read", download: "Download" },
    contact: { kicker: "Get in touch", index: "04", title: ["Let’s build something ", "people actually need."], lead: "I am open to roles and collaborations in data science, healthcare AI, applied AI and AI ethics. I am especially interested in work where technology meets human wellbeing and someone has been left out of the picture. If that sounds like your work, say hi.", email: "Email me", linkedin: "LinkedIn", github: "GitHub", instagram: "Instagram", loc: "Based in Amman, Jordan · Working in English & Arabic" },
    footer: { tag: "Data scientist · AI engineer · 9XAI Fellow", credit: "Built by Nagham, on purpose." },
    ui: { close: "Close", prev: "Previous", next: "Next", viewAll: "view all", playVideo: "Play video" },
  },
  ar: {
    dir: "rtl",
    nav: { hero: "المقدّمة", manifesto: "الرؤية", about: "نبذة", skills: "الأدوات", focus: "تركيزي", experience: "المسيرة", work: "أعمالي", gallery: "معرض", credentials: "الشهادات", writing: "كتاباتي", contact: "تواصل", cta: "لنتحدّث" },
    langName: "English",
    hero: {
      eyebrow: "عالِمة بيانات · مهندسة ذكاء اصطناعي · زميلة 9XAI — عمّان، الأردن",
      title: ["أبني ", "ذكاءً اصطناعيًا قائمًا على الأدلّة", " لحلّ المشكلات التي يتجاهلها العالم."],
      lead: "أنا نغم — خرّيجة علم البيانات والذكاء الاصطناعي بمعدل 3.66، وفائزة بثلاث مسابقات وطنية. أمزج بين صرامة تقنية عالية وأبحاث في صحة المرأة وحقوق الإنسان. أرصد الفجوات التي تشير إليها البيانات، ثم أتقدّم وأبني الحل.",
      seeWork: "شاهد الأعمال", getInTouch: "تواصلي معي",
      proof: ["فائزة بثلاث مسابقات وطنية", "رئيسة ACM وبانية مجتمع", "علم البيانات والذكاء الاصطناعي", "ذكاء اصطناعي لصحة المرأة", "زميلة 9XAI"],
    },
    stats: [
      { n: "3.66", l: "المعدل · علم البيانات والذكاء الاصطناعي" },
      { n: "3×", l: "فوز بمسابقات وطنية · 2024–2026" },
      { n: "87", l: "شهادة مهنية" },
      { n: "18", l: "مقالًا منشورًا مع HeForShe" },
    ],
    manifesto: {
      line: ["آخذ العمل التقني على محمل الجدّ، وأوجّهه إلى حيث ", "لا ينظر أحد", ": صحة المرأة، والمجتمعات المهمّشة، والأسئلة التي تلمّح إليها البيانات ولا يجيب عنها أحد."],
    },
    skills: {
      kicker: "الأدوات", index: "✦", title: ["الأدوات التي أعتمد عليها، ", "وما تخدمه."],
      intro: "من تنظيف البيانات إلى نشر النماذج — عُدّة العمل خلف المشاريع.",
      pillarsTitle: "ثلاثة أشياء أُتقنها",
      terminalTitle: "stack.sh",
      prompt: "$ stack ai --status",
    },
    about: {
      kicker: "نبذة", index: "٠١",
      title: ["تقنيّة ترفض أن ", "تكون مجرّد مراقِبة."],
      p: [
        "كبرتُ وأنا مقتنعة بأن أكثر المشكلات إثارةً للاهتمام تعيش حيث تلتقي البيانات الدقيقة بمصائر بشرية حقيقية، فذهبتُ أبحث عنها. في جامعة الحسين التقنية حصلتُ على معدل 3.66 في علم البيانات والذكاء الاصطناعي، وقضيتُ كل فصل خارج القاعة أحوّل هذا التدريب إلى أثرٍ ملموس.",
        "تعود أبحاثي دائمًا إلى مكانٍ واحد: صحة النساء في منطقة سوانا، حيث تَندُر البيانات ولا تَندُر العواقب. استخدم مشروع التخرّج البياناتِ الضخمة وتعلّم الآلة للتنبؤ باكتئاب ما بعد الولادة لدى نساء المنطقة — وهو ما تتجاهله الأنظمة حولهنّ. أرصد الفجوة، أجمع الأدلّة، أبني النموذج، وأقدّم للناس شيئًا قابلًا للتطبيق.",
        "إلى جانب العمل التقني، قُدتُ — رئيسةً لنادي ACM الطلابي، وصانعةَ محتوى HeForShe مع هيئة الأمم المتحدة للمرأة، ومساهِمةً في WikiGap، وفائزةً بثلاث مسابقات وطنية في الصحة والذكاء الاصطناعي. لا أرى التقني والإنساني مسارَين منفصلَين، بل هما المهمة نفسها: توظيف ما أعرفه لجعل حياة الناس أفضل بشكلٍ قابل للقياس.",
      ],
      pills: ["قائم على الأدلّة", "صاحبة مبادرة", "المرأة في التقنية", "حقوق الإنسان", "ذكاء اصطناعي للصحة", "ثنائية اللغة · EN / AR (C2)"],
    },
    focus: {
      kicker: "ما أقوم به", index: "٠٢", title: "ثلاثة أشياء أُتقنها — وحيث تتقاطع.",
      pillars: [
        { h: "علم البيانات وتعلّم الآلة", p: "من البداية للنهاية: تنظيف البيانات الواقعية الفوضوية، وهندسة الخصائص، وتدريب النماذج وتقييمها، وتحويل النتيجة إلى شيء يثق به القارئ غير التقني ويستخدمه.", s: "python · pandas · numpy · scikit-learn · r · sql" },
        { h: "الذكاء الاصطناعي التطبيقي والبحث", p: "الشبكات العصبية وأشجار القرار وأدوات الذكاء الاصطناعي الحديثة موجّهة نحو أسئلة مهمة — اكتئاب ما بعد الولادة، وصحة المرأة، والتشخيص الطبي.", s: "neural nets · nlp & llm · ai ethics · big data · hadoop" },
        { h: "الأثر والقيادة", p: "إدارة نادٍ طلابي، والنشر في حقوق الإنسان، وتنظيم الفعاليات وتدريس الزملاء — ترجمة القدرة التقنية إلى تغييرٍ مجتمعي وزخمٍ مشترك.", s: "رئيسة ACM · heforshe · wikigap · إرشاد · خطابة" },
      ],
    },
    experience: { kicker: "المسيرة", index: "٠٣", title: ["من ممثلة السنة الأولى إلى ", "فائزة وطنية ثلاث مرّات."], intro: "نظرة زمنية على الأدوار والإنجازات والقاعات التي شققتُ طريقي إليها — خطوةً مدروسةً تلو الأخرى." },
    work: { kicker: "أعمال مختارة", index: "٠٢", title: ["مشاريع فعلت فيها البيانات شيئًا ", "حقيقيًا."], featuredKicker: "بيانات ضخمة · تعلّم آلة · صحة المرأة", featuredTitle: "التنبؤ باكتئاب ما بعد الولادة لدى نساء سوانا", featuredBadge: "المشروع الرئيسي · بحث", featuredBody: "طبّق مشروع تخرّجي خطوط معالجة البيانات الضخمة ونماذج تعلّم الآلة للتنبؤ باكتئاب ما بعد الولادة لدى النساء في منطقة سوانا — وهنّ فئة تَندُر لها البيانات الموثوقة والفحص المبكر. الهدف: منح الأطباء والأسر إشارةً مبكرة قائمة على الأدلّة حيث يصمت النظام القائم." },
    gallery: { kicker: "في الميدان", index: "✦", title: ["مسيرة، في ", "لحظات."], intro: "سنوات من المسابقات والزمالات والقيادة والمجتمع — الفرق والمنصّات والمحطات خلف السيرة الذاتية. انقري أي صورة لتكبيرها.", filters: { all: "الكل", award: "جوائز", experience: "خبرات", impact: "أثر" } },
    credentials: { kicker: "الشهادات", index: "✦", title: "الإثباتات.", intro: "٨٨ شهادة وتكريمًا، من علم البيانات والذكاء الاصطناعي إلى حقوق الإنسان واللغة. البطاقات التي تحمل رقمًا تُفتح لعرض كل شهادات السلسلة. انقري أي بطاقة لعرضها.", filters: { all: "الكل", data: "بيانات وذكاء", award: "جوائز", impact: "أثر" } },
    writing: { kicker: "كتاباتي", index: "✦", title: "كلمات، خارج الكود.", intro: "مقالات وكتابات شخصية أفكّر فيها بصوتٍ عالٍ في أمور لا تتّسع لها خلية برمجية.", read: "قراءة", download: "تحميل" },
    contact: { kicker: "تواصل", index: "٠٤", title: ["لنبنِ معًا شيئًا ", "ذا قيمة."], lead: "أرحّب بالفرص والتعاون في علم البيانات والذكاء الاصطناعي التطبيقي والتقنية لأجل الخير — خصوصًا عند تقاطع التقنية مع رفاه الإنسان. إن كان هذا أنت، فلنتحدّث.", email: "راسليني", linkedin: "لينكدإن", github: "غيت‑هَب", instagram: "إنستغرام", loc: "مقيمة في عمّان، الأردن · أعمل بالعربية والإنجليزية" },
    footer: { tag: "عالِمة بيانات · مهندسة ذكاء اصطناعي · زميلة 9XAI", credit: "بُني بنيّة وإصرار." },
    ui: { close: "إغلاق", prev: "السابق", next: "التالي", viewAll: "عرض الكل", playVideo: "تشغيل الفيديو" },
  },
};

export type Strings = typeof STR.en;

export interface I18nContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Strings;
  toggle: () => void;
  isAr: boolean;
}

const I18nCtx = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const lang: Lang = "en";
  const dir = "ltr";
  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    document.documentElement.classList.remove("font-arabic-root");
    try { localStorage.removeItem("lang"); } catch (e) {}
  }, []);
  const toggle = useCallback(() => {}, []);
  const t = STR.en;
  return <I18nCtx.Provider value={{ lang, dir, t, toggle, isAr: false }}>{children}</I18nCtx.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
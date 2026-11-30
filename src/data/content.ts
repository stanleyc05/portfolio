export type Locale = "zh-TW" | "en";

export type CourseTrackId = "business" | "exam" | "conversation" | "kids";

export interface CredentialItem {
  id: string;
  label: string;
  score: string;
  detail: string;
  badge: string;
}

export interface CourseTrack {
  id: CourseTrackId;
  tabLabel: string;
  shortLabel: string;
  idealFor: string;
  headline: string;
  points: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContent {
  nav: {
    brand: string;
    brandSub: string;
    links: {
      credentials: string;
      courses: string;
      process: string;
      faq: string;
      contact: string;
    };
    cta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    themeToggleLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    snapshot: {
      statusLabel: string;
      taipeiLabel: string;
      title: string;
      rows: { label: string; value: string }[];
      footerNote: string;
    };
  };
  manifesto: {
    label: string;
    tokens: string[];
    caption: string;
  };
  credentials: {
    index: string;
    label: string;
    actionLabel: string;
    heading: string;
    subheading: string;
    scores: CredentialItem[];
    about: {
      eyebrow: string;
      heading: string;
      paragraphs: string[];
      highlights: { label: string; value: string }[];
    };
  };
  courses: {
    index: string;
    label: string;
    actionLabel: string;
    heading: string;
    subheading: string;
    idealForLabel: string;
    focusLabel: string;
    tracks: CourseTrack[];
  };
  process: {
    index: string;
    label: string;
    actionLabel: string;
    heading: string;
    subheading: string;
    steps: ProcessStep[];
  };
  faq: {
    index: string;
    label: string;
    heading: string;
    trialCalloutTitle: string;
    trialCalloutBody: string;
    items: FaqItem[];
  };
  contact: {
    index: string;
    label: string;
    heading: string;
    subheading: string;
    lineCard: {
      badge: string;
      title: string;
      subtitle: string;
      idLabel: string;
      copyLabel: string;
      copiedLabel: string;
      openLineCta: string;
      emailLabel: string;
      qrCaption: string;
    };
    form: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      trackLabel: string;
      timeSlotLabel: string;
      timeSlots: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      successTitle: string;
      successBody: string;
      demoNote: string;
      errorBody: string;
      resetLabel: string;
      requiredError: string;
    };
  };
  footer: {
    tagline: string;
    taipeiLabel: string;
    rights: string;
    watermark: string;
  };
  floatingLine: {
    label: string;
  };
}

/**
 * Single place to update your personal links, LINE ID, email, QR image, and form endpoint.
 */
export const SITE_CONFIG = {
  englishName: "Stanley Chen",
  chineseName: "陳冠宇",
  lineId: "stanleychen05",
  lineUrl: "https://line.me/ti/p/~stanleychen05",
  lineQrPath: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/line-qr-placeholder.svg`,
  email: "stanleyc0519@gmail.com",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
};

export const CONTENT: Record<Locale, SiteContent> = {
  "zh-TW": {
    nav: {
      brand: "Stanley Chen",
      brandSub: "陳冠宇",
      links: {
        credentials: "專業認證",
        courses: "課程方案",
        process: "上課流程",
        faq: "常見問題",
        contact: "預約試聽",
      },
      cta: "預約免費試聽",
      menuOpenLabel: "開啟選單",
      menuCloseLabel: "關閉選單",
      themeToggleLabel: "切換淺色 / 深色模式",
    },
    hero: {
      eyebrow: "線上一對一客製化英文家教 · Google Meet",
      headlineLine1: "清晰有系統的英文指導，",
      headlineLine2: "讓每次開口都更有自信。",
      subheadline:
        "多益 990 滿分、雅思 8.0、全民英檢高級通過。結合 4 年跨年齡層教學與線上平台實戰經驗，為職場人士、檢定考生、大學生與國中小學生量身規劃一對一課程。",
      primaryCta: "預約 25 分鐘免費試聽",
      secondaryCta: "加入 LINE 詢問",
      scrollCue: "向下滑動了解課程",
      snapshot: {
        statusLabel: "開放預約新學員",
        taipeiLabel: "台北時間",
        title: "課程與試聽概覽",
        rows: [
          { label: "授課方式", value: "Google Meet 線上一對一" },
          { label: "正式課時", value: "每堂 50 分鐘 · 附課後筆記" },
          { label: "免費體驗", value: "25 分鐘試聽與程度評估" },
          { label: "專業認證", value: "TOEIC 990 · IELTS 8.0 · GEPT 高級" },
        ],
        footerNote: "課後依目標與頻率提供透明客製方案報價，無強迫推銷。",
      },
    },
    manifesto: {
      label: "教學理念",
      tokens: [
        "真正的英文流利度，",
        "不是靠死背課本累積的。",
        "而是透過清晰的回饋、",
        "真實的互動對話，",
        "以及專屬於你的穩定節奏，",
        "一步步自然建立起來。",
      ],
      caption: "一對一客製指導 · 讓每一次練習都確實累積",
    },
    credentials: {
      index: "01",
      label: "專業認證與背景",
      actionLabel: "預約免費程度評估",
      heading: "經過驗證的語言實力，加上懂台灣學習者的教學經驗。",
      subheading:
        "不只考出高分，更懂得如何把複雜的語感、文法與表達邏輯拆解成好吸收的步驟。",
      scores: [
        {
          id: "toeic",
          label: "TOEIC 多益測驗",
          score: "990",
          detail: "聽力與閱讀雙滿分，熟悉商務情境與高分作答策略。",
          badge: "滿分認證",
        },
        {
          id: "ielts",
          label: "IELTS 雅思考試",
          score: "8.0",
          detail: "達 CEFR C1+/C2 學術流利水準，精準掌握口說與寫作評分標準。",
          badge: "Overall Band",
        },
        {
          id: "gept",
          label: "GEPT 全民英檢",
          score: "高級",
          detail: "聽說讀寫全面通過，深入理解台灣升學與檢定評量脈絡。",
          badge: "Advanced",
        },
      ],
      about: {
        eyebrow: "關於 Stanley Chen（陳冠宇）",
        heading: "四年實戰教學經驗，陪你用對的方法穩定進步。",
        paragraphs: [
          "目前就讀國立臺北科技大學英文系大四，擁有 4 年完整英文教學經驗，指導對象涵蓋國中小學生、升學與檢定考生，以及各領域職場成人。曾於 Etalking 與空中美語（AMC）擔任線上英文教師，熟悉線上互動引導與遠距課程節奏。",
          "我相信好的英文課不該讓人感到壓力。上課時能依程度彈性以全英文或適度中英雙語講解細節，幫你快速釐清盲點、建立自然語感，並透過每堂課後的重點筆記，讓每次練習都確實累積成帶得走的實力。",
        ],
        highlights: [
          { label: "學歷背景", value: "國立臺北科技大學 英文系" },
          { label: "教學年資", value: "4 年 · 全年齡層與各程度" },
          { label: "平台經歷", value: "Etalking · 空中美語 (AMC)" },
          { label: "授課語言", value: "全英文 / 中英雙語彈性引導" },
        ],
      },
    },
    courses: {
      index: "02",
      label: "四大專攻課程",
      actionLabel: "預約試聽確認方向",
      heading: "四條清晰路線，為不同階段量身打造。",
      subheading: "選擇最符合你目前目標的類別，快速了解課程重點。",
      idealForLabel: "適合對象",
      focusLabel: "課程核心重點",
      tracks: [
        {
          id: "business",
          tabLabel: "商務與職場",
          shortLabel: "商務與職場英文",
          idealFor: "外商與跨國團隊工作者、準備英文面試或簡報的上班族",
          headline: "在會議、簡報與書信中，專業且自然地表達觀點。",
          points: [
            "跨國會議發言、即席問答與簡報架構演練",
            "英文履歷優化與高擬真外商面試模擬回饋",
            "精準俐落的商務 Email 與職場溝通慣用語",
            "針對個人產業情境客製真實教材與案例",
          ],
          ctaLabel: "諮詢商務與職場課程",
        },
        {
          id: "exam",
          tabLabel: "檢定與升學",
          shortLabel: "檢定與升學衝刺",
          idealFor: "準備 TOEIC、IELTS、TOEFL、GEPT 或高中學測的考生",
          headline: "拆解評分標準與題型盲點，有效率地突破分數瓶頸。",
          points: [
            "多益聽讀高分節奏、關鍵字定位與錯題系統整理",
            "雅思 / 托福口說思路延伸與寫作邏輯結構批改",
            "全民英檢與學測文法、翻譯、作文精準強化",
            "考前模擬測驗與逐項弱點補強計畫",
          ],
          ctaLabel: "諮詢檢定與升學課程",
        },
        {
          id: "conversation",
          tabLabel: "成人會話",
          shortLabel: "成人會話與留學準備",
          idealFor: "大學生、計畫出國留學 / 交換，或想重拾口說自信的成人",
          headline: "告別死背單字，把腦中的想法自然說成道地英文。",
          points: [
            "高互動主題對話，大量增加有效開口時間",
            "即時微調發音、語調與更道地的句型替換",
            "出國旅遊、留學生活與課堂討論情境實戰",
            "依興趣挑選文章、影片或時事作為課堂素材",
          ],
          ctaLabel: "諮詢成人會話課程",
        },
        {
          id: "kids",
          tabLabel: "兒童與青少年",
          shortLabel: "兒童與青少年英文",
          idealFor: "想幫孩子建立穩固聽說基礎與學習興趣的國中小家長",
          headline: "兼顧系統進度與正向引導，讓孩子敢開口、讀得懂。",
          points: [
            "循序建立自然發音、口說表達與閱讀理解力",
            "銜接校內課程與全民英檢初 / 中級準備",
            "耐心且有結構的課堂節奏，培養專注與自信",
            "定期與家長回饋學習狀況與後續建議",
          ],
          ctaLabel: "諮詢兒童與青少年課程",
        },
      ],
    },
    process: {
      index: "03",
      label: "上課流程",
      actionLabel: "立即預約第一步",
      heading: "三個簡單步驟，開始你的專屬學習節奏。",
      subheading: "沒有複雜綁約，從一次輕鬆的 25 分鐘免費試聽開始認識彼此。",
      steps: [
        {
          number: "01",
          title: "25 分鐘免費試聽與評估",
          description:
            "透過 Google Meet 進行 1 對 1 交流，快速了解你的目前程度、學習目標，並體驗實際授課與互動方式。",
          highlight: true,
        },
        {
          number: "02",
          title: "客製學習規劃與報價",
          description:
            "試聽後依你的課程路線、目標時間與每週頻率，提供專屬進度建議與透明的套課方案報價。",
        },
        {
          number: "03",
          title: "每週 50 分鐘正式課與筆記",
          description:
            "固定或彈性預約上課時間，每堂課後附上個人化重點筆記與實用句型整理，方便隨時複習。",
        },
      ],
    },
    faq: {
      index: "04",
      label: "常見問題",
      heading: "預約前，你可能想知道的事。",
      trialCalloutTitle: "免費 25 分鐘試聽包含什麼？",
      trialCalloutBody:
        "簡短的口說程度評估、10–15 分鐘迷你體驗課，以及課後學習建議與報價說明。完全免費且無任何強迫推銷。",
      items: [
        {
          question: "課程費用如何計算？為什麼沒有公開價目表？",
          answer:
            "由於商務英文、雅思 / 多益檢定衝刺與兒少課程的備課深度與教材需求不同，我會在免費 25 分鐘試聽了解你的目標與每週上課頻率後，提供透明且最適合你的單堂或套課方案報價。",
        },
        {
          question: "上課使用什麼軟體？需要額外買課本嗎？",
          answer:
            "所有課程皆透過 Google Meet 進行，免下載額外程式，打開瀏覽器即可上課。教材會依你的需求免費提供數位講義與課後雲端筆記；若你有指定學校課本或檢定題庫，也歡迎一起搭配使用。",
        },
        {
          question: "支援哪些付款方式？海外學生也能報名嗎？",
          answer:
            "台灣學生支援銀行轉帳與 LINE Pay；居住海外或國際學生則支援 PayPal 與 Wise 付款，彈性又方便。",
        },
        {
          question: "臨時有事可以請假或改期嗎？",
          answer:
            "可以！只要在課前 24 小時通知即可免費調整上課時間，讓上班族、考生與家庭行程都能安心安排。",
        },
        {
          question: "英文程度比較基礎，上課會不會聽不懂？",
          answer:
            "完全不用擔心。我具備四年跨程度教學經驗，會依照你的程度調整語速，必要時適度以中文清楚說明文法或語感差異，再一步步帶你過渡到更自然的英文表達。",
        },
      ],
    },
    contact: {
      index: "05",
      label: "預約免費試聽",
      heading: "準備好開始了嗎？歡迎直接聯繫。",
      subheading: "透過 LINE 訊息最快回覆，或填寫右側表單，我通常會在 24 小時內與你聯繫。",
      lineCard: {
        badge: "最推薦 · 回覆最快",
        title: "加入 LINE 預約試聽",
        subtitle: "掃描 QR Code 或直接搜尋 ID，傳送「預約試聽」即可開始討論。",
        idLabel: "LINE ID",
        copyLabel: "複製 ID",
        copiedLabel: "已複製",
        openLineCta: "開啟 LINE 加好友",
        emailLabel: "電子信箱",
        qrCaption: "正式上線前可於 public/line-qr-placeholder.svg 替換為真實 QR Code",
      },
      form: {
        title: "線上預約與課程諮詢",
        subtitle: "留下基本資訊與偏好的時段，我會主動聯繫安排免費 25 分鐘試聽。",
        nameLabel: "你的稱呼",
        namePlaceholder: "例如：王小明 / Alex",
        contactLabel: "LINE ID 或 Email",
        contactPlaceholder: "例如：LINE ID 或 name@example.com",
        trackLabel: "想了解的課程方向",
        timeSlotLabel: "偏好上課時段（台北時間 GMT+8）",
        timeSlots: [
          { value: "weekday-evening", label: "平日晚上（18:00 – 22:00）" },
          { value: "weekend", label: "週末時段（週六 / 週日）" },
          { value: "weekday-afternoon", label: "平日下午（13:00 – 18:00）" },
          { value: "weekday-morning", label: "平日上午（09:00 – 12:00）" },
          { value: "flexible", label: "時段彈性，皆可討論" },
        ],
        messageLabel: "學習目標或想問的問題",
        messagePlaceholder: "簡單分享你的目前程度、目標分數或想加強的方向...",
        submitLabel: "送出預約諮詢",
        submittingLabel: "傳送中...",
        successTitle: "已收到你的預約資訊！",
        successBody: "感謝你的來信，我會在 24 小時內透過你留下的聯絡方式回覆並確認試聽時間。",
        demoNote: "Demo 預覽模式：尚未設定表單後端端點，正式啟用時於 .env.local 填入 Formspree / Web3Forms 網址即可直接收信。",
        errorBody: "傳送時發生問題，請稍後再試，或直接透過 LINE / Email 聯繫我。",
        resetLabel: "填寫另一則訊息",
        requiredError: "請填寫此欄位",
      },
    },
    footer: {
      tagline: "線上一對一客製化英文家教 · Google Meet",
      taipeiLabel: "台北",
      rights: "All rights reserved.",
      watermark: "Stanley Chen",
    },
    floatingLine: {
      label: "LINE 詢問試聽",
    },
  },
  en: {
    nav: {
      brand: "Stanley Chen",
      brandSub: "陳冠宇",
      links: {
        credentials: "Credentials",
        courses: "Courses",
        process: "Process",
        faq: "FAQ",
        contact: "Contact",
      },
      cta: "Free Trial",
      menuOpenLabel: "Open menu",
      menuCloseLabel: "Close menu",
      themeToggleLabel: "Toggle light / dark mode",
    },
    hero: {
      eyebrow: "Online 1-on-1 English Coaching · Google Meet",
      headlineLine1: "Clear, structured English coaching",
      headlineLine2: "built around your real goals.",
      subheadline:
        "TOEIC 990, IELTS 8.0, and GEPT Advanced. With 4 years of teaching across all ages and proficiency levels—including online experience at Etalking and AMC—I help learners speak, test, and communicate with confidence.",
      primaryCta: "Book a Free 25-Min Trial",
      secondaryCta: "Message on LINE",
      scrollCue: "Scroll to explore",
      snapshot: {
        statusLabel: "Accepting New Students",
        taipeiLabel: "Taipei",
        title: "Lesson & Trial Snapshot",
        rows: [
          { label: "Format", value: "1-on-1 Online via Google Meet" },
          { label: "Sessions", value: "50 min · Custom Lesson Notes" },
          { label: "Free Trial", value: "25-Min Level Check & Demo" },
          { label: "Credentials", value: "TOEIC 990 · IELTS 8.0 · GEPT Adv." },
        ],
        footerNote: "Transparent package quotes shared after your free trial—zero pressure.",
      },
    },
    manifesto: {
      label: "Philosophy",
      tokens: [
        "Real",
        "fluency",
        "isn't",
        "built",
        "from",
        "memorizing",
        "textbooks.",
        "It",
        "grows",
        "from",
        "clear",
        "feedback,",
        "natural",
        "conversation,",
        "and",
        "a",
        "calm",
        "weekly",
        "rhythm",
        "tailored",
        "to",
        "you.",
      ],
      caption: "1-on-1 tailored coaching · Every session compounds",
    },
    credentials: {
      index: "01",
      label: "Credentials & Background",
      actionLabel: "Book a free level check",
      heading: "Verified English proficiency paired with practical teaching experience.",
      subheading:
        "High scores prove language mastery—four years of real coaching turns that mastery into clear, repeatable progress for students.",
      scores: [
        {
          id: "toeic",
          label: "TOEIC Listening & Reading",
          score: "990",
          detail: "Perfect score across both sections, with deep familiarity in workplace & test strategies.",
          badge: "Perfect Score",
        },
        {
          id: "ielts",
          label: "IELTS Academic",
          score: "8.0",
          detail: "CEFR C1+/C2 academic fluency with sharp command of speaking & writing band rubrics.",
          badge: "Overall Band",
        },
        {
          id: "gept",
          label: "GEPT Taiwan",
          score: "Advanced",
          detail: "Full four-skill certification at Taiwan's highest national English proficiency tier.",
          badge: "全民英檢高級",
        },
      ],
      about: {
        eyebrow: "About Stanley Chen (陳冠宇)",
        heading: "Four years of cross-level coaching, tailored to how you learn best.",
        paragraphs: [
          "I'm a senior in the Department of English at National Taipei University of Technology (NTUT) with 4 years of English teaching experience across all age groups and proficiency levels. Having taught online at both Etalking and AMC (空中美語), I specialize in keeping remote 1-on-1 sessions engaging, well-paced, and genuinely productive.",
          "Great language coaching should feel calm, clear, and practical. Depending on your level, we can work in full English immersion or use crisp Traditional Chinese explanations whenever nuance matters—supported by clean post-lesson notes so every session compounds into lasting fluency.",
        ],
        highlights: [
          { label: "Education", value: "NTUT · Dept. of English" },
          { label: "Experience", value: "4 Years · All Ages & Levels" },
          { label: "Online Platforms", value: "Etalking & AMC (空中美語)" },
          { label: "Instruction", value: "Full English or Bilingual Support" },
        ],
      },
    },
    courses: {
      index: "02",
      label: "Courses & Programs",
      actionLabel: "Discuss your track",
      heading: "Four focused tracks designed for where you are right now.",
      subheading: "Select a track to see who it is built for and what we focus on.",
      idealForLabel: "Ideal For",
      focusLabel: "Core Focus",
      tracks: [
        {
          id: "business",
          tabLabel: "Business & Career",
          shortLabel: "Business & Career English",
          idealFor: "Professionals working with global teams or preparing for English interviews",
          headline: "Communicate clearly and credibly in meetings, interviews, and emails.",
          points: [
            "Meeting participation, Q&A agility, and structured presentations",
            "Resume refinement and realistic mock job interview coaching",
            "Concise, natural business emails and cross-cultural phrasing",
            "Materials customized directly to your industry and role",
          ],
          ctaLabel: "Inquire About Business English",
        },
        {
          id: "exam",
          tabLabel: "Exam Prep",
          shortLabel: "Exam Prep (TOEIC · IELTS · GEPT)",
          idealFor: "Test-takers targeting TOEIC, IELTS, TOEFL, GEPT, or Taiwan's GSAT (學測)",
          headline: "Break down rubrics and recurring blind spots to hit your target score.",
          points: [
            "TOEIC pacing, trap recognition, and systematic error analysis",
            "IELTS / TOEFL speaking structure and band-aligned writing feedback",
            "GEPT & GSAT grammar, translation, and essay precision",
            "Timed mock check-ins with targeted weak-point drills",
          ],
          ctaLabel: "Inquire About Exam Prep",
        },
        {
          id: "conversation",
          tabLabel: "Adults & Fluency",
          shortLabel: "Conversation & Study Abroad",
          idealFor: "University students, study-abroad applicants, and adults building fluency",
          headline: "Move past textbook hesitation into natural, confident conversation.",
          points: [
            "High-talk-time discussions built around real topics you enjoy",
            "Gentle real-time upgrades for pronunciation, tone, and phrasing",
            "Travel, study abroad, and seminar discussion readiness",
            "Curated articles, videos, and current events as lesson prompts",
          ],
          ctaLabel: "Inquire About Conversation",
        },
        {
          id: "kids",
          tabLabel: "Kids & Teens",
          shortLabel: "Kids & Teens English",
          idealFor: "Parents seeking structured, encouraging after-school English support",
          headline: "Steady foundations in speaking and reading with calm, patient guidance.",
          points: [
            "Phonics, natural speaking confidence, and reading comprehension",
            "Alignment with school coursework and GEPT Elementary / Intermediate",
            "Structured yet encouraging pacing that keeps younger learners engaged",
            "Regular progress updates and study recommendations for parents",
          ],
          ctaLabel: "Inquire About Kids & Teens",
        },
      ],
    },
    process: {
      index: "03",
      label: "How It Works",
      actionLabel: "Start with Step 01",
      heading: "Three simple steps to start your study rhythm.",
      subheading: "No rigid contracts—begin with a relaxed 25-minute free trial on Google Meet.",
      steps: [
        {
          number: "01",
          title: "Free 25-Min Trial & Assessment",
          description:
            "Meet 1-on-1 on Google Meet to check your current level, clarify your goals, and experience a short sample lesson.",
          highlight: true,
        },
        {
          number: "02",
          title: "Custom Plan & Package Quote",
          description:
            "Receive a personalized study roadmap and transparent package pricing tailored to your track and weekly pace.",
        },
        {
          number: "03",
          title: "Weekly 50-Min Lessons & Notes",
          description:
            "Consistent or flexible scheduling with clean digital review notes and expression upgrades after every session.",
        },
      ],
    },
    faq: {
      index: "04",
      label: "FAQ",
      heading: "Good to know before booking.",
      trialCalloutTitle: "What happens during the free 25-min trial?",
      trialCalloutBody:
        "A relaxed speaking & level check, a 10–15 minute mini demo lesson, and clear next-step & package recommendations. Completely free with zero obligation.",
      items: [
        {
          question: "How does pricing work? Why aren't rates listed publicly?",
          answer:
            "Preparation and materials vary between executive business coaching, intensive IELTS/TOEIC prep, and kids' foundations. After your free 25-minute trial, I share transparent single-lesson and package quotes matched to your exact goals and weekly frequency.",
        },
        {
          question: "What platform do we use, and do I need to buy textbooks?",
          answer:
            "All lessons take place on Google Meet—no extra software installation required. Custom digital materials and shared lesson notes are included, and we can also work alongside your own school textbooks or exam prep books.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "For students in Taiwan, I accept bank transfer (銀行轉帳) and LINE Pay. For international students or learners abroad, PayPal and Wise are both supported.",
        },
        {
          question: "Can I reschedule a lesson if something comes up?",
          answer:
            "Yes—just let me know at least 24 hours in advance to reschedule at no charge, keeping things stress-free for busy work and family schedules.",
        },
        {
          question: "What if I'm a beginner and worried about full-English lessons?",
          answer:
            "No problem at all. With four years of teaching across all proficiency levels, I adjust my pacing to you and can explain grammar or nuance in Traditional Chinese whenever helpful before guiding you back into confident English.",
        },
      ],
    },
    contact: {
      index: "05",
      label: "Book a Free Trial",
      heading: "Ready to start? Let's talk.",
      subheading: "LINE is the fastest way to reach me in Taiwan, or send a quick note below—I reply within 24 hours.",
      lineCard: {
        badge: "Recommended · Fastest Reply",
        title: "Add Me on LINE",
        subtitle: "Scan the QR code or search my ID and send a quick hello to schedule your free trial.",
        idLabel: "LINE ID",
        copyLabel: "Copy ID",
        copiedLabel: "Copied",
        openLineCta: "Open LINE",
        emailLabel: "Email",
        qrCaption: "Replace public/line-qr-placeholder.svg with your real LINE QR anytime",
      },
      form: {
        title: "Trial & Course Inquiry",
        subtitle: "Share your goals and preferred time window, and I'll follow up to confirm your free 25-min trial.",
        nameLabel: "Your Name",
        namePlaceholder: "e.g., Alex Lin",
        contactLabel: "LINE ID or Email",
        contactPlaceholder: "e.g., your LINE ID or name@example.com",
        trackLabel: "Course Track",
        timeSlotLabel: "Preferred Time Slot (Taipei · GMT+8)",
        timeSlots: [
          { value: "weekday-evening", label: "Weekday Evenings (18:00 – 22:00)" },
          { value: "weekend", label: "Weekends (Sat / Sun)" },
          { value: "weekday-afternoon", label: "Weekday Afternoons (13:00 – 18:00)" },
          { value: "weekday-morning", label: "Weekday Mornings (09:00 – 12:00)" },
          { value: "flexible", label: "Flexible / Open to discuss" },
        ],
        messageLabel: "Goals or Questions",
        messagePlaceholder: "Briefly share your current level, target exam score, or what you'd like to improve...",
        submitLabel: "Request Free Trial",
        submittingLabel: "Sending...",
        successTitle: "Inquiry received!",
        successBody: "Thanks for reaching out—I'll reply within 24 hours via your preferred contact to confirm a trial slot.",
        demoNote: "Demo Preview Mode: No form endpoint is configured yet. Add NEXT_PUBLIC_FORM_ENDPOINT in .env.local to receive live submissions via Formspree or Web3Forms.",
        errorBody: "Something went wrong sending your message. Please try again or reach out directly on LINE or Email.",
        resetLabel: "Send another message",
        requiredError: "Please complete this field",
      },
    },
    footer: {
      tagline: "Online 1-on-1 English Coaching · Google Meet",
      taipeiLabel: "Taipei",
      rights: "All rights reserved.",
      watermark: "Stanley Chen",
    },
    floatingLine: {
      label: "Chat on LINE",
    },
  },
};

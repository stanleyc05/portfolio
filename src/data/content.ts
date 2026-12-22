export type Locale = "zh-TW" | "en";

export type CourseTrackId = "business" | "exam" | "conversation" | "kids";

export interface CredentialItem {
  id: string;
  label: string;
  score: string;
  detail: string;
  badge: string;
  certificateImage?: string;
  certificatePlaceholder: string;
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

export interface SpeakingPrompt {
  id: string;
  track: CourseTrackId;
  badge: string;
  question: string;
  hint: string;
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
      speakingEval: string;
      contact: string;
    };
    cta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    themeToggleLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    qualifications: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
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
      photoPath?: string;
      photoAlt?: string;
      photoCaption?: string;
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
  speakingEval: {
    index: string;
    label: string;
    actionLabel: string;
    heading: string;
    subheading: string;
    optionalBadge: string;
    optIn: {
      title: string;
      description: string;
      privacyNote: string;
      startCta: string;
      skipCta: string;
      highlights: string[];
    };
    prompts: SpeakingPrompt[];
    recorder: {
      promptLabel: string;
      switchPromptLabel: string;
      remainingLabel: string;
      elapsedLabel: string;
      maxLimitNote: string;
      readyHint: string;
      requestingMic: string;
      recordingLabel: string;
      autoStoppedNote: string;
      startRecordCta: string;
      stopRecordCta: string;
      rerecordCta: string;
      cancelCta: string;
      minDurationWarning: string;
      evaluateCta: string;
      evaluatingLabel: string;
      playbackLabel: string;
      errors: {
        unsupported: string;
        permissionDenied: string;
        recordingFailed: string;
        evaluationFailed: string;
      };
    };
    result: {
      badge: string;
      demoBadge: string;
      demoNote: string;
      cefrLabel: string;
      durationLabel: string;
      summaryLabel: string;
      strengthsLabel: string;
      focusAreasLabel: string;
      scoresLabel: string;
      scoreLabels: {
        fluency: string;
        vocabulary: string;
        grammar: string;
        pronunciation: string;
      };
      transcriptToggleShow: string;
      transcriptToggleHide: string;
      attachCta: string;
      attachedCta: string;
      goToBookingCta: string;
      discardCta: string;
      rerecordCta: string;
    };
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
      speakingAttachedLabel: string;
      speakingRemoveLabel: string;
      speakingOptionalHint: string;
      speakingOptionalLink: string;
    };
  };
  footer: {
    tagline: string;
    taipeiLabel: string;
    rights: string;
    watermark: string;
    privacy: {
      triggerLabel: string;
      title: string;
      closeLabel: string;
      sections: { heading: string; body: string }[];
      updatedLabel: string;
    };
  };
  floatingLine: {
    label: string;
  };
}

/**
 * Single place to update your personal links, LINE ID, email, QR image, and form endpoint.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const SITE_CONFIG = {
  englishName: "Stanley Chen",
  chineseName: "陳冠宇",
  lineId: "stanleychen05",
  lineUrl: "https://line.me/ti/p/~stanleychen05",
  lineQrPath: `${basePath}/line-qr.jpg`,
  email: "stanleyc0519@gmail.com",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  speakingEvalEndpoint: process.env.NEXT_PUBLIC_SPEAKING_EVAL_ENDPOINT || "",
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
        speakingEval: "口說檢測",
        contact: "預約試聽",
      },
      cta: "預約免費試聽",
      menuOpenLabel: "開啟選單",
      menuCloseLabel: "關閉選單",
      themeToggleLabel: "切換淺色 / 深色模式",
    },
    hero: {
      title: "Stanley 線上英文家教",
      subtitle: "為每位學習者量身打造的線上英文課程。",
      qualifications: "TOEIC 990 滿分 · IELTS 8.0 · 全民英檢高級",
      primaryCta: "預約 25 分鐘免費試聽",
      secondaryCta: "加入 LINE 詢問",
      scrollCue: "向下滑動了解課程",
    },
    manifesto: {
      label: "教學理念",
      tokens: [
        "真正的英文流利度，",
        "來自大量接觸目標語言。",
        "我的課程依你的需求與程度量身設計，",
        "打造既有趣又高效的學習體驗。",
      ],
      caption: "一對一客製指導 · 讓每一次練習都確實累積",
    },
    credentials: {
      index: "01",
      label: "專業認證與背景",
      actionLabel: "預約免費程度評估",
      heading: "我的專業認證：",
      subheading:
        "不只考出高分，更懂得如何把複雜的語感、文法與表達邏輯拆解成好吸收的步驟。",
      scores: [
        {
          id: "toeic",
          label: "TOEIC 多益測驗",
          score: "990",
          detail: "聽力與閱讀雙滿分，熟悉商務情境與高分作答策略。",
          badge: "滿分認證",
          certificateImage: `${basePath}/cert-toeic.jpg`,
          certificatePlaceholder: "TOEIC 990 官方成績單預留位置",
        },
        {
          id: "ielts",
          label: "IELTS 雅思考試",
          score: "8.0",
          detail: "達 CEFR C1 學術流利水準，精準掌握口說與寫作評分標準。",
          badge: "Overall Band",
          certificateImage: `${basePath}/cert-ielts.jpg`,
          certificatePlaceholder: "IELTS 8.0 官方成績單預留位置",
        },
        {
          id: "gept",
          label: "GEPT 全民英檢",
          score: "高級",
          detail: "聽說讀寫全面通過，深入理解台灣升學與檢定評量脈絡。",
          badge: "Advanced",
          certificateImage: `${basePath}/cert-gept.jpg`,
          certificatePlaceholder: "GEPT 全民英檢高級證書預留位置",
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
        photoPath: `${basePath}/portrait.jpg`,
        photoAlt: "Stanley Chen 陳冠宇 presenting EFL research poster",
        photoCaption: "英語教學研究海報發表 · NTUT",
      },
    },
    courses: {
      index: "02",
      label: "四大專攻課程",
      actionLabel: "預約試聽確認方向",
      heading: "四條清晰路線，為不同階段量身打造。",
      subheading: "",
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
      subheading: "",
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
    speakingEval: {
      index: "05",
      label: "AI 口說檢測（選填）",
      actionLabel: "略過並預約",
      heading: "先花 1 分鐘，快速了解你的英文口說狀態。",
      subheading:
        "這是一項完全選填的免費試前檢測。錄音最長 1 分鐘，系統會提供初步程度參考與重點建議，並可選擇附帶給預約表單讓試聽更精準。",
      optionalBadge: "選填 · 限時 1 分鐘",
      optIn: {
        title: "想在預約前體驗 1 分鐘 AI 口說評估嗎？",
        description:
          "挑選一個貼近你課程方向的英文題目，輕鬆說最多 60 秒。完成後會獲得初步 CEFR 程度估計、亮點與建議加強方向，也能直接附加到下方預約表單中。",
        privacyNote: "只有在你按下「開始錄音」後才會啟用麥克風；音檔僅用於即時分析，不會公開展示。",
        startCta: "開始 1 分鐘口說檢測",
        skipCta: "略過，直接預約試聽",
        highlights: ["最長 60 秒自動停止", "即時 AI 程度與建議回饋", "可選擇附加至預約表單"],
      },
      prompts: [
        {
          id: "business-intro",
          track: "business",
          badge: "商務與職場",
          question:
            "Tell me about a recent project or challenge at work, and explain how you handled it or what you learned.",
          hint: "建議包含背景、你採取的行動，以及最後的結果或心得。",
        },
        {
          id: "exam-opinion",
          track: "exam",
          badge: "檢定與升學",
          question:
            "Do you prefer learning online or in a traditional classroom? Give at least two reasons to support your opinion.",
          hint: "試著先說出立場，再用 Firstly / Secondly 延伸理由與例子。",
        },
        {
          id: "conversation-habit",
          track: "conversation",
          badge: "成人會話",
          question:
            "Describe a place you recently visited or would love to travel to, and why it interests you.",
          hint: "像聊天一樣自然分享細節即可，不必追求完美的長難句。",
        },
        {
          id: "kids-favorite",
          track: "kids",
          badge: "兒童與青少年",
          question:
            "What is your favorite hobby, sport, or subject at school? Why do you enjoy it?",
          hint: "可以說說你多常做這件事、和誰一起，以及最有趣的地方。",
        },
      ],
      recorder: {
        promptLabel: "口說題目",
        switchPromptLabel: "更換題目",
        remainingLabel: "剩餘時間",
        elapsedLabel: "已錄製",
        maxLimitNote: "限時 01:00，時間到將自動停止",
        readyHint: "準備好後點擊「開始錄音」，請用英文自然回答即可。",
        requestingMic: "正在請求麥克風權限...",
        recordingLabel: "錄音中，請開始回答",
        autoStoppedNote: "已達 1 分鐘上限，錄音已自動停止。",
        startRecordCta: "開始錄音",
        stopRecordCta: "停止錄音",
        rerecordCta: "重新錄製",
        cancelCta: "暫不檢測",
        minDurationWarning: "錄音時間過短（至少需 3 秒），請重新錄製後再進行評估。",
        evaluateCta: "開始 AI 評估",
        evaluatingLabel: "AI 正在分析你的口說內容...",
        playbackLabel: "錄音預覽播放",
        errors: {
          unsupported: "目前瀏覽器不支援錄音功能，建議使用新版 Chrome、Safari 或 Edge，或直接略過前往預約。",
          permissionDenied: "無法取得麥克風權限。請在瀏覽器網址列允許麥克風存取後再試，或直接略過前往預約。",
          recordingFailed: "錄音過程發生問題，請確認麥克風裝置正常後重試，或直接略過前往預約。",
          evaluationFailed: "AI 評估暫時失敗，請稍後再試一次，或先略過直接填寫預約表單。",
        },
      },
      result: {
        badge: "初步評估結果",
        demoBadge: "Demo 預覽模式",
        demoNote:
          "目前尚未設定 AI 後端端點（NEXT_PUBLIC_SPEAKING_EVAL_ENDPOINT），以上為範例結果供流程預覽。設定 Gemini Worker 後即可取得真實音檔分析。",
        cefrLabel: "預估程度",
        durationLabel: "錄音長度",
        summaryLabel: "整體評語",
        strengthsLabel: "表現亮點",
        focusAreasLabel: "建議加強方向",
        scoresLabel: "四大面向參考",
        scoreLabels: {
          fluency: "流暢度",
          vocabulary: "字彙運用",
          grammar: "文法結構",
          pronunciation: "發音清晰度",
        },
        transcriptToggleShow: "檢視逐字稿",
        transcriptToggleHide: "收合逐字稿",
        attachCta: "附加到預約表單並繼續",
        attachedCta: "已附加至預約表單",
        goToBookingCta: "前往預約表單",
        discardCta: "不附加並關閉",
        rerecordCta: "重新錄製",
      },
    },
    contact: {
      index: "06",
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
        qrCaption: "掃描上方 QR Code 加入 LINE 好友",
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
        speakingAttachedLabel: "已附加 1 分鐘口說檢測結果",
        speakingRemoveLabel: "移除",
        speakingOptionalHint: "想先做 1 分鐘 AI 口說評估再預約嗎？（選填）",
        speakingOptionalLink: "前往檢測",
      },
    },
    footer: {
      tagline: "",
      taipeiLabel: "台北",
      rights: "All rights reserved.",
      watermark: "Stanley Chen",
      privacy: {
        triggerLabel: "隱私與資料說明",
        title: "隱私與資料處理說明",
        closeLabel: "關閉",
        sections: [
          {
            heading: "預約表單資料",
            body: "你在預約表單填寫的姓名、聯絡方式、課程方向與訊息，僅用於聯繫安排免費試聽與課程諮詢，不會販售或提供給任何第三方行銷單位。",
          },
          {
            heading: "AI 口說檢測音檔（選填）",
            body: "本功能完全為選填，僅在你主動點擊「開始錄音」後才會啟用麥克風。音檔會加密傳送至 Google Gemini API 產生即時的程度估計與建議回饋，不會在本網站公開展示；你可以隨時選擇「不附加」或「重新錄製」。",
          },
          {
            heading: "瀏覽器本機儲存",
            body: "本網站僅使用 localStorage 儲存你的介面語言偏好（繁中 / EN）與深淺色主題設定，不使用廣告追蹤 Cookie。",
          },
        ],
        updatedLabel: "如需刪除你的諮詢紀錄，請直接來信或透過 LINE 聯繫。",
      },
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
        speakingEval: "Speaking Check",
        contact: "Contact",
      },
      cta: "Free Trial",
      menuOpenLabel: "Open menu",
      menuCloseLabel: "Close menu",
      themeToggleLabel: "Toggle light / dark mode",
    },
    hero: {
      title: "Stanley's Online EFL Tutoring",
      subtitle: "Tailored EFL lessons for anybody.",
      qualifications: "TOEIC 990 · IELTS 8.0 · GEPT Advanced",
      primaryCta: "Book a Free 25-Min Trial",
      secondaryCta: "Message on LINE",
      scrollCue: "Scroll to explore",
    },
    manifesto: {
      label: "Philosophy",
      tokens: [
        "True",
        "fluency",
        "comes",
        "from",
        "exposure",
        "to",
        "the",
        "target",
        "language.",
        "My",
        "courses",
        "are",
        "designed",
        "around",
        "your",
        "needs",
        "and",
        "proficiency",
        "level",
        "to",
        "create",
        "a",
        "fun",
        "and",
        "effective",
        "learning",
        "experience.",
      ],
      caption: "1-on-1 tailored coaching · Every session compounds",
    },
    credentials: {
      index: "01",
      label: "Credentials & Background",
      actionLabel: "Book a free level check",
      heading: "My qualifications:",
      subheading:
        "High scores prove language mastery—four years of real coaching turns that mastery into clear, repeatable progress for students.",
      scores: [
        {
          id: "toeic",
          label: "TOEIC Listening & Reading",
          score: "990",
          detail: "Perfect score across both sections, with deep familiarity in workplace & test strategies.",
          badge: "Perfect Score",
          certificateImage: `${basePath}/cert-toeic.jpg`,
          certificatePlaceholder: "TOEIC 990 Certificate (Coming Soon)",
        },
        {
          id: "ielts",
          label: "IELTS Academic",
          score: "8.0",
          detail: "CEFR C1 academic fluency with sharp command of speaking & writing band rubrics.",
          badge: "Overall Band",
          certificateImage: `${basePath}/cert-ielts.jpg`,
          certificatePlaceholder: "IELTS 8.0 Test Report (Coming Soon)",
        },
        {
          id: "gept",
          label: "GEPT Taiwan",
          score: "Advanced",
          detail: "Full four-skill certification at Taiwan's highest national English proficiency tier.",
          badge: "全民英檢高級",
          certificateImage: `${basePath}/cert-gept.jpg`,
          certificatePlaceholder: "GEPT Advanced Certificate (Coming Soon)",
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
        photoPath: `${basePath}/portrait.jpg`,
        photoAlt: "Stanley Chen presenting an EFL research poster",
        photoCaption: "Presenting EFL research · NTUT",
      },
    },
    courses: {
      index: "02",
      label: "Courses & Programs",
      actionLabel: "Discuss your track",
      heading: "Four focused tracks designed for where you are right now.",
      subheading: "",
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
      subheading: "",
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
    speakingEval: {
      index: "05",
      label: "AI Speaking Check (Optional)",
      actionLabel: "Skip to booking",
      heading: "Take a 1-minute speaking check before your trial.",
      subheading:
        "Completely optional. Record up to 60 seconds of English to get quick AI feedback and optionally attach the summary to your booking inquiry.",
      optionalBadge: "Optional · 1 min max",
      optIn: {
        title: "Want a quick 1-min AI speaking evaluation?",
        description:
          "Pick a prompt matched to your course track and speak for up to 60 seconds. You'll receive an estimated CEFR level, strengths, and focus areas—ready to attach to your trial request.",
        privacyNote:
          "Your microphone only turns on after you click Record. Audio is analyzed for feedback and is never posted publicly.",
        startCta: "Start Speaking Check",
        skipCta: "Skip to Booking",
        highlights: [
          "Auto-stops at 60 seconds",
          "Instant AI level & feedback",
          "Optional attachment to your form",
        ],
      },
      prompts: [
        {
          id: "business-intro",
          track: "business",
          badge: "Business & Career",
          question:
            "Tell me about a recent project or challenge at work, and explain how you handled it or what you learned.",
          hint: "Try covering the context, what action you took, and the outcome or takeaway.",
        },
        {
          id: "exam-opinion",
          track: "exam",
          badge: "Exam Prep",
          question:
            "Do you prefer learning online or in a traditional classroom? Give at least two reasons to support your opinion.",
          hint: "State your position first, then support it with clear transitions and a quick example.",
        },
        {
          id: "conversation-habit",
          track: "conversation",
          badge: "Adults & Fluency",
          question:
            "Describe a place you recently visited or would love to travel to, and why it interests you.",
          hint: "Speak naturally as if chatting with a friend—don't worry about sounding perfect.",
        },
        {
          id: "kids-favorite",
          track: "kids",
          badge: "Kids & Teens",
          question:
            "What is your favorite hobby, sport, or subject at school? Why do you enjoy it?",
          hint: "Share how often you do it, who you do it with, and your favorite part.",
        },
      ],
      recorder: {
        promptLabel: "Speaking Prompt",
        switchPromptLabel: "Switch prompt",
        remainingLabel: "Time remaining",
        elapsedLabel: "Recorded",
        maxLimitNote: "1-minute max · auto-stops at 01:00",
        readyHint: "Click Record when you're ready and answer naturally in English.",
        requestingMic: "Requesting microphone access...",
        recordingLabel: "Recording — go ahead and speak",
        autoStoppedNote: "1-minute limit reached — recording stopped automatically.",
        startRecordCta: "Start Recording",
        stopRecordCta: "Stop Recording",
        rerecordCta: "Re-record",
        cancelCta: "Cancel / Skip",
        minDurationWarning:
          "Recording is too short (minimum 3 seconds). Please re-record before evaluating.",
        evaluateCta: "Evaluate My Speaking",
        evaluatingLabel: "Analyzing your speaking sample...",
        playbackLabel: "Playback preview",
        errors: {
          unsupported:
            "Audio recording isn't supported in this browser. Try Chrome, Safari, or Edge, or skip straight to booking.",
          permissionDenied:
            "Microphone permission was denied. Allow mic access in your browser settings to try again, or skip straight to booking.",
          recordingFailed:
            "Something went wrong while recording. Check your microphone and try again, or skip straight to booking.",
          evaluationFailed:
            "AI evaluation failed temporarily. Please try again or skip straight to the booking form.",
        },
      },
      result: {
        badge: "Evaluation Summary",
        demoBadge: "Demo Preview Mode",
        demoNote:
          "No AI endpoint is configured yet (NEXT_PUBLIC_SPEAKING_EVAL_ENDPOINT). Showing a sample result so you can preview the full flow. Connect the Gemini Worker for live audio analysis.",
        cefrLabel: "Estimated Level",
        durationLabel: "Duration",
        summaryLabel: "Overall Feedback",
        strengthsLabel: "Strengths",
        focusAreasLabel: "Focus Areas",
        scoresLabel: "Skill Breakdown",
        scoreLabels: {
          fluency: "Fluency",
          vocabulary: "Vocabulary",
          grammar: "Grammar",
          pronunciation: "Pronunciation",
        },
        transcriptToggleShow: "Show transcript",
        transcriptToggleHide: "Hide transcript",
        attachCta: "Attach to Application & Continue",
        attachedCta: "Attached to Application",
        goToBookingCta: "Go to Booking Form",
        discardCta: "Discard & Close",
        rerecordCta: "Re-record",
      },
    },
    contact: {
      index: "06",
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
        qrCaption: "Scan the QR code to add me on LINE",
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
        speakingAttachedLabel: "1-min speaking check attached",
        speakingRemoveLabel: "Remove",
        speakingOptionalHint: "Want to include an optional 1-min AI speaking check?",
        speakingOptionalLink: "Try speaking check",
      },
    },
    footer: {
      tagline: "",
      taipeiLabel: "Taipei",
      rights: "All rights reserved.",
      watermark: "Stanley Chen",
      privacy: {
        triggerLabel: "Privacy",
        title: "Privacy & Data Handling",
        closeLabel: "Close",
        sections: [
          {
            heading: "Booking Inquiry Form",
            body: "Details you submit in the contact form (name, LINE ID or email, course track, and message) are used solely to reply to your inquiry and schedule your free trial. They are never sold or shared for third-party marketing.",
          },
          {
            heading: "Optional AI Speaking Check Audio",
            body: "The speaking check is completely optional and your microphone is only activated after you click Record. Audio is sent securely to the Google Gemini API solely to generate your feedback summary and is never published on this site. You can discard or re-record at any time.",
          },
          {
            heading: "Browser Storage",
            body: "This site only uses localStorage to remember your language preference (zh-TW / EN) and light/dark theme. No advertising or tracking cookies are used.",
          },
        ],
        updatedLabel: "To request removal of any inquiry message, please reach out by email or LINE.",
      },
    },
    floatingLine: {
      label: "Chat on LINE",
    },
  },
};

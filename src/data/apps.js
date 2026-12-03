// ==================== HYESPACE — APPS DATA ====================

export const apps = [
  {
    id: "hyescriptures",
    name: "Hyescriptures",
    icon: "/assets/icons/hyescriptures.png",
    category: "Faith",
    tags: ["Religious", "Study", "Community"],
    description:
      "HyeScriptures is a complete Scripture reading, study and faith-community app — not just a digital Bible. Read, search and navigate across multiple translations, then go deeper with cross references, Strong's Concordance, topics, prophecy tracker, maps, timelines and an emotion heatmap. Save bookmarks, highlights, notes and long-form journal entries; track prayer requests by category and status; follow day-by-day reading plans and devotionals; listen with the Audio Bible or adjustable text-to-speech; and reinforce learning through Bible games, daily challenges, memory verses with spaced repetition, XP, streaks and badges. Stay connected through community posts, groups and friends, and use AI-assisted tools for chat, sermon outlines, quiz generation and verse explanations.",
    shortDescription:
      "Read, study and live Scripture — multi-translation Bible, study tools, journals, prayer tracking, Audio Bible, games, community and AI study tools.",
    version: "1.0.3",
    size: "120 MB",
    lastUpdated: "2026-11-21",
    isNew: false,
    isUpdated: true,
    androidCompatibility: "Android 10+",
    permissions: [
      "Notifications",
      "Storage",
    ],
    apkUrl: "https://drive.google.com/file/d/1qrMFy3V_79YXMHOyJCWOw4XdjQRE4C0C/view?usp=drive_link",
    webAppUrl: "https://hye-scriptures.vercel.app",
    screenshots: [
      "/assets/screenshots/hyescriptures/1.jpg",
      "/assets/screenshots/hyescriptures/2.jpg",
      "/assets/screenshots/hyescriptures/3.jpg",
      "/assets/screenshots/hyescriptures/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-08-06",
        notes: "Added more consistent audio bible performance.",
        images: [],
      },
      {
        version: "v1.0.2",
        date: "2026-08-16",
        notes: "Improved socials and better image handling",
        images: [],
      },
      {
        version: "v1.0.3",
        date: "2026-11-21",
        notes:
          "Major study and community expansion. Added Strong's Concordance, cross references, topics, prophecy tracker, emotion heatmap, maps and timelines, and memory verses with spaced repetition. Added long-form journal, prayer journal with categories and statuses, reading plans (Through the Bible, Yearly Pilgrimage), devotionals with editor and share backgrounds, and Scripture Moment with history. Added Audio Bible with playback, chapter navigation and export, plus text-to-speech speed presets (0.5x–1.5x). Added Bible games — Who Am I, Who Said It, Finish Verse, Missionary Journey, Bible Quiz, Book Order, Crossword, Daily Challenge, Hangman, Rapid Fire, Timeline Challenge and Verse Puzzle — with XP, levels, streaks, badges and achievements. Added community feed with prayer and question categories, sorting by latest/popular/trending, groups, friends, requests and user discovery. Added AI Chat, Sermon Builder, Quiz Generator and verse explanations. Added Free and Elder tiers with feature gating, premium themes, custom app icons, Elder badge, early access and ad-free experience.",
        images: [],
      },
    ],
    subscriptionTiers: [
      {
        id: "hyescriptures-elder",
        name: "Elder",
        price: 750000,
        currency: "NGN",
        interval: "yearly",
        description:
          "Access to all features and content, including custom app icon switch and AI study tools.",
        features: [
          "All Bible translations",
          "AI study tools",
          "Custom app icon",
          "Ad-free experience",
          "Priority support",
        ],
        highlighted: true,
        paystackPlanCode: "PLN_9w4qnqs44shhxvv",
      },
    ],
  },

  {
    id: "zephye",
    name: "Zephye",
    icon: "/assets/icons/zephye.png",
    category: "Weather",
    tags: ["Utility", "Traffic", "AI"],
    description:
      "Zephye is a weather-centered personal assistant that turns forecasts into practical decisions — not just temperature and conditions. It pairs live weather, air quality, marine and environmental data with a conversational AI assistant that answers real questions across 19 advice domains: clothing, driving, farming, health, pets, photography, stargazing, sports, events, travel, home energy, skin and hair care, and more. Plan with route and departure-time recommendations, weather-aware scheduled reminders that fire when conditions matter, interactive maps with weather, pollen and traffic overlays, and shareable weather cards. It supports multiple saved locations, hourly and daily forecasts, astronomy and sky calculations, marine dashboards with wave, swell and tide metrics, and a voice-enabled assistant in multiple languages.",
    shortDescription:
      "Weather. Wisdom. Daily. — forecasts, a 19-domain AI assistant, route and departure planning, weather-aware reminders, maps, marine and environment dashboards.",
    version: "1.0.2",
    size: "5 MB",
    lastUpdated: "2026-11-21",
    isNew: false,
    isUpdated: true,
    androidCompatibility: "Android 7+",
    permissions: [
      "Location",
      "Notifications",
      "Microphone",
    ],
    apkUrl: "https://drive.google.com/file/d/1PbzYl4oXug66keU_HhoBitH9DyeafFP6/view?usp=drivesdk",
    webAppUrl: "https://zephye.vercel.app",
    screenshots: [
      "/assets/screenshots/zephye/1.jpg",
      "/assets/screenshots/zephye/2.jpg",
      "/assets/screenshots/zephye/3.jpg",
      "/assets/screenshots/zephye/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-08-04",
        notes:
          "Improved reasoning and response, added map supporting pollen grain tracking, multiple weather view on tap for supported locations around the globe, and traffic + routing.",
        images: [],
      },
      {
        version: "v1.0.2",
        date: "2026-11-21",
        notes:
          "Expanded from weather display into a full personal assistant. Added 19-domain AI advice engine covering clothing, driving, farming, health, pets, photography, stargazing, sports, events, travel, home energy, skin and hair, flight delays, traffic and more. Added route and best-departure-time recommendations, weather-aware scheduled reminders with recurrence and route-aware locations, and browser notifications for thunderstorms, extreme heat/cold, dangerous gusts, hazardous AQI and heavy rain. Added marine dashboard with wave, swell, tide and current metrics and region presets, environmental and flood dashboard, and environment/marine scoring with recommendations. Added astronomy and sky calculations, interactive map with weather, pollen and traffic overlays, shareable weather cards for current/today/hourly/weekly, and multi-language voice assistant with translation support.",
        images: [],
      },
    ],
    subscriptionTiers: [],
  },

  {
    id: "hyelearner",
    name: "Hyelearner",
    icon: "/assets/icons/hyelearner.png",
    category: "Education",
    tags: ["Learning", "Exam Prep", "AI"],
    description:
      "Hyelearner Foundation is a complete AI-powered exam-preparation and learning platform built for students worldwide. Work through 182 structured lessons and a question bank of over 121 subject modules spanning 46 subjects — from Mathematics, Physics, Chemistry and Biology to English, Economics, Literature, Government, languages and beyond. Practise with CBT-style questions and topic-focused drills, sit timed mock exams across four subjects at a time, and get scored results with answer reviews and explanations. HyeTutor, your AI study companion, provides daily missions, chat tutoring, weakness analysis, study-plan assistance and Daily Tutor sessions. Track mastery, streaks, XP, levels, badges and leaderboards; visualise study activity on a heatmap; build a Mistake Book with AI explanations and a Revision Planner to turn mistakes into progress. Explore course and university finders, cut-off trackers and admission checks, and reference a dictionary, formula explorer and periodic table. Study with friends through direct and group messaging, activity feeds, challenges and live quiz duels. Parents can link to their student and view progress through a read-only dashboard, and everything stays available offline with automatic sync.",
    shortDescription:
      "AI-powered exam prep — 182 lessons, 46 subjects, CBT practice, mock exams, HyeTutor, duels, parent dashboard and offline study.",
    version: "1.0.2",
    size: "10 MB",
    lastUpdated: "2026-11-21",
    isNew: false,
    isUpdated: true,
    androidCompatibility: "Android 7+",
    permissions: [
      "Notifications",
      "Storage",
    ],
    apkUrl: "https://drive.google.com/file/d/1oOCa5-iy7TWQXXtso3kOeRePVUSU77h6/view?usp=drivesdk",
    webAppUrl: "https://hyelearner-foundation.vercel.app",
    screenshots: [
      "/assets/screenshots/hyelearner/1.jpg",
      "/assets/screenshots/hyelearner/2.jpg",
      "/assets/screenshots/hyelearner/3.jpg",
      "/assets/screenshots/hyelearner/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-07-26",
        notes: "Added comprehension and diagram support in practice.",
        images: [],
      },
      {
        version: "v1.0.2",
        date: "2026-11-21",
        notes:
          "Expanded into a full learning and exam-preparation platform. Added 182 lessons and a question bank across 46 subjects with CBT practice, topic mode, timed mock exams across four subjects, answer review and explanations. Added HyeTutor AI study assistant with missions, chat, daily tutor, weakness analysis, study-plan generation, reflection flow, weekly momentum and AI usage tracking. Added mastery tracking, heatmap, XP, levels, badges, leaderboards, analytics with PDF export and weekly momentum. Added Mistake Book with AI explanations and export, Revision Planner, bookmarks and study plans with exam countdowns and readiness estimates. Added Course Finder, Cut-off Tracker, university lookup, admission checks, dictionary, formula explorer and periodic table. Added social learning with friends, direct and group messaging, activity feeds, challenges, duel invites and live quiz duels. Added parent linking with read-only progress dashboard, subscription management, referrals, notifications and feedback/contributions. Added offline mode with local persistence, pending-change sync and installable PWA experience.",
        images: [],
      },
    ],
    subscriptionTiers: [
      {
        id: "hyelearner-foundation",
        name: "Foundation",
        price: 150000,
        currency: "NGN",
        interval: "monthly",
        description:
          "Full access to all features and content, including AI explanations, duel friends, and progress tracking.",
        features: [
          "30,000+ practice questions",
          "AI-powered explanations",
          "Duel friends mode",
          "Progress tracking",
          "Weakness detection & drills",
        ],
        highlighted: true,
        paystackPlanCode: "PLN_xk4b9fvss0z9mbf",
      },
    ],
  },

  {
    id: "discypln",
    name: "Discypln",
    icon: "/assets/icons/discypln.png",
    category: "Productivity",
    tags: ["Personal", "Tasks", "Journal"],
    description:
      "Discypln is your all-in-one discipline and productivity workspace — plan the day, execute with focus, capture what you learn, reflect, and review your progress in one loop. Track daily habits, weekly routines and one-time tasks with subtasks, categories, labels, difficulty, estimated duration and scheduled times. Start a Pomodoro focus session tied to a task, pause and resume at will, and let every session count toward your focus statistics. Write rich notes with headings, links, code blocks, images, audio and attachments — plus voice-to-text input, OCR to pull text from images, translation, fuzzy search, favourites and archive. Keep a reflection journal with moods, tags, templates, media and audio, and watch your mood patterns emerge over time. The dashboard and stats screens turn all of it into a discipline score, streaks, commitment rate, focus minutes, task completion, weekly breakdowns, habit tracking and mood analytics — with report exports. Deleted notes, tasks and journal entries go to Trash for restore or bulk emptying, and scheduled push reminders keep you on track with 30-minute warnings, task activation and an end-of-day missed-task sweep.",
    shortDescription:
      "Plan, focus and reflect — tasks, Pomodoro, notes with OCR and voice, journal, analytics, trash recovery and reminders.",
    version: "1.0.2",
    size: "3 MB",
    lastUpdated: "2026-11-21",
    isNew: false,
    isUpdated: true,
    androidCompatibility: "Android 7+",
    permissions: [
      "Notifications",
      "Microphone",
      "Storage",
    ],
    apkUrl: "https://drive.google.com/file/d/1vkaLnXCskjtlwt-LHfgwQd_asZAZpmmc/view?usp=drivesdk",
    webAppUrl: "https://discypln.vercel.app",
    screenshots: [
      "/assets/screenshots/discypln/1.jpg",
      "/assets/screenshots/discypln/2.jpg",
      "/assets/screenshots/discypln/3.jpg",
      "/assets/screenshots/discypln/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-08-06",
        notes: "UI and UX redesign, bug fixes.",
        images: [],
      },
      {
        version: "v1.0.2",
        date: "2026-11-21",
        notes:
          "Expanded into a full discipline workspace. Added daily, weekly and one-time tasks with subtasks, categories, labels, difficulty, estimated duration and scheduling, plus task history, analytics, activation and missed-task tracking. Added Pomodoro focus timer with focus/break cycles, pause/resume/reset and session logging. Added rich notes with formatting, headings, links, code blocks, Markdown and PDF export, categories, favourites, archive, bulk actions and backup import/export. Added note attachments and media, voice-to-text, OCR image capture, translation and fuzzy search. Added journal with moods, tags, templates, audio recording, media attachments, search and mood analytics. Added discipline score, streaks, commitment rate, focus minutes, weekly breakdown, habit tracker, task and journal analytics, and report export. Added Trash with grouped restore and bulk empty, scheduled push notifications (T-30 reminder, activation, missed-task sweep) and installable PWA experience.",
        images: [],
      },
    ],
    subscriptionTiers: [],
  },

  {
    id: "hyezen",
    name: "Hyezen",
    icon: "/assets/icons/hyezen.svg",
    category: "AI",
    tags: ["Voice", "Generation", "Cloning"],
    description:
      "Hyezen is a complete text-to-speech and voice design studio. Turn any text into natural, expressive audio with control over voice, narration style, speed, pitch and delivery — then go far beyond the basics. Choose from four voice families (Realistic, Fair, XTTS and Robotic), apply one of ten narration modes from Assistant and News to Story, Documentary, Whisper, Dramatic and Fast Talker, and let built-in expressive processing handle CAPS emphasis, fillers, elongated words, emotion detection and question cues automatically. Translate text on the fly into your target language before generating. Save clips to your personal library, build reusable presets, and run batch generations in one go. Experiment freely in Lab, where every generation reports its voice, language, emotion, rate, pitch and processing details. Produce full multi-character scripts in Studio — label each speaker, assign and preview voices for your cast, generate every scene, and export the finished project as a ZIP. You can also record audio and clone a voice to generate speech in it.",
    shortDescription:
      "Text-to-speech and voice design studio — expressive voices, 10 narration modes, translation, Studio scripts and voice cloning.",
    version: "1.0.2",
    size: "6 MB",
    lastUpdated: "2026-11-21",
    isNew: false,
    isUpdated: true,
    androidCompatibility: "Android 7+",
    permissions: [
      "Microphone",
      "Storage",
    ],
    apkUrl: "",
    webAppUrl: "https://hyezen.vercel.app",
    screenshots: [
      "/assets/screenshots/hyezen/1.jpg",
      "/assets/screenshots/hyezen/2.jpg",
      "/assets/screenshots/hyezen/3.jpg",
      "/assets/screenshots/hyezen/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-07-16",
        notes: "Implemented more realistic voice features Batch I.",
        images: [],
      },
      {
        version: "v1.0.2",
        date: "2026-11-21",
        notes:
          "Expanded into a full voice design and production studio. Added four voice families (Realistic, Fair, XTTS, Robotic) with preview, and 10 narration modes (Anime Narrator, Assistant, News, Story, Education, Documentary, Character, Whisper, Dramatic, Fast Talker, Conversation). Added expressive text processing — CAPS emphasis, fillers, elongation, emotion detection, question cues, pronunciation dictionary and custom word substitutions — plus a segmented V2 engine for long text. Added translation with target-language selection. Added saved audio library with playback, rename, download and delete, reusable presets, and batch generation with cancellation. Added browser recording and voice cloning. Added Lab for experimentation with session results and metadata. Added Studio for multi-speaker scripts with cast management, voice previews, per-character settings, project save/open and ZIP export.",
        images: [],
      },
    ],
    subscriptionTiers: [],
  },

{
    id: "hyecode",
    name: "HyecodeEditor",
    icon: "/assets/icons/hyecode.png",
    category: "Development",
    tags: ["Editor", "Code", "Tools"],
    description:
      "Hyecode is a mobile-first code editor built for Android — seamless mobile coding wherever you are. Open or create projects on your phone, browse folders, edit files across multiple tabs, and use Monaco-powered editing with language-aware highlighting, IntelliSense and bracket colourisation. Search and replace across your whole project, format files on demand, and keep unsaved work safe with automatic recovery snapshots. Spot problems early with a Problems panel that aggregates editor markers, HTML and CSS checks, and runtime issues alongside a live console. Preview HTML pages and inspect output without leaving the app. Hyecode's standout feature is hybrid AI: run a local GGUF model entirely on-device for private, offline assistance, or connect your own cloud AI provider — OpenRouter, OpenAI, Gemini, Groq, Anthropic or a custom endpoint — using your own API key. AI Fix proposes complete corrected files, staged for your review before anything is inserted. Pull an existing project straight from GitHub into your workspace, browse repositories and download as ZIP. Browse 18+ project templates spanning React, Express, FastAPI, Capacitor, Docker, Nginx, TypeScript, ESLint, Prettier, Vercel, Netlify and CI/CD configs. Offline Help keeps syntax references, snippets and starter examples on your device — even without a model or connection.",
    shortDescription:
      "Seamless mobile coding — Monaco editor, local and cloud AI, GitHub import, templates and offline help on Android.",
    version: "1.0.2",
    size: "3 MB",
    lastUpdated: "2026-11-21",
    isNew: false,
    isUpdated: true,
    androidCompatibility: "Android 10+",
    permissions: [
      "Storage",
      "Internet",
    ],
    apkUrl: "https://github.com/hyesent/hyecode-/releases",
    webAppUrl: "https://hyecode.vercel.app",
    screenshots: [
      "/assets/screenshots/hyecode/1.jpg",
      "/assets/screenshots/hyecode/2.jpg",
      "/assets/screenshots/hyecode/3.jpg",
      "/assets/screenshots/hyecode/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-08-06",
        notes: "Collapsible file tree.",
        images: [],
      },
      {
        version: "v1.0.2",
        date: "2026-11-21",
        notes:
          "Expanded into a full mobile coding workspace. Added Monaco-powered editor with language-aware models, IntelliSense, bracket colourisation, editor tabs, workspace restoration, unsaved-change tracking and Ctrl/Cmd+S save. Added file and project management with Open Folder, Open Path, create/rename, file explorer with filtering, project-wide search and replace, file and folder import, and ZIP handling. Added command palette with Problems, Console, Explorer, Format, HTML preview and workspace commands. Added Problems panel combining editor markers, HTML and CSS checks, and runtime errors, plus a filterable console. Added HTML preview with live console integration. Added hybrid AI: on-device GGUF local model with download, checksum verification, load/unload lifecycle and offline chat, and cloud AI with OpenRouter, OpenAI, Gemini, Groq, Anthropic and custom providers. Added AI Fix with complete-file proposals and review-before-insert. Added GitHub connection via personal access token with repository listing and ZIP download. Added 18+ project templates and offline Help library with syntax references, snippets and starter examples. Added recovery snapshots and PWA install support.",
        images: [],
      },
    ],
    subscriptionTiers: [],
  },

  {
    id: "hye-terminal",
    name: "Hye Terminal",
    icon: "/assets/icons/hyeterminal.png",
    category: "Development",
    tags: ["Terminal", "Git", "Tools"],
    description:
      "Hye Terminal is a real development terminal for Android — not a remote console and not a toy prompt. Run shell commands directly on your device, then initialize an optional embedded Linux workspace to unlock the tools Android leaves out: Git, Node.js, npm, Python, Bash and the full Linux package manager. Create and switch between projects, import folders straight from your phone's storage, and keep everything in a private on-device workspace. Work through version control with local Git identity configuration, install packages, spin up local dev servers, and move your project into Hye Code Editor when you're ready to write. Built-in help, on-screen shortcuts, four terminal themes and a keyboard-friendly editing model make command-line work practical on a phone — whether you're committing a first repo or running a full Node server from your pocket.",
    shortDescription:
      "A real developer terminal for Android — local shell, embedded Linux, Git, Node.js, npm, Python and project workspaces.",
    version: "1.0.2",
    size: "5 MB",
    lastUpdated: "2026-11-21",
    isNew: false,
    isUpdated: true,
    androidCompatibility: "Android 10+",
    permissions: [
      "Storage",
      "Internet",
      "Notifications",
    ],
    apkUrl: "https://drive.google.com/file/d/1yTfuDH2M_ThaEzRZVafPYTrJuQBPAwqu/view?usp=drivesdk",
    webAppUrl: "https://hye-terminal.vercel.app",
    screenshots: [
      "/assets/screenshots/hye-terminal/1.jpg",
      "/assets/screenshots/hye-terminal/2.jpg",
      "/assets/screenshots/hye-terminal/3.jpg",
      "/assets/screenshots/hye-terminal/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-08-06",
        notes: "Added Git integration and identity management.",
        images: [],
      },
      {
        version: "v1.0.2",
        date: "2026-11-21",
        notes:
          "Added embedded Linux userspace with package manager (install Git, Node.js, npm, Python and more), runtime status and diagnostics. Added project creation templates (React, Vue, Vanilla, Express, Next.js), folder import from phone storage, private per-app workspace, local Git identity configuration (.hyeconfig), four terminal themes, built-in help guide, on-screen shortcut menu and keyboard shortcuts (Esc, Ctrl+C/L/U, arrow history, Tab completion). Added HYE ecosystem links to Hye Code Editor and Hye Extensions, plus direct APK update link.",
        images: [],
      },
    ],
    subscriptionTiers: [],
  },

  {
    id: "hyedebugger",
    name: "Hye Debugger",
    icon: "/assets/icons/hyedebugger.svg",
    category: "Development",
    tags: ["Debugging", "AI", "Tools"],
    description:
      "Hye Debugger is a powerful debugging tool designed for developers who want to identify and fix issues in their code efficiently.",
    shortDescription:
      "A powerful debugging tool for efficient code issue identification and resolution.",
    version: "1.0.1",
    size: "3 MB",
    lastUpdated: "2026-06-22",
    isNew: false,
    isUpdated: true,
    androidCompatibility: "Android 10+",
    permissions: [
      "Storage",
      "Internet",
    ],
    apkUrl: "",
    webAppUrl: "https://hye-debugger.vercel.app",
    screenshots: [
      "/assets/screenshots/hye-debugger/1.jpg",
      "/assets/screenshots/hye-debugger/2.jpg",
      "/assets/screenshots/hye-debugger/3.jpg",
      "/assets/screenshots/hye-debugger/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-06-22",
        notes: "Added AI features.",
        images: [],
      },
    ],
    subscriptionTiers: [],
  },

  {
    id: "hyearcade",
    name: "Hye Arcade",
    icon: "/assets/icons/hyeArcade.svg",
    category: "Games",
    tags: ["Board Games", "Cards", "Multiplayer"],
    description:
      "Hye Arcade is a mobile-first collection of 32 board games, card games, word games and puzzles in one app. Play solo, take on bots with distinct personalities, pass the phone between friends on the same device, or play together over your local network and online rooms with room codes, lobbies, chat and emoji reactions. The catalogue spans strategy and board classics — Chess, Checkers, Drafts, Backgammon, Othello, Gomoku, Connect Four, Ludo, Snake & Ladder, Monopoly, Monopoly Deal, Pirate Go, Ayo, Dominoes, Battleship and Tic-Tac-Toe — alongside card and tile favourites like UNO, Whot, Crazy Eights, Hearts, Solitaire, Mahjong, Mahjong Solitaire and Vita Mahjong, and word and puzzle games including Scrabble, Scramble, Hangman, Treasure Hunt, 2048, Minesweeper, Sudoku and Memory Match. Build a player profile with XP, levels, titles, achievements, per-game stats, win streaks and match history, and back it up or move it between devices as a file. Every game includes an in-app How to Play guide, with sound effects, master volume and touch-tuned boards built for phones.",
    shortDescription:
      "32 board, card, word and puzzle games — solo, bots, pass-and-play, LAN and online multiplayer with profiles and progression.",
    version: "1.0.0",
    size: "",
    lastUpdated: "2026-11-21",
    isNew: true,
    isUpdated: false,
    androidCompatibility: "Android 10+",
    permissions: [
      "Wi-Fi",
      "Multicast",
      "Vibration",
      "Storage",
    ],
    apkUrl: "",
    webAppUrl: "",
    screenshots: [
      "/assets/screenshots/hyearcade/1.jpg",
      "/assets/screenshots/hyearcade/2.jpg",
      "/assets/screenshots/hyearcade/3.jpg",
      "/assets/screenshots/hyearcade/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.0",
        date: "2026-11-21",
        notes:
          "Initial release — 32 games across board, card, word and puzzle genres. Local play with humans and personality-driven bots, same-device pass-and-play, LAN multiplayer with room discovery and reconnect, and online rooms with public listing and room codes. Hidden-information games use private player views. Lobby with seats, bot configuration, board and mode selection, How to Play guides, chat, preset messages and emoji reactions. Player profiles with XP, levels, titles, achievements, per-game stats, best win streak, match history and JSON backup export/import. Sound effects with master volume, touch-tuned responsive boards and Android system-bar integration.",
        images: [],
      },
    ],
    subscriptionTiers: [],
  },

  {
    id: "devslibrary",
    name: "DevsLibrary",
    icon: "/assets/icons/devsLibrary.svg",
    category: "Development",
    tags: ["Learning", "Books", "Practice"],
    description:
      "DevsLibrary is a self-contained software learning library — a library for beginners and masters. Browse 32 subject-specific books and over 2,000 lessons spanning everything from first principles to advanced reference material, then put what you learn into practice in Devs Lab, a set of 13 interactive coding workspaces. Write and run HTML, CSS, SVG, JavaScript, React/JSX, TypeScript, SQL, Python and Tailwind directly on your device, explore HTTP and Web APIs against an offline mock API, write and run tests, experiment with cryptography, and work through data structures and algorithms. Save drafts, keep named snippets, and revisit your execution history. Reading state, favourites, bookmarks, notes and highlights are all kept so you can resume exactly where you stopped — no account or connection required.",
    shortDescription:
      "A library for beginners and masters — 32 books, 2,000+ lessons and 13 hands-on coding workspaces.",
    version: "1.0.0",
    size: "",
    lastUpdated: "2026-11-21",
    isNew: true,
    isUpdated: false,
    androidCompatibility: "Android 5.1+",
    permissions: [
      "Storage",
    ],
    apkUrl: "",
    webAppUrl: "",
    screenshots: [
      "/assets/screenshots/devslibrary/1.jpg",
      "/assets/screenshots/devslibrary/2.jpg",
      "/assets/screenshots/devslibrary/3.jpg",
      "/assets/screenshots/devslibrary/4.jpg",
    ],
    changelog: [
      {
        version: "v1.0.0",
        date: "2026-11-21",
        notes:
          "Initial release — 32 books, 2,000+ lessons, Devs Lab with 13 workspaces, local search, personal library and saved code.",
        images: [],
      },
    ],
    subscriptionTiers: [],
  },
];

// ==================== COMING SOON ====================

export const comingSoon = [
  {
    id: "hyeshot",
    name: "HyeShot",
    icon: "/assets/icons/hyeshot.svg",
    description:
      "Powerful video editor with voice sync, voice over, background swapping, noise reduction, and caption generation.",
    category: "Productivity",
  },
  {
    id: "hyeFVS",
    name: "HyeFVS",
    icon: "/assets/icons/hyefvs.svg",
    description: "Live call and streaming tool with face and voice swap plugin.",
    category: "Productivity",
  },
  {
    id: "hyelearner-campus",
    name: "HyeLearner Campus",
    icon: "/assets/icons/hyelearner-campus.png",
    description: "Educational platform for campus students.",
    category: "Education",
  },
];

// ==================== DEVELOPER INFO ====================

export const developer = {
  name: "Hyesent",
  bio: "I'm a software developer and product builder focused on creating intelligent, polished digital products. I work with React, Svelte, TypeScript, AI, SaaS, PWAs, backend architecture, payments, analytics, and modern UI/UX. I enjoy turning ambitious ideas into complete, scalable products — from architecture and feature systems to branding and user experience.",
  avatar: "/assets/dev-avatar.jpg",
  socials: {
    github: "https://github.com/hyesent",
    email: "hyacinthmichael36@gmail.com",
    website: "https://hyesent.github.io/hye-links/",
  },
};

// ==================== CATEGORIES ====================

export const categories = [
  "All",
  ...new Set(apps.map((app) => app.category)),
];

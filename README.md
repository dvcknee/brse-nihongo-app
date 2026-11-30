# BrSE Nihongo 18M

Web app for tracking an 18-month Japanese self-study plan (N5 to N2), built for automotive and embedded engineering students preparing for Bridge SE (BrSE) roles.

**Live Demo:** https://dvcknee.github.io/brse-nihongo-app/

## What It Includes

- **4-Phase Roadmap (18 Months):** Tracks target vocabulary, Kanji milestones, core textbooks (Minna no Nihongo, Shin Kanzen Master, Sou Matome), and phase checklists from N5 to N2.
- **2-Hour Daily Schedule & Focus Timer:** Splits daily study into 4 blocks (Morning 30m WaniKani, Noon 20m Podcast/Language Reactor, Evening 30m Bunpro, Evening 40m Satori Reader). Uses a `Date.now()` timestamp timer so switching tabs while studying does not cause clock drift, plus a 7-day consistency chart.
- **5 Core Learning Platforms:** Direct links and personal progress notes for WaniKani, Bunpro, Satori Reader, Language Reactor, and Mazii.
- **IT & Automotive Glossary + Flashcards:** Technical terms for reading specifications (`仕様書`, `設計`, `結合テスト`, `組み込み`, etc.) with search, reading toggle, Japanese (`ja-JP`) Web Speech pronunciation, flashcard review, and custom term entry.
- **Keigo & Horenso Templates:** Copyable Japanese templates for daily progress reports, early deadline risk alerts, and Q&A spec confirmation sheets.
- **Local Backup:** Saves progress in browser `LocalStorage` with JSON export and import so you can back up or move data between devices.

## Tech Stack

- React 18, TypeScript, Vite, Vitest
- Plain CSS with custom variables
- GitHub Actions for automated testing, build, and GitHub Pages deployment

## Local Setup

```bash
npm install
npm run dev
```

## Test and Build

```bash
npm test
npm run build
npm run preview
```

## License

MIT

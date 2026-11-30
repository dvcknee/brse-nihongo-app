# Kakehashi BrSE (架け橋) — 18-Month Japanese Learning Web App

Interactive web application built from an **18-Month Practical Japanese Roadmap (N5 → N2)** tailored for Engineering / Automotive Software students targeting **Bridge SE (BrSE)** roles.

## Features

- **18-Month 4-Phase Roadmap**: Interactive milestone tracker (N5 → N4 → N3 → N2 & IT/Automotive) with month slider, KPI metrics (vocabulary, Kanji, daily hours), core textbooks, and checkable execution playbooks.
- **2-Hour Daily Cockpit & Focus Timer**: Structured daily routine (Morning 30m WaniKani, Noon 20m Podcast/Language Reactor, Evening 30m Bunpro + 40m Satori Reader) with a built-in countdown timer, 7-day consistency bar chart, and streak tracker.
- **5 Curated Platforms (1 Goal = 1 Platform)**: Direct launch cards and personal progress notes for WaniKani, Bunpro, Satori Reader, Language Reactor, and Mazii.
- **IT & Automotive Glossary + Flashcards**: Core spec/engineering terms (`仕様書`, `設計`, `結合テスト`, `組み込み`, etc.) with 3D flashcard mode, Furigana/reading toggle, mastery filter, and custom term creation.
- **Business Japanese (Keigo & Horenso)**: Copy-ready templates for daily progress reports (`進捗報告`), early deadline delay alerts, and BrSE Q&A Spec confirmation sheets.
- **Offline-first Persistence**: Automatically saves all progress and custom vocabulary in browser `LocalStorage`.

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Lucide React** icons
- Custom CSS design system (no external UI framework lock-in)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

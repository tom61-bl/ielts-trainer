# IELTS Trainer · 雅思真题在线

[![CI](https://github.com/tom61-bl/ielts-trainer/actions/workflows/ci.yml/badge.svg)](https://github.com/tom61-bl/ielts-trainer/actions/workflows/ci.yml)
[![Deploy Pages](https://github.com/tom61-bl/ielts-trainer/actions/workflows/pages.yml/badge.svg)](https://github.com/tom61-bl/ielts-trainer/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-18362e.svg)](LICENSE)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

> **Exam-layout IELTS Listening, Reading, Writing & Translation studio — 100% browser-local, zero paywall, static Next.js export.**  
> 按真题卷面排版练习雅思听、读、写、译的开源训练工作台：内置原创模拟卷、题号音频锚点、划词英式发音、四色批注、整句中译与 Markdown 私有卷导入，全部数据留在本地浏览器。

**[Live Demo / 在线体验 → https://tom61-bl.github.io/ielts-trainer/](https://tom61-bl.github.io/ielts-trainer/)**

![IELTS Trainer Preview](docs/assets/preview-home.png)

---

## Highlights / 核心特性

| Module / 模块 | Capabilities / 功能亮点 |
| --- | --- |
| **Listening / 听力** | Bottom transport bar, playback rate control, **question-number audio anchor jump**, auto-grading answer sheet & explanations. |
| **Reading / 阅读** | Split-pane passage & question workspace, full-passage TTS read-aloud, 4-color persistent highlighter, **private Markdown paper import**. |
| **Writing / 写作** | Side-by-side prompt/chart & distraction-free editor, live word count, timer, and built-in model essays. |
| **Translation / 翻译** | Paragraph-by-paragraph Chinese translation toggle, full-paragraph read-aloud, instant word lookup & personal wordbook. |
| **Study Toolkit / 精学工具** | Instant English word lookup (IPA + Chinese meaning + British English TTS preference), sentence translation popup, Light / Dark / Eye-care themes. |
| **Local-First / 本地优先** | Zero paywall, zero backend tracking. Progress (`ielts:progress:<paperId>`), highlights, wordbook, and imported Markdown papers stay in your browser (`localStorage` / `IndexedDB`). |

> **Original Content Notice / 原创声明**: All 3 bundled mock papers (`qingjuan-a1`, `qingjuan-a2`, `qingjuan-g1`) plus the Markdown sample (`remote-work`) are original practice materials with fictional towns, people, and figures—not Cambridge IELTS or official exam copies.

---

## Quick Start / 快速开始

```bash
git clone https://github.com/tom61-bl/ielts-trainer.git
cd ielts-trainer
npm install
npm run dev
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123).

### Verification / 校验与构建

```bash
npm run lint       # ESLint (Next.js + TypeScript)
npm run typecheck  # TypeScript strict check
npm test           # 21 Node native unit & content-integrity tests
npm run build      # Static export to out/
```

*(Optional)* Regenerate sample PDFs, MP3 audio, and JSON datasets with Python (`PyMuPDF`, `edge-tts`, `ffmpeg`):

```bash
npm run samples
```

---

## Architecture / 架构概览

- **Static Export**: Next.js 15 App Router (`output: "export"`) deployed automatically to GitHub Pages via `.github/workflows/pages.yml` with `NEXT_PUBLIC_BASE_PATH` support.
- **Automated Guardrails**: `.github/workflows/ci.yml` enforces `lint` + `typecheck` + `test` + `build` on every push and PR, verifying content-addressed assets, 100% answer-key coverage, writing samples, sentence translations, and `ielts:*` storage contracts.

## Companion Project / 配套项目

- **[tom61-bl/ielts-vault](https://github.com/tom61-bl/ielts-vault)** — Curated IELTS study notes, vocabulary, and preparation knowledge base (雅思备考知识库). Pair it with **IELTS Trainer** for end-to-end exam preparation.

## License

Released under the [MIT License](LICENSE).

<div align="center">

<img src="public/icon.png" alt="AlbArt logo" width="96" height="96" />

# AlbArt <sub>· by Dark Leo</sub>

### Retag your music, beautifully.

**Batch-edit album artwork, artist, album, and more across all your tracks — fast, private, and 100% in your browser.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff5722.svg)](#-license)

</div>

---

## ✨ What is AlbArt?

**AlbArt** is a sleek, privacy-first **album art & metadata studio** that runs entirely in your web browser. Drop in your audio files, edit their tags and cover art — individually or in bulk — and download the retagged files. Your music **never leaves your device**: there's no upload, no server, no account.

> 🔒 **Everything happens locally.** Files are read, edited, and re-encoded in your browser using the File API and WebAssembly-grade tag writers. Nothing is ever sent over the network.

---

## 🚀 Features

- 🎨 **Cover art editing** — drop in a new image and apply it to one track or your entire batch.
- 📝 **Full metadata control** — edit title, artist, album, album artist, year, genre, track / total, disc, composer, and comments.
- ⚡ **Batch mode** — set a field (or cover) once and apply it to every selected track at once.
- 🎯 **Single mode** — fine-tune an individual track when you need surgical precision.
- 📦 **Smart export** — a single file downloads directly; multiple files are zipped automatically.
- 👀 **Wide-format reading** — reads tags from MP3, FLAC, M4A, OGG and more for preview.
- 💾 **MP3 tag writing** — writes clean ID3v2 frames (incl. embedded `APIC` cover art).
- 🛡️ **Private by design** — no uploads, no tracking, no backend. A consent gate keeps it transparent.
- 🌈 **Beautiful UI** — a polished, responsive interface built with Tailwind CSS.

---

## 🖥️ Tech Stack

| Area | Technology |
| --- | --- |
| Framework | [React 19](https://react.dev) |
| Build tool | [Vite 8](https://vite.dev) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Tag reading | [`music-metadata`](https://github.com/Borewit/music-metadata) |
| MP3 tag writing | [`browser-id3-writer`](https://github.com/egoroof/browser-id3-writer) |
| Packaging | [`jszip`](https://stuk.github.io/jszip/) + [`file-saver`](https://github.com/eligrey/FileSaver.js) |

---

## 📂 Project Structure

```
ALART/
├── index.html              # App entry & metadata
├── public/                 # Static assets (icons, favicon)
├── src/
│   ├── App.jsx             # Main app — state, ingest, batch/single, export
│   ├── main.jsx            # React root
│   ├── index.css           # Tailwind + design tokens
│   ├── components/         # UI: Dropzone, Editor, FileCard, Modal, Footer…
│   └── lib/
│       ├── metadata.js     # Read tags + write MP3 ID3v2 tags & cover art
│       ├── download.js     # Single-file & ZIP download helpers
│       └── storage.js      # Consent persistence
├── vite.config.js
└── eslint.config.js
```

---

## 🏁 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) **18+**
- npm (bundled with Node)

### Installation

```bash
# Clone the repository
git clone https://github.com/dlmacro/AlbArt.git
cd AlbArt

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Build a production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## 🎧 How to Use

1. **Drop your audio files** onto the dropzone (or click to browse).
2. **Select the tracks** you want to edit using the checkboxes.
3. Switch between **Batch** and **Single** mode:
   - **Batch** — toggle a field on, type a value, drop a cover, then **Apply** to all selected.
   - **Single** — click a track to edit its tags and art on their own.
4. Click **Export** — one track downloads directly; multiple tracks come back as a ZIP.

> ℹ️ Tag **reading** works across many formats, but tag **writing** currently targets **MP3** (ID3v2). Non-MP3 files are read-only and skipped on export.

---

## 🔐 Privacy

AlbArt is built around a simple promise: **your files stay yours.**

- No file is ever uploaded — all reading, editing, and writing happens in-browser.
- No analytics, no trackers, no third-party calls during editing.
- A consent gate and clear Terms / Privacy pages keep everything transparent.

---

## 🤝 Contributing

Contributions, ideas, and bug reports are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-thing`)
3. Commit your changes
4. Open a pull request

---

## 📜 License

This project is released under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<div align="center">

Made with ❤️ and 🎵 by **Dark Leo**

If AlbArt helped you, consider ⭐ starring the repo!

</div>

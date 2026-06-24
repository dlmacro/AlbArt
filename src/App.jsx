import { useMemo, useState } from "react";
import { Dropzone } from "./components/Dropzone";
import { FileCard } from "./components/FileCard";
import { Editor } from "./components/Editor";
import { Footer } from "./components/Footer";
import { LegalPage } from "./components/Legal";
import { DonateModal } from "./components/DonateModal";
import { ConsentGate } from "./components/ConsentGate";
import {
  IconDownload,
  IconSpinner,
  IconCheck,
  IconWarn,
} from "./components/Icons";
import {
  readTags,
  fileToU8,
  isMp3,
  u8ToDataUrl,
  writeMp3Tags,
} from "./lib/metadata";
import { downloadBlob, downloadZip, uniqueName } from "./lib/download";
import { hasConsent, setConsent } from "./lib/storage";

let idSeq = 0;

const emptyBatchValues = {
  artist: "",
  album: "",
  albumArtist: "",
  year: "",
  genre: "",
  trackTotal: "",
  disc: "",
  composer: "",
  comment: "",
};
const emptyBatchEnabled = Object.fromEntries(
  Object.keys(emptyBatchValues).map((k) => [k, false])
);

export default function App() {
  const [files, setFiles] = useState([]);
  const [focusedId, setFocusedId] = useState(null);
  const [mode, setMode] = useState("batch");
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState(null);

  const [batchValues, setBatchValues] = useState(emptyBatchValues);
  const [batchEnabled, setBatchEnabled] = useState(emptyBatchEnabled);
  const [batchCover, setBatchCover] = useState(null);
  const [applyBatchCover, setApplyBatchCover] = useState(true);

  // legal / donate / consent overlays
  const [legalPage, setLegalPage] = useState(null); // 'terms' | 'privacy' | null
  const [donateOpen, setDonateOpen] = useState(false);
  const [consented, setConsented] = useState(() => hasConsent());

  const acceptConsent = () => {
    setConsent(true);
    setConsented(true);
  };

  const focused = useMemo(
    () => files.find((f) => f.id === focusedId) || null,
    [files, focusedId]
  );
  const selected = useMemo(() => files.filter((f) => f.selected), [files]);
  const mp3Selected = selected.filter((f) => f.isMp3);

  const flash = (kind, text) => {
    setToast({ kind, text });
    window.clearTimeout(flash._t);
    flash._t = window.setTimeout(() => setToast(null), 3800);
  };

  // ---- ingest -----------------------------------------------------------
  const addFiles = async (incoming) => {
    const items = incoming.map((file) => ({
      id: ++idSeq,
      file,
      name: file.name,
      size: file.size,
      isMp3: isMp3(file),
      selected: true,
      status: "reading",
      original: { durationSec: null },
      tags: {
        title: "",
        artist: "",
        album: "",
        albumArtist: "",
        year: "",
        genre: "",
        track: "",
        trackTotal: "",
        disc: "",
        composer: "",
        comment: "",
        format: "",
      },
      cover: null,
    }));

    setFiles((prev) => [...prev, ...items]);
    setFocusedId((cur) => cur ?? items[0].id);

    for (const item of items) {
      const t = await readTags(item.file);
      setFiles((prev) =>
        prev.map((f) =>
          f.id === item.id
            ? {
                ...f,
                status: t._readError ? "error" : "ready",
                original: t,
                tags: {
                  title: t.title,
                  artist: t.artist,
                  album: t.album,
                  albumArtist: t.albumArtist,
                  year: t.year,
                  genre: t.genre,
                  track: t.track,
                  trackTotal: t.trackTotal,
                  disc: t.disc,
                  composer: t.composer,
                  comment: t.comment,
                  format: t.format || extOf(f.name),
                },
                cover: t.cover
                  ? { u8: t.cover.u8, mime: t.cover.mime, dataUrl: t.cover.dataUrl }
                  : null,
              }
            : f
        )
      );
    }
  };

  // ---- list ops ---------------------------------------------------------
  const removeFile = (id) =>
    setFiles((prev) => {
      const next = prev.filter((f) => f.id !== id);
      if (focusedId === id) setFocusedId(next[0]?.id ?? null);
      return next;
    });

  const clearAll = () => {
    setFiles([]);
    setFocusedId(null);
    setBatchValues(emptyBatchValues);
    setBatchEnabled(emptyBatchEnabled);
    setBatchCover(null);
  };

  const toggleSelect = (id) =>
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, selected: !f.selected } : f))
    );

  const allSelected = files.length > 0 && selected.length === files.length;
  const toggleSelectAll = () =>
    setFiles((prev) => prev.map((f) => ({ ...f, selected: !allSelected })));

  const focus = (id) => {
    setFocusedId(id);
    setMode("single");
  };

  // ---- single edit ------------------------------------------------------
  const updateFocused = (patch) =>
    setFiles((prev) =>
      prev.map((f) =>
        f.id === focusedId ? { ...f, tags: { ...f.tags, ...patch } } : f
      )
    );

  const setFocusedCover = async (imgFile) => {
    const cover = await imageFileToCover(imgFile);
    setFiles((prev) =>
      prev.map((f) => (f.id === focusedId ? { ...f, cover } : f))
    );
  };
  const clearFocusedCover = () =>
    setFiles((prev) =>
      prev.map((f) => (f.id === focusedId ? { ...f, cover: null } : f))
    );

  // ---- batch ------------------------------------------------------------
  const setBatchValue = (k, v) => {
    setBatchValues((s) => ({ ...s, [k]: v }));
    setBatchEnabled((s) => (s[k] ? s : { ...s, [k]: true }));
  };
  const toggleBatchField = (k) =>
    setBatchEnabled((s) => ({ ...s, [k]: !s[k] }));

  const setBatchCoverFile = async (imgFile) => {
    setBatchCover(await imageFileToCover(imgFile));
    setApplyBatchCover(true);
  };

  const applyBatch = () => {
    const patch = {};
    for (const k of Object.keys(batchEnabled)) {
      if (batchEnabled[k]) patch[k] = batchValues[k];
    }
    const useCover = applyBatchCover && batchCover;
    setFiles((prev) =>
      prev.map((f) =>
        f.selected
          ? {
              ...f,
              tags: { ...f.tags, ...patch },
              cover: useCover ? { ...batchCover } : f.cover,
            }
          : f
      )
    );
    flash(
      "ok",
      `Applied to ${selected.length} ${selected.length === 1 ? "track" : "tracks"}`
    );
  };

  // ---- export -----------------------------------------------------------
  const exportFiles = async (targets) => {
    const mp3s = targets.filter((f) => f.isMp3);
    if (mp3s.length === 0) {
      flash("warn", "No MP3 files to export (tag writing supports MP3).");
      return;
    }
    setExporting(true);
    try {
      const used = new Set();
      const entries = [];
      for (const item of mp3s) {
        const buf = await item.file.arrayBuffer();
        const blob = writeMp3Tags(buf, item.tags, item.cover?.u8 || null);
        const name = uniqueName(ensureMp3(item.name), used);
        entries.push({ filename: name, blob, id: item.id });
      }

      if (entries.length === 1) {
        downloadBlob(entries[0].blob, entries[0].filename);
      } else {
        await downloadZip(entries, "ALArt-tagged.zip");
      }

      const doneIds = new Set(entries.map((e) => e.id));
      setFiles((prev) =>
        prev.map((f) => (doneIds.has(f.id) ? { ...f, status: "done" } : f))
      );

      const skipped = targets.length - mp3s.length;
      flash(
        "ok",
        `Exported ${entries.length} ${entries.length === 1 ? "file" : "files"}${
          skipped ? ` · ${skipped} non-MP3 skipped` : ""
        }`
      );
    } catch (err) {
      console.error(err);
      flash("warn", "Export failed — see console for details.");
    } finally {
      setExporting(false);
    }
  };

  const hasFiles = files.length > 0;

  return (
    <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col px-4 py-6 sm:px-8">
      {/* Body */}
      {!hasFiles ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-8 py-10">
          {/* Brand */}
          <div className="flex flex-col items-center gap-3">
            <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-3xl border border-ink-300/20 bg-white p-2 shadow-[var(--shadow-soft)]">
              <img
                src="/icon.png"
                alt="AlbArt logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="text-center">
              <h1 className="text-[22px] font-extrabold leading-none tracking-tight text-ink-900">
                AlbArt<span className="text-brand-500">.</span>
                <span className="ml-1.5 align-middle text-[13px] font-semibold text-ink-300">
                  By Dark Leo
                </span>
              </h1>
              <p className="mt-1.5 text-[12px] text-ink-500">
                Album art &amp; metadata studio
              </p>
            </div>
          </div>

          <div className="text-center">
            <h2 className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-[34px] font-black leading-tight tracking-tight text-transparent sm:text-[42px]">
              Retag your music, beautifully.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-ink-500">
              Batch-edit album artwork, artist, album and more across all your
              tracks — fast, private, and right in your browser.
            </p>
          </div>
          <Dropzone onAdd={addFiles} />
        </div>
      ) : (
        <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]">
          {/* Left: list */}
          <section className="flex min-h-0 flex-col">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2.5 text-[13px] font-semibold text-ink-700">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                  className="h-4 w-4 accent-brand-500"
                />
                {selected.length} of {files.length} selected
                {files.filter((f) => !f.isMp3).length > 0 && (
                  <span className="font-normal text-ink-300">
                    · {files.filter((f) => !f.isMp3).length} read-only
                  </span>
                )}
              </label>
              <div className="flex items-center gap-2">
                <button
                  onClick={clearAll}
                  className="rounded-xl px-3 py-2 text-[13px] font-semibold text-ink-500 transition hover:bg-brand-50 hover:text-brand-600"
                >
                  Clear all
                </button>
                <button
                  disabled={exporting || mp3Selected.length === 0}
                  onClick={() => exportFiles(selected)}
                  className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-[13px] font-semibold text-white shadow-[var(--shadow-soft)] transition
                    hover:bg-brand-700 active:scale-[.99]
                    disabled:cursor-not-allowed disabled:bg-ink-300/50 disabled:shadow-none"
                >
                  {exporting ? (
                    <IconSpinner className="text-base" />
                  ) : (
                    <IconDownload className="text-base" />
                  )}
                  Export {mp3Selected.length || ""}
                </button>
              </div>
            </div>

            <div className="no-scrollbar -mr-1 flex-1 space-y-2 overflow-y-auto pr-1">
              {files.map((item) => (
                <FileCard
                  key={item.id}
                  item={item}
                  focused={item.id === focusedId}
                  onFocus={focus}
                  onToggleSelect={toggleSelect}
                  onRemove={removeFile}
                />
              ))}
            </div>

            <div className="mt-3">
              <Dropzone onAdd={addFiles} compact />
            </div>
          </section>

          {/* Right: editor */}
          <aside className="flex min-h-0 flex-col rounded-3xl border border-ink-300/20 bg-white/70 p-5 shadow-[var(--shadow-soft)] glass">
            <Editor
              mode={mode}
              setMode={setMode}
              selectedCount={selected.length}
              batchValues={batchValues}
              batchEnabled={batchEnabled}
              setBatchValue={setBatchValue}
              toggleBatchField={toggleBatchField}
              batchCover={batchCover}
              onBatchCover={setBatchCoverFile}
              onBatchCoverClear={() => setBatchCover(null)}
              applyBatchCover={applyBatchCover}
              setApplyBatchCover={setApplyBatchCover}
              onApplyBatch={applyBatch}
              focused={focused}
              onUpdateFocused={updateFocused}
              onFocusedCover={setFocusedCover}
              onFocusedCoverClear={clearFocusedCover}
            />
          </aside>
        </div>
      )}

      <Footer onOpenLegal={setLegalPage} onDonate={() => setDonateOpen(true)} />

      {/* Overlays */}
      <LegalPage page={legalPage} onClose={() => setLegalPage(null)} />
      <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} />
      <ConsentGate
        open={!consented}
        onAccept={acceptConsent}
        onOpenLegal={setLegalPage}
      />

      {/* Toast */}
      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
          <div
            className={`animate-rise pointer-events-auto flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[13px] font-semibold shadow-[var(--shadow-lift)] ${
              toast.kind === "ok"
                ? "bg-ink-900 text-white"
                : "bg-amber-500 text-white"
            }`}
          >
            {toast.kind === "ok" ? (
              <IconCheck className="text-base" />
            ) : (
              <IconWarn className="text-base" />
            )}
            {toast.text}
          </div>
        </div>
      )}
    </div>
  );
}

// ---- helpers ------------------------------------------------------------
async function imageFileToCover(file) {
  const u8 = await fileToU8(file);
  const mime = file.type || "image/jpeg";
  return { u8, mime, dataUrl: u8ToDataUrl(u8, mime) };
}

function ensureMp3(name) {
  return /\.mp3$/i.test(name) ? name : name.replace(/\.[^.]+$/, "") + ".mp3";
}

function extOf(name) {
  const i = name.lastIndexOf(".");
  return i === -1 ? "" : name.slice(i + 1).toLowerCase();
}

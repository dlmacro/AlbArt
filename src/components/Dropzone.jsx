import { useRef, useState } from "react";
import { IconUpload, IconDisc } from "./Icons";

const AUDIO_RX = /\.(mp3|flac|m4a|aac|wav|ogg|opus|wma|aiff?)$/i;

export function Dropzone({ onAdd, compact = false }) {
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);

  const pick = (list) => {
    const files = [...list].filter(
      (f) => AUDIO_RX.test(f.name) || f.type.startsWith("audio/")
    );
    if (files.length) onAdd(files);
  };

  if (compact) {
    return (
      <>
        <button
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            pick(e.dataTransfer.files);
          }}
          className={`flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-4 text-[13px] font-semibold transition
            ${over
              ? "border-brand-400 bg-brand-50 text-brand-700"
              : "border-ink-300/40 text-ink-500 hover:border-brand-300 hover:bg-brand-50/60 hover:text-brand-600"}`}
        >
          <IconUpload className="text-lg" /> Drop more files or browse
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="audio/*,.mp3,.flac,.m4a,.aac,.wav,.ogg,.opus"
          multiple
          className="hidden"
          onChange={(e) => {
            pick(e.target.files);
            e.target.value = "";
          }}
        />
      </>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl animate-rise">
      <button
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          pick(e.dataTransfer.files);
        }}
        className={`group relative grid w-full place-items-center overflow-hidden rounded-[28px] border-2 border-dashed px-8 py-20 transition
          ${over
            ? "border-brand-400 bg-brand-50"
            : "border-brand-200 bg-white/70 hover:border-brand-300 hover:bg-brand-50/50"}`}
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-100/60 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-brand-200/40 blur-2xl" />

        <div className="relative flex flex-col items-center gap-5 text-center">
          <div
            className={`grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-brand-500 to-brand-600 text-3xl text-white shadow-[var(--shadow-lift)] transition-transform duration-500 ${
              over ? "scale-110 -rotate-6" : "group-hover:scale-105 group-hover:-rotate-3"
            }`}
          >
            <IconDisc />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-[22px] font-bold tracking-tight text-ink-900">
              Drop your audio files here
            </h2>
            <p className="text-[14px] text-ink-500">
              or <span className="font-semibold text-brand-600">browse</span> to
              select multiple tracks at once
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["MP3", "FLAC", "M4A", "WAV", "OGG"].map((x) => (
              <span
                key={x}
                className="rounded-full border border-ink-300/30 bg-white/70 px-3 py-1 text-[11px] font-semibold text-ink-500"
              >
                {x}
              </span>
            ))}
          </div>
          <p className="max-w-sm text-[11px] leading-relaxed text-ink-300">
            Everything runs locally in your browser — your files never leave your
            device. Tag writing &amp; export supported for MP3.
          </p>
        </div>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="audio/*,.mp3,.flac,.m4a,.aac,.wav,.ogg,.opus"
        multiple
        className="hidden"
        onChange={(e) => {
          pick(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}

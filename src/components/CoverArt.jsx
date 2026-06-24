import { useRef } from "react";
import { IconImage, IconUpload, IconX } from "./Icons";

// Square album-art chooser with drag & drop + click to browse.
export function CoverArt({ dataUrl, onPick, onClear, size = "lg", label = "Album art" }) {
  const inputRef = useRef(null);

  const handleFiles = (files) => {
    const img = [...files].find((f) => f.type.startsWith("image/"));
    if (img) onPick(img);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold uppercase tracking-wide text-ink-500">
          {label}
        </span>
        {dataUrl && onClear && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-[11px] font-medium text-ink-500 transition hover:text-brand-600"
          >
            <IconX className="text-[13px]" /> Remove
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          e.currentTarget.dataset.over = "1";
        }}
        onDragLeave={(e) => delete e.currentTarget.dataset.over}
        onDrop={(e) => {
          e.preventDefault();
          delete e.currentTarget.dataset.over;
          handleFiles(e.dataTransfer.files);
        }}
        className={`group relative grid w-full place-items-center overflow-hidden rounded-2xl border-2 border-dashed transition
          data-[over=1]:border-brand-400 data-[over=1]:bg-brand-50
          ${dataUrl ? "border-transparent" : "border-ink-300/40 bg-white/60 hover:border-brand-300 hover:bg-brand-50/60"}
          ${size === "lg" ? "aspect-square" : "aspect-square"}`}
      >
        {dataUrl ? (
          <>
            <img src={dataUrl} alt="cover" className="h-full w-full object-cover" />
            <div className="absolute inset-0 grid place-items-center bg-ink-900/0 text-white opacity-0 transition group-hover:bg-ink-900/45 group-hover:opacity-100">
              <span className="flex flex-col items-center gap-1 text-[13px] font-medium">
                <IconUpload className="text-xl" /> Replace
              </span>
            </div>
          </>
        ) : (
          <span className="flex flex-col items-center gap-2 px-4 py-8 text-center text-ink-300">
            <IconImage className="text-3xl text-brand-300" />
            <span className="text-[13px] font-medium text-ink-500">
              Drop image or click
            </span>
            <span className="text-[11px]">JPG / PNG · square works best</span>
          </span>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) handleFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}

import { Field } from "./Field";
import { CoverArt } from "./CoverArt";
import { IconWand, IconCheck, IconMusic } from "./Icons";

const BATCH_FIELDS = [
  { key: "artist", label: "Artist", placeholder: "e.g. Daft Punk" },
  { key: "album", label: "Album", placeholder: "e.g. Discovery" },
  { key: "albumArtist", label: "Album artist", placeholder: "e.g. Various Artists" },
  { key: "year", label: "Year", placeholder: "e.g. 2001" },
  { key: "genre", label: "Genre", placeholder: "Comma separated" },
  { key: "trackTotal", label: "Track total", placeholder: "e.g. 14" },
  { key: "disc", label: "Disc", placeholder: "e.g. 1" },
  { key: "composer", label: "Composer", placeholder: "Comma separated" },
  { key: "comment", label: "Comment", placeholder: "Anything to note" },
];

export function Editor({
  mode,
  setMode,
  selectedCount,
  // batch
  batchValues,
  batchEnabled,
  setBatchValue,
  toggleBatchField,
  batchCover,
  onBatchCover,
  onBatchCoverClear,
  applyBatchCover,
  setApplyBatchCover,
  onApplyBatch,
  // single
  focused,
  onUpdateFocused,
  onFocusedCover,
  onFocusedCoverClear,
}) {
  const anyBatchActive =
    Object.values(batchEnabled).some(Boolean) || (applyBatchCover && batchCover);

  return (
    <div className="flex h-full flex-col">
      {/* Segmented control */}
      <div className="mb-4 grid grid-cols-2 gap-1 rounded-2xl bg-brand-50 p-1">
        {[
          { id: "batch", label: `Batch edit` },
          { id: "single", label: "This file" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setMode(t.id)}
            className={`rounded-xl px-3 py-2 text-[13px] font-semibold transition ${
              mode === t.id
                ? "bg-white text-brand-700 shadow-[var(--shadow-soft)]"
                : "text-ink-500 hover:text-brand-600"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto pr-0.5">
        {mode === "batch" ? (
          <div className="space-y-5">
            <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-3">
              <p className="text-[12px] leading-relaxed text-ink-500">
                Set shared details once, then apply them to every selected track.
                Toggle a field on to overwrite it; leave it off to keep each file's
                existing value.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 -mb-1 flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wide text-ink-500">
                  Shared art
                </span>
                <label className="flex items-center gap-2 text-[12px] font-medium text-ink-500">
                  <input
                    type="checkbox"
                    checked={applyBatchCover}
                    onChange={(e) => setApplyBatchCover(e.target.checked)}
                    className="h-3.5 w-3.5 accent-brand-500"
                  />
                  Apply art
                </label>
              </div>
              <div className="col-span-2">
                <CoverArt
                  label=""
                  dataUrl={batchCover?.dataUrl}
                  onPick={onBatchCover}
                  onClear={onBatchCoverClear}
                />
              </div>

              {BATCH_FIELDS.map((f) => (
                <div key={f.key} className={f.key === "comment" ? "col-span-2" : ""}>
                  <Field
                    label={f.label}
                    placeholder={f.placeholder}
                    value={batchValues[f.key]}
                    enabled={batchEnabled[f.key]}
                    onToggle={() => toggleBatchField(f.key)}
                    onChange={(v) => setBatchValue(f.key, v)}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <SingleEditor
            focused={focused}
            onUpdate={onUpdateFocused}
            onCover={onFocusedCover}
            onCoverClear={onFocusedCoverClear}
          />
        )}
      </div>

      {mode === "batch" && (
        <div className="mt-4 border-t border-ink-300/20 pt-4">
          <button
            disabled={!anyBatchActive || selectedCount === 0}
            onClick={onApplyBatch}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-[14px] font-semibold text-white shadow-[var(--shadow-lift)] transition
              hover:bg-brand-700 active:scale-[.99]
              disabled:cursor-not-allowed disabled:bg-ink-300/50 disabled:text-white/80 disabled:shadow-none"
          >
            <IconWand className="text-lg" />
            Apply to {selectedCount} selected {selectedCount === 1 ? "track" : "tracks"}
          </button>
          {selectedCount === 0 && (
            <p className="mt-2 text-center text-[11px] text-ink-300">
              Select tracks in the list to enable batch apply.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function SingleEditor({ focused, onUpdate, onCover, onCoverClear }) {
  if (!focused) {
    return (
      <div className="grid h-full place-items-center py-16 text-center">
        <div className="space-y-3 text-ink-300">
          <IconMusic className="mx-auto text-4xl text-brand-200" />
          <p className="text-[13px]">Select a track to edit its details</p>
        </div>
      </div>
    );
  }

  const t = focused.tags;
  const set = (k) => (v) => onUpdate({ [k]: v });

  return (
    <div className="space-y-4">
      <CoverArt
        label="Cover art"
        dataUrl={focused.cover?.dataUrl}
        onPick={onCover}
        onClear={onCoverClear}
      />
      <Field label="Title" value={t.title} onChange={set("title")} placeholder="Track title" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Artist" value={t.artist} onChange={set("artist")} placeholder="Artist" />
        <Field label="Album" value={t.album} onChange={set("album")} placeholder="Album" />
      </div>
      <Field
        label="Album artist"
        value={t.albumArtist}
        onChange={set("albumArtist")}
        placeholder="Album artist"
      />
      <div className="grid grid-cols-3 gap-3">
        <Field label="Track" value={t.track} onChange={set("track")} placeholder="#" />
        <Field label="of" value={t.trackTotal} onChange={set("trackTotal")} placeholder="total" />
        <Field label="Disc" value={t.disc} onChange={set("disc")} placeholder="#" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Year" value={t.year} onChange={set("year")} placeholder="Year" />
        <Field label="Genre" value={t.genre} onChange={set("genre")} placeholder="Genre" />
      </div>
      <Field label="Composer" value={t.composer} onChange={set("composer")} placeholder="Composer" />
      <Field label="Comment" value={t.comment} onChange={set("comment")} placeholder="Comment" />
      {!focused.isMp3 && (
        <p className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-[12px] text-amber-700">
          <IconCheck className="mt-0.5 shrink-0 text-amber-500" />
          This format is read-only for export. Tag writing is supported for MP3
          files — your edits are saved in the app but won't be written out.
        </p>
      )}
    </div>
  );
}

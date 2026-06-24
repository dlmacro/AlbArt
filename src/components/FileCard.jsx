import { IconMusic, IconCheck, IconSpinner, IconWarn, IconTrash, IconImage } from "./Icons";
import { formatDuration, formatBytes } from "../lib/metadata";

const statusMeta = {
  reading: { icon: IconSpinner, cls: "text-brand-500", label: "Reading" },
  ready: { icon: null, cls: "", label: "" },
  done: { icon: IconCheck, cls: "text-emerald-600", label: "Exported" },
  error: { icon: IconWarn, cls: "text-amber-600", label: "Unreadable" },
};

export function FileCard({ item, focused, onFocus, onToggleSelect, onRemove }) {
  const s = statusMeta[item.status] || statusMeta.ready;
  const StatusIcon = s.icon;
  const cover = item.cover?.dataUrl;

  return (
    <div
      onClick={() => onFocus(item.id)}
      className={`group flex cursor-pointer items-center gap-3 rounded-2xl border p-2.5 pr-3 transition
        ${focused
          ? "border-brand-300 bg-brand-50/70 shadow-[var(--shadow-soft)]"
          : "border-ink-300/25 bg-white/70 hover:border-brand-200 hover:bg-white"}`}
    >
      <label
        className="flex shrink-0 items-center pl-0.5"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="checkbox"
          checked={item.selected}
          onChange={() => onToggleSelect(item.id)}
          className="h-4 w-4 cursor-pointer accent-brand-500 focus:ring-4 focus:ring-brand-100"
        />
      </label>

      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-brand-100 to-brand-200">
        {cover ? (
          <img src={cover} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-brand-400">
            <IconMusic className="text-lg" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-[14px] font-semibold text-ink-900">
            {item.tags.title?.trim() || stripExt(item.name)}
          </p>
          {!item.isMp3 && (
            <span className="shrink-0 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
              read-only
            </span>
          )}
        </div>
        <p className="truncate text-[12px] text-ink-500">
          {item.tags.artist?.trim() || "Unknown artist"}
          {item.tags.album?.trim() ? ` · ${item.tags.album.trim()}` : ""}
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1 text-[11px] text-ink-300">
        <span className="font-mono uppercase">
          {(item.tags.format || extOf(item.name) || "?")}
        </span>
        <span>
          {formatDuration(item.original.durationSec)} · {formatBytes(item.size)}
        </span>
      </div>

      <div className="flex w-6 shrink-0 items-center justify-center">
        {StatusIcon ? (
          <StatusIcon className={`text-lg ${s.cls}`} />
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove(item.id);
            }}
            title="Remove"
            className="text-ink-300 opacity-0 transition hover:text-brand-600 group-hover:opacity-100"
          >
            <IconTrash className="text-lg" />
          </button>
        )}
      </div>
    </div>
  );
}

function stripExt(name) {
  const i = name.lastIndexOf(".");
  return i === -1 ? name : name.slice(0, i);
}
function extOf(name) {
  const i = name.lastIndexOf(".");
  return i === -1 ? "" : name.slice(i + 1);
}

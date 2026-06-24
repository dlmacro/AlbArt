// Reusable labeled input. In batch mode, shows a toggle that enables the field
// for overwriting across selected files.
export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  enabled,
  onToggle,
  hint,
}) {
  const batch = typeof enabled === "boolean";
  const active = !batch || enabled;

  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide text-ink-500">
        {batch && (
          <button
            type="button"
            onClick={onToggle}
            role="switch"
            aria-checked={enabled}
            className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${
              enabled ? "bg-brand-500" : "bg-ink-300/50"
            }`}
          >
            <span
              className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-all ${
                enabled ? "left-3.5" : "left-0.5"
              }`}
            />
          </button>
        )}
        {label}
      </span>
      <input
        type={type}
        value={value}
        disabled={!active}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border bg-white/80 px-3.5 py-2.5 text-[14px] text-ink-900 outline-none transition
          placeholder:text-ink-300
          ${active ? "border-ink-300/40" : "cursor-not-allowed border-ink-300/20 opacity-50"}
          focus:border-brand-400 focus:ring-4 focus:ring-brand-100`}
      />
      {hint && <span className="mt-1 block text-[11px] text-ink-300">{hint}</span>}
    </label>
  );
}

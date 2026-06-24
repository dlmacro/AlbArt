import { useState } from "react";
import { Modal } from "./Modal";
import { IconGift, IconBank, IconHeart, IconCopy, IconCheck } from "./Icons";

const GIFT_EMAIL = "darkleomotion@gmail.com";

const BANK_DETAILS = [
  { label: "Account number", value: "6226860", copy: true },
  { label: "Account name", value: "V. Dhammarathana Thero" },
  { label: "Bank", value: "Bank of Ceylon — Sri Lanka" },
  { label: "Branch", value: "Nikaweratiya Br." },
];

export function DonateModal({ open, onClose }) {
  const [showBank, setShowBank] = useState(false);
  const [copied, setCopied] = useState(null);

  const copy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Support AlbArt"
      subtitle="AlbArt is free and ad-free. If it saved you time, a little support keeps it alive."
    >
      <div className="space-y-3">
        {/* Gift card */}
        <a
          href={`mailto:${GIFT_EMAIL}?subject=${encodeURIComponent(
            "Gift card for AlbArt"
          )}&body=${encodeURIComponent(
            "Hi Dark Leo,\n\nHere is a gift card to support AlbArt:\n\n"
          )}`}
          className="group flex items-center gap-4 rounded-2xl border border-ink-300/20 p-3.5 transition hover:border-brand-300 hover:bg-brand-50/50"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-xl text-white shadow-[var(--shadow-soft)]">
            <IconGift />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] font-bold text-ink-900">
              Send me a gift card
            </span>
            <span className="block truncate text-[12px] text-ink-500">
              Email it to {GIFT_EMAIL}
            </span>
          </span>
          <span className="text-[13px] font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100">
            Open →
          </span>
        </a>

        {/* Bank transfer */}
        <div className="overflow-hidden rounded-2xl border border-ink-300/20">
          <button
            onClick={() => setShowBank((s) => !s)}
            className="flex w-full items-center gap-4 p-3.5 text-left transition hover:bg-brand-50/50"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-ink-300/30 bg-white text-xl text-ink-900 shadow-[var(--shadow-soft)]">
              <IconBank />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-bold text-ink-900">
                Bank transfer
              </span>
              <span className="block text-[12px] text-ink-500">
                Bank of Ceylon, Sri Lanka · direct deposit
              </span>
            </span>
            <span className="text-[13px] font-semibold text-brand-600">
              {showBank ? "Hide" : "Details"}
            </span>
          </button>

          {showBank && (
            <dl className="animate-rise space-y-px border-t border-ink-300/15 bg-brand-50/40 p-2">
              {BANK_DETAILS.map((d) => (
                <div
                  key={d.label}
                  className="flex items-center justify-between gap-3 rounded-xl px-2.5 py-2"
                >
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink-300">
                      {d.label}
                    </dt>
                    <dd className="truncate text-[14px] font-semibold text-ink-900">
                      {d.value}
                    </dd>
                  </div>
                  {d.copy && (
                    <button
                      onClick={() => copy(d.value, d.label)}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg border border-ink-300/30 bg-white px-2.5 py-1.5 text-[12px] font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-600"
                    >
                      {copied === d.label ? (
                        <>
                          <IconCheck className="text-sm text-emerald-600" /> Copied
                        </>
                      ) : (
                        <>
                          <IconCopy className="text-sm" /> Copy
                        </>
                      )}
                    </button>
                  )}
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[12px] text-ink-300">
        Made with <IconHeart className="text-brand-400" /> by Dark Leo
      </p>
    </Modal>
  );
}

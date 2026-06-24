import { useState } from "react";
import { Modal } from "./Modal";
import { IconShield, IconCheck } from "./Icons";

// First-load agreement. Blocks the app until accepted, and doubles as the
// cookie / local-storage notice. Acceptance is remembered in local storage.
export function ConsentGate({ open, onAccept, onOpenLegal }) {
  const [agreed, setAgreed] = useState(false);

  const points = [
    "Everything runs locally — your files never leave this device.",
    "We use local storage only to remember this agreement. No tracking cookies, no analytics.",
    "Tag writing & export is supported for MP3; other formats are read-only.",
  ];

  return (
    <Modal
      open={open}
      dismissable={false}
      size="md"
      footer={
        <div className="space-y-3">
          <label className="flex cursor-pointer items-start gap-3 text-[13px] text-ink-700">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-brand-500"
            />
            <span>
              I have read and agree to the{" "}
              <button
                type="button"
                onClick={() => onOpenLegal("terms")}
                className="font-semibold text-brand-600 hover:underline"
              >
                Terms of Use
              </button>{" "}
              and{" "}
              <button
                type="button"
                onClick={() => onOpenLegal("privacy")}
                className="font-semibold text-brand-600 hover:underline"
              >
                Privacy Policy
              </button>
              , and consent to local storage being used as described.
            </span>
          </label>
          <button
            disabled={!agreed}
            onClick={onAccept}
            className="w-full rounded-xl bg-brand-600 px-4 py-3 text-[14px] font-semibold text-white shadow-[var(--shadow-lift)] transition
              hover:bg-brand-700 active:scale-[.99]
              disabled:cursor-not-allowed disabled:bg-ink-300/50 disabled:text-white/80 disabled:shadow-none"
          >
            Agree &amp; continue
          </button>
        </div>
      }
    >
      <div className="flex flex-col items-center text-center">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 text-2xl text-white shadow-[var(--shadow-soft)]">
          <IconShield />
        </div>
        <h2 className="mt-4 text-[20px] font-extrabold tracking-tight text-ink-900">
          Welcome to AlbArt
        </h2>
        <p className="mt-1.5 max-w-sm text-[13px] text-ink-500">
          A private, in-browser studio for album art & metadata. Before you
          start, a quick note on how it works.
        </p>
      </div>

      <ul className="mt-5 space-y-2.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-[13px] text-ink-700">
            <IconCheck className="mt-0.5 shrink-0 text-base text-brand-500" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

import { IconX } from "./Icons";

const UPDATED = "June 2026";

function Section({ heading, children }) {
  return (
    <section className="space-y-2">
      <h3 className="text-[15px] font-bold text-ink-900">{heading}</h3>
      <div className="space-y-2 text-[14px] leading-relaxed text-ink-700">
        {children}
      </div>
    </section>
  );
}

const TERMS = (
  <>
    <Section heading="1. Acceptance">
      <p>
        AlbArt (“the app”) is a free tool for editing audio metadata and album
        artwork entirely within your browser. By using the app you agree to
        these Terms of Use. If you do not agree, please do not use the app.
      </p>
    </Section>
    <Section heading="2. How it works">
      <p>
        All processing happens locally on your device. Your audio files, images,
        and tag edits are never uploaded to a server — they stay in your browser
        and are discarded when you close or refresh the tab.
      </p>
    </Section>
    <Section heading="3. Acceptable use">
      <p>
        You agree to use the app only with content you own or have the right to
        modify, and in compliance with applicable copyright and other laws. You
        are solely responsible for the files you process and the changes you
        make to them.
      </p>
    </Section>
    <Section heading="4. No warranty">
      <p>
        The app is provided “as is”, without warranty of any kind. Tag writing
        is supported for MP3 files only; other formats are read-only. Always keep
        backups of your original files — we are not responsible for any data loss
        or corrupted output.
      </p>
    </Section>
    <Section heading="5. Limitation of liability">
      <p>
        To the maximum extent permitted by law, the author shall not be liable
        for any damages arising from the use or inability to use the app.
      </p>
    </Section>
    <Section heading="6. Changes">
      <p>
        These terms may be updated from time to time. Continued use of the app
        after changes constitutes acceptance of the revised terms.
      </p>
    </Section>
  </>
);

const PRIVACY = (
  <>
    <Section heading="1. The short version">
      <p>
        AlbArt does not collect, store, or transmit your personal data. There is
        no account, no server upload, and no third-party analytics or
        advertising.
      </p>
    </Section>
    <Section heading="2. Your files">
      <p>
        Audio files and images you open are read directly in your browser using
        local APIs. They are held in memory only for the duration of your
        session and never leave your device.
      </p>
    </Section>
    <Section heading="3. Local storage & cookies">
      <p>
        The app uses your browser’s local storage for one purpose only: to
        remember that you have accepted this agreement so you are not prompted
        again. It does not set advertising or tracking cookies. You can clear
        this at any time from your browser settings.
      </p>
    </Section>
    <Section heading="4. Donations">
      <p>
        If you choose to donate, you will be redirected to a third-party payment
        provider with its own privacy policy. AlbArt does not receive or store
        your payment details.
      </p>
    </Section>
    <Section heading="5. Contact">
      <p>
        Questions about privacy? Reach out at{" "}
        <a
          className="font-semibold text-brand-600 hover:underline"
          href="mailto:darkleomotion@gmail.com"
        >
          darkleomotion@gmail.com
        </a>
        .
      </p>
    </Section>
  </>
);

export function LegalPage({ page, onClose }) {
  if (!page) return null;
  const isTerms = page === "terms";

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-[#fcfbfa]">
      <div className="mx-auto max-w-2xl px-5 py-8 sm:py-12">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center overflow-hidden rounded-2xl border border-ink-300/20 bg-white p-1.5 shadow-[var(--shadow-soft)]">
              <img src="/icon.png" alt="" className="h-full w-full object-contain" />
            </div>
            <span className="text-[15px] font-extrabold tracking-tight text-ink-900">
              AlbArt<span className="text-brand-500">.</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-semibold text-ink-500 transition hover:bg-brand-50 hover:text-brand-600"
          >
            <IconX className="text-base" /> Close
          </button>
        </div>

        <h1 className="text-[28px] font-black tracking-tight text-ink-900">
          {isTerms ? "Terms of Use" : "Privacy Policy"}
        </h1>
        <p className="mt-1 text-[12px] text-ink-300">Last updated {UPDATED}</p>

        <div className="mt-8 space-y-7">{isTerms ? TERMS : PRIVACY}</div>

        <p className="mt-10 border-t border-ink-300/15 pt-6 text-[12px] text-ink-300">
          © 2026 AlbArt · By Dark Leo
        </p>
      </div>
    </div>
  );
}

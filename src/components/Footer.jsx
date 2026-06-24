import { IconHeart } from "./Icons";

export function Footer({ onOpenLegal, onDonate }) {
  return (
    <footer className="mt-8 border-t border-ink-300/15 pt-5">
      <div className="flex flex-col items-center justify-between gap-3 text-[12px] text-ink-500 sm:flex-row">
        <p className="flex items-center gap-1.5">
          © 2026 AlbArt · By Dark Leo
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <button
            onClick={() => onOpenLegal("terms")}
            className="font-medium transition hover:text-brand-600"
          >
            Terms
          </button>
          <button
            onClick={() => onOpenLegal("privacy")}
            className="font-medium transition hover:text-brand-600"
          >
            Privacy
          </button>
          <button
            onClick={onDonate}
            className="flex items-center gap-1.5 font-semibold text-brand-600 transition hover:text-brand-700"
          >
            <IconHeart className="text-sm" /> Donate
          </button>
        </nav>
      </div>
    </footer>
  );
}

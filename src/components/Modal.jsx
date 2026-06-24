import { useEffect } from "react";
import { IconX } from "./Icons";

// Centered modal with backdrop. `dismissable` controls whether clicking the
// backdrop / pressing Esc / showing the close button is allowed (the consent
// gate sets it false so it can't be skipped).
export function Modal({ open, onClose, title, subtitle, children, footer, dismissable = true, size = "md" }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape" && dismissable) onClose?.();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, dismissable, onClose]);

  if (!open) return null;

  const widths = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl" };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm"
        onClick={() => dismissable && onClose?.()}
      />
      <div
        className={`animate-rise relative flex max-h-[88vh] w-full ${widths[size]} flex-col overflow-hidden rounded-3xl border border-ink-300/20 bg-white shadow-[var(--shadow-lift)]`}
        role="dialog"
        aria-modal="true"
      >
        {(title || dismissable) && (
          <div className="flex items-start justify-between gap-4 border-b border-ink-300/15 px-6 py-5">
            <div>
              {title && (
                <h2 className="text-[18px] font-extrabold tracking-tight text-ink-900">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-1 text-[13px] text-ink-500">{subtitle}</p>
              )}
            </div>
            {dismissable && (
              <button
                onClick={onClose}
                className="-mr-1.5 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-xl text-ink-500 transition hover:bg-brand-50 hover:text-brand-600"
                aria-label="Close"
              >
                <IconX className="text-lg" />
              </button>
            )}
          </div>
        )}

        <div className="no-scrollbar flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {footer && (
          <div className="border-t border-ink-300/15 px-6 py-4">{footer}</div>
        )}
      </div>
    </div>
  );
}

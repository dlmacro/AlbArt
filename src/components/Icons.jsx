// Lightweight inline icon set (stroke-based, inherits currentColor).
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconDisc = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 3a9 9 0 0 1 6.36 2.64" opacity=".5" />
  </svg>
);

export const IconUpload = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 16V4m0 0L7 9m5-5 5 5" />
    <path d="M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2" />
  </svg>
);

export const IconDownload = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 4v12m0 0 5-5m-5 5-5-5" />
    <path d="M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2" />
  </svg>
);

export const IconImage = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <circle cx="8.5" cy="9.5" r="1.5" />
    <path d="m4 17 4.5-4.5a2 2 0 0 1 2.8 0L17 18" />
  </svg>
);

export const IconTrash = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-.7 12a2 2 0 0 1-2 1.9H8.7a2 2 0 0 1-2-1.9L6 7" />
    <path d="M10 11v6M14 11v6" />
  </svg>
);

export const IconCheck = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="m5 13 4 4L19 7" />
  </svg>
);

export const IconMusic = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M9 18V5l11-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="17" cy="16" r="3" />
  </svg>
);

export const IconPlus = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconWand = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="m15 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" />
    <path d="M5 19 16 8" />
    <path d="m4 8 .5 1 1 .5-1 .5L4 11l-.5-1L2.5 9.5l1-.5L4 8Z" />
  </svg>
);

export const IconSpinner = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p} className={"animate-spin " + (p.className || "")}>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </svg>
);

export const IconX = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconWarn = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 4 2.5 20h19L12 4Z" />
    <path d="M12 10v4M12 17v.5" />
  </svg>
);

export const IconHeart = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 20s-7-4.3-9.3-8.5C1.2 8.7 2.6 5.5 5.6 5c1.9-.3 3.4.7 4.4 2 1-1.3 2.5-2.3 4.4-2 3 .5 4.4 3.7 2.9 6.5C19 15.7 12 20 12 20Z" />
  </svg>
);

export const IconCoffee = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M4 8h13v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
    <path d="M17 9h1.5a2.5 2.5 0 0 1 0 5H17" />
    <path d="M7 3.5c-.4.6-.4 1.4 0 2M11 3.5c-.4.6-.4 1.4 0 2" opacity=".6" />
  </svg>
);

export const IconShield = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 3 5 6v5c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const IconGift = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <rect x="3.5" y="8" width="17" height="5" rx="1" />
    <path d="M5 13v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7M12 8v13" />
    <path d="M12 8S10.8 4 8.4 4a2.4 2.4 0 0 0 0 4.8H12Zm0 0s1.2-4 3.6-4a2.4 2.4 0 0 1 0 4.8H12Z" />
  </svg>
);

export const IconBank = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M3 9 12 4l9 5" />
    <path d="M5 9v8M9 9v8M15 9v8M19 9v8" />
    <path d="M3 21h18" />
  </svg>
);

export const IconCopy = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h8" />
  </svg>
);

export const IconHeartHand = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M11 18H4v-6l4-1 4 3h3a1.5 1.5 0 0 1 0 3h-4" />
    <path d="M14 13h4l3-2" />
    <path d="M12 6.5s2.5-2.6 4.3-1c1.2 1 1 2.8-.3 4L12 13l-4-3.5c-1.3-1.2-1.5-3-.3-4 1.8-1.6 4.3 1 4.3 1Z" />
  </svg>
);

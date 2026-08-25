export const theme = {
  brand: {
    name: "Ragini Diagnostics",
    shortName: "Ragini",
    logo: "/icons/ragini-logo.svg",
    mark: "/icons/ragini-mark.svg",
    favicon: "/icon.svg",
  },
  colors: {
    primary: "#2563EB",
    primaryDark: "#1D4ED8",
    secondary: "#14B8A6",
    secondaryDark: "#0F766E",
    ink: "#17243B",
    muted: "#64748B",
    paper: "#F8FBFF",
    surface: "#FFFFFF",
    line: "#E2E8F0",
    focus: "#93C5FD",
  },
  typography: {
    display:
      "font-[Manrope] text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] md:text-6xl",
    h1: "font-[Manrope] text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] md:text-6xl",
    h2: "font-[Manrope] text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] md:text-5xl",
    h3: "font-[Manrope] text-xl font-extrabold leading-tight tracking-[-0.025em]",
    body: "text-base leading-7 text-slate-500",
    caption: "text-xs font-semibold leading-5 text-slate-500",
    eyebrow: "text-[11px] font-bold uppercase tracking-[.16em] text-blue-600",
  },
  components: {
    button: {
      base: "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 disabled:pointer-events-none disabled:opacity-50",
      primary:
        "bg-gradient-to-r from-blue-600 via-blue-500 to-teal-400 text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5",
      secondary:
        "border border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600",
      dark: "bg-[#17243b] text-white hover:-translate-y-0.5 hover:bg-slate-800",
    },
    input:
      "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100",
    card: "rounded-[32px] border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5",
    glass:
      "rounded-[32px] border border-white/60 bg-white/75 shadow-xl shadow-slate-900/5 backdrop-blur-xl",
    badge:
      "inline-flex items-center rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.14em]",
  },
} as const;

export type Theme = typeof theme;
export type ThemeColor = keyof Theme["colors"];

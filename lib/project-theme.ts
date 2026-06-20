type ProjectTheme = {
  accentBorder: string;
  accentChip: string;
  accentDot: string;
  accentRing: string;
  accentSoftText: string;
  accentStrongText: string;
  monogramText: string;
  surface: string;
};

const themes: Record<string, ProjectTheme> = {
  teal: {
    accentBorder: "border-teal-200",
    accentChip: "border-teal-100 bg-teal-50 text-teal-700",
    accentDot: "bg-teal-500",
    accentRing: "group-hover:ring-teal-100",
    accentSoftText: "text-teal-600",
    accentStrongText: "text-teal-800",
    monogramText: "text-teal-100",
    surface: "bg-gradient-to-br from-teal-50 via-white to-slate-50"
  },
  amber: {
    accentBorder: "border-amber-200",
    accentChip: "border-amber-100 bg-amber-50 text-amber-700",
    accentDot: "bg-amber-500",
    accentRing: "group-hover:ring-amber-100",
    accentSoftText: "text-amber-600",
    accentStrongText: "text-amber-800",
    monogramText: "text-amber-100",
    surface: "bg-gradient-to-br from-amber-50 via-white to-stone-50"
  },
  blue: {
    accentBorder: "border-sky-200",
    accentChip: "border-sky-100 bg-sky-50 text-sky-700",
    accentDot: "bg-sky-500",
    accentRing: "group-hover:ring-sky-100",
    accentSoftText: "text-sky-600",
    accentStrongText: "text-sky-800",
    monogramText: "text-sky-100",
    surface: "bg-gradient-to-br from-sky-50 via-white to-slate-50"
  },
  rose: {
    accentBorder: "border-rose-200",
    accentChip: "border-rose-100 bg-rose-50 text-rose-700",
    accentDot: "bg-rose-500",
    accentRing: "group-hover:ring-rose-100",
    accentSoftText: "text-rose-600",
    accentStrongText: "text-rose-800",
    monogramText: "text-rose-100",
    surface: "bg-gradient-to-br from-rose-50 via-white to-stone-50"
  },
  violet: {
    accentBorder: "border-violet-200",
    accentChip: "border-violet-100 bg-violet-50 text-violet-700",
    accentDot: "bg-violet-500",
    accentRing: "group-hover:ring-violet-100",
    accentSoftText: "text-violet-600",
    accentStrongText: "text-violet-800",
    monogramText: "text-violet-100",
    surface: "bg-gradient-to-br from-violet-50 via-white to-slate-50"
  },
  slate: {
    accentBorder: "border-slate-200",
    accentChip: "border-slate-200 bg-slate-50 text-slate-700",
    accentDot: "bg-slate-500",
    accentRing: "group-hover:ring-slate-100",
    accentSoftText: "text-slate-600",
    accentStrongText: "text-slate-800",
    monogramText: "text-slate-200",
    surface: "bg-gradient-to-br from-slate-50 via-white to-zinc-50"
  }
};

export function getProjectTheme(category?: string): ProjectTheme {
  const value = category?.toLowerCase() || "";

  if (value.includes("nlp") || value.includes("analysis")) {
    return themes.teal;
  }

  if (value.includes("property") || value.includes("intelligence")) {
    return themes.amber;
  }

  if (value.includes("dashboard") || value.includes("analytics")) {
    return themes.blue;
  }

  if (value.includes("automation") || value.includes("operations")) {
    return themes.rose;
  }

  if (value.includes("prototype") || value.includes("workflow")) {
    return themes.violet;
  }

  return themes.slate;
}

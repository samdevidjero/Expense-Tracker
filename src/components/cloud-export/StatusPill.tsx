import { CheckCircle2, XCircle, Loader2, Clock } from "lucide-react";

type Tone = "success" | "neutral" | "pending" | "error";

const TONE_CLASSES: Record<Tone, string> = {
  success: "bg-emerald-50 text-emerald-700",
  neutral: "bg-slate-100 text-slate-500",
  pending: "bg-amber-50 text-amber-700",
  error: "bg-red-50 text-red-700",
};

const TONE_ICON = { success: CheckCircle2, neutral: XCircle, pending: Loader2, error: XCircle };

interface StatusPillProps {
  label: string;
  tone: Tone;
  spin?: boolean;
}

export function StatusPill({ label, tone, spin }: StatusPillProps) {
  const Icon = tone === "pending" ? Clock : TONE_ICON[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${TONE_CLASSES[tone]}`}
    >
      <Icon className={`h-3 w-3 ${spin ? "animate-spin" : ""}`} />
      {label}
    </span>
  );
}

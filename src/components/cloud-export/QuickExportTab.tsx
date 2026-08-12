"use client";

import { useMemo, useState } from "react";
import { Send, Loader2, QrCode, Copy, Check, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { EXPORT_TEMPLATES, getTemplate } from "@/lib/cloudExport/templates";
import { DESTINATIONS, isCloudProvider } from "@/lib/cloudExport/providers";
import { buildCsvBlob, downloadBlob } from "@/lib/cloudExport/csv";
import { generateShareId, buildShareUrl, buildQrCodeDataUrl } from "@/lib/cloudExport/shareLink";
import { formatCurrency, todayIso } from "@/lib/utils";
import { useToast } from "@/context/ToastContext";
import type { ExportDestination, ExportTemplateId } from "@/lib/cloudExport/types";
import type { useExportHistory } from "@/hooks/useExportHistory";
import type { useCloudConnections } from "@/hooks/useCloudConnections";
import type { Expense } from "@/types/expense";

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface QuickExportTabProps {
  expenses: Expense[];
  history: ReturnType<typeof useExportHistory>;
  connections: ReturnType<typeof useCloudConnections>;
  onNavigateToConnections?: () => void;
}

export function QuickExportTab({ expenses, history, connections, onNavigateToConnections }: QuickExportTabProps) {
  const { showToast } = useToast();
  const [templateId, setTemplateId] = useState<ExportTemplateId>("monthly-summary");
  const [destination, setDestination] = useState<ExportDestination>("download");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [isGeneratingShare, setIsGeneratingShare] = useState(false);
  const [copied, setCopied] = useState(false);

  const template = getTemplate(templateId);
  const { filtered, rangeLabel } = useMemo(() => template.compute(expenses), [template, expenses]);
  const total = useMemo(() => filtered.reduce((sum, e) => sum + e.amount, 0), [filtered]);

  const destMeta = DESTINATIONS.find((d) => d.id === destination)!;
  const cloudReady = !isCloudProvider(destination) || connections.connections[destination]?.connected;

  async function handleExport() {
    if (destination === "email" && !EMAIL_RE.test(email)) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError(null);
    setIsRunning(true);
    try {
      if (destination === "download") {
        await delay(250);
        downloadBlob(buildCsvBlob(filtered), `${template.id}-${todayIso()}.csv`);
        history.addEntry({
          templateId,
          templateName: template.name,
          destination,
          recordCount: filtered.length,
          totalAmount: total,
          status: "completed",
          detail: "Downloaded to this device",
        });
        showToast(`${template.name} downloaded`, "success");
      } else if (destination === "email") {
        await delay(900);
        history.addEntry({
          templateId,
          templateName: template.name,
          destination,
          recordCount: filtered.length,
          totalAmount: total,
          status: "completed",
          detail: `Emailed to ${email}`,
        });
        showToast(`${template.name} emailed to ${email}`, "success");
        setEmail("");
      } else {
        await delay(1100);
        connections.markSynced(destination);
        history.addEntry({
          templateId,
          templateName: template.name,
          destination,
          recordCount: filtered.length,
          totalAmount: total,
          status: "completed",
          detail: `Saved to ${destMeta.name}`,
        });
        showToast(`${template.name} saved to ${destMeta.name}`, "success");
      }
    } finally {
      setIsRunning(false);
    }
  }

  async function handleGenerateShareLink() {
    setIsGeneratingShare(true);
    setCopied(false);
    try {
      const id = generateShareId();
      const url = buildShareUrl(id);
      const qr = await buildQrCodeDataUrl(url);
      setShareUrl(url);
      setQrDataUrl(qr);
    } finally {
      setIsGeneratingShare(false);
    }
  }

  async function handleCopyLink() {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Couldn't copy link", "error");
    }
  }

  return (
    <div className="space-y-5 p-6">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-900">
          <Sparkles className="h-4 w-4" />
          Template
        </div>
        <div className="space-y-1.5">
          {EXPORT_TEMPLATES.map((t) => (
            <label
              key={t.id}
              className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2.5 transition-colors ${
                templateId === t.id ? "border-slate-900 bg-slate-50" : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <input
                type="radio"
                name="template"
                className="mt-1"
                checked={templateId === t.id}
                onChange={() => setTemplateId(t.id)}
              />
              <span>
                <span className="block text-sm font-medium text-slate-900">{t.name}</span>
                <span className="block text-xs text-slate-500">{t.description}</span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-400">
          {rangeLabel} · {filtered.length} record{filtered.length === 1 ? "" : "s"} · {formatCurrency(total)}
        </p>
      </div>

      <div>
        <span className="mb-2 block text-sm font-medium text-slate-900">Send to</span>
        <div className="grid grid-cols-3 gap-2">
          {DESTINATIONS.map((d) => {
            const Icon = d.icon;
            const active = destination === d.id;
            const connected = !isCloudProvider(d.id) || connections.connections[d.id]?.connected;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setDestination(d.id)}
                className={`relative flex flex-col items-center gap-1 rounded-lg border px-2 py-2.5 text-center transition-colors ${
                  active ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-white" : "text-slate-400"}`} />
                <span className="text-[11px] font-medium leading-tight">{d.name}</span>
                {!connected && (
                  <span
                    className={`absolute -right-1 -top-1 h-2 w-2 rounded-full border-2 border-white ${active ? "bg-amber-300" : "bg-amber-400"}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {destination === "email" && (
          <div className="mt-3">
            <TextInput
              type="email"
              placeholder="you@example.com"
              value={email}
              error={Boolean(emailError)}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError(null);
              }}
            />
            {emailError && <p className="mt-1 text-xs text-red-600">{emailError}</p>}
          </div>
        )}

        {isCloudProvider(destination) && !cloudReady && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="flex-1">Connect {destMeta.name} first.</span>
            {onNavigateToConnections && (
              <button type="button" onClick={onNavigateToConnections} className="font-medium underline">
                Connect
              </button>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleExport}
        disabled={isRunning || (isCloudProvider(destination) && !cloudReady) || filtered.length === 0}
        className="w-full"
      >
        {isRunning ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {destination === "download" ? "Preparing…" : destination === "email" ? "Sending…" : "Syncing…"}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Export {filtered.length} record{filtered.length === 1 ? "" : "s"}
          </>
        )}
      </Button>

      <div className="border-t border-slate-100 pt-5">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-900">
          <QrCode className="h-4 w-4" />
          Share a link
        </div>
        <p className="mb-3 text-xs text-slate-500">
          Generate a link (and QR code) for this template that you could hand to someone else.
        </p>

        {!shareUrl ? (
          <Button variant="secondary" size="sm" onClick={handleGenerateShareLink} disabled={isGeneratingShare}>
            {isGeneratingShare ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <QrCode className="h-3.5 w-3.5" />}
            Generate share link
          </Button>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
            {qrDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qrDataUrl} alt="QR code for the share link" className="h-16 w-16 rounded-md border border-slate-100" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-slate-600">{shareUrl}</p>
              <p className="mt-1 text-[11px] text-slate-400">Demo link — not a live URL.</p>
              <Button variant="ghost" size="sm" onClick={handleCopyLink} className="mt-1.5 -ml-2">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy link"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useId, useState } from "react";
import { X, Send, CalendarClock, History as HistoryIcon, PlugZap } from "lucide-react";
import { useExportHistory } from "@/hooks/useExportHistory";
import { useCloudConnections } from "@/hooks/useCloudConnections";
import { useExportSchedules } from "@/hooks/useExportSchedules";
import { QuickExportTab } from "@/components/cloud-export/QuickExportTab";
import { ScheduleTab } from "@/components/cloud-export/ScheduleTab";
import { HistoryTab } from "@/components/cloud-export/HistoryTab";
import { ConnectionsTab } from "@/components/cloud-export/ConnectionsTab";
import type { Expense } from "@/types/expense";

type TabId = "export" | "schedule" | "history" | "connections";

const TABS: Array<{ id: TabId; label: string; icon: typeof Send }> = [
  { id: "export", label: "Quick Export", icon: Send },
  { id: "schedule", label: "Schedule", icon: CalendarClock },
  { id: "history", label: "History", icon: HistoryIcon },
  { id: "connections", label: "Connections", icon: PlugZap },
];

interface ExportHubDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

export function ExportHubDrawer({ isOpen, onClose, expenses }: ExportHubDrawerProps) {
  const [tab, setTab] = useState<TabId>("export");
  const titleId = useId();
  const history = useExportHistory();
  const connections = useCloudConnections();
  const schedules = useExportSchedules();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const anyConnected = Object.values(connections.connections).some((c) => c.connected);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl sm:max-w-lg"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-br from-slate-900 to-slate-700 px-6 py-5 text-white">
          <div>
            <h2 id={titleId} className="text-lg font-semibold">
              Export &amp; Share
            </h2>
            <p className="mt-0.5 text-xs text-slate-300">
              Send, sync, and schedule your expense data anywhere.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex border-b border-slate-100 bg-slate-50 px-2">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`relative flex flex-1 flex-col items-center gap-1 px-2 py-3 text-xs font-medium transition-colors ${
                  active ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <span className="relative">
                  <Icon className="h-4 w-4" />
                  {id === "connections" && anyConnected && (
                    <span className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  )}
                </span>
                {label}
                {active && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-slate-900" />}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto">
          {tab === "export" && (
            <QuickExportTab
              expenses={expenses}
              history={history}
              connections={connections}
              onNavigateToConnections={() => setTab("connections")}
            />
          )}
          {tab === "schedule" && <ScheduleTab schedules={schedules} connections={connections} />}
          {tab === "history" && <HistoryTab history={history} />}
          {tab === "connections" && <ConnectionsTab connections={connections} />}
        </div>
      </div>
    </div>
  );
}

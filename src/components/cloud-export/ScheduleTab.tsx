"use client";

import { useState } from "react";
import { CalendarClock, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SelectInput } from "@/components/ui/Field";
import { Toggle } from "@/components/ui/Toggle";
import { EXPORT_TEMPLATES } from "@/lib/cloudExport/templates";
import { DESTINATIONS, getDestination, isCloudProvider } from "@/lib/cloudExport/providers";
import { computeNextRun, formatNextRun } from "@/lib/cloudExport/nextRun";
import type { ExportTemplateId, ScheduleFrequency, ExportDestination } from "@/lib/cloudExport/types";
import type { useExportSchedules } from "@/hooks/useExportSchedules";
import type { useCloudConnections } from "@/hooks/useCloudConnections";

const FREQUENCIES: Array<{ value: ScheduleFrequency; label: string }> = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

const SCHEDULABLE_DESTINATIONS = DESTINATIONS.filter((d) => d.id !== "download");

interface ScheduleTabProps {
  schedules: ReturnType<typeof useExportSchedules>;
  connections: ReturnType<typeof useCloudConnections>;
}

export function ScheduleTab({ schedules, connections }: ScheduleTabProps) {
  const [templateId, setTemplateId] = useState<ExportTemplateId>("monthly-summary");
  const [frequency, setFrequency] = useState<ScheduleFrequency>("monthly");
  const [destination, setDestination] = useState<ExportDestination>("email");

  const destinationReady =
    destination === "email" || !isCloudProvider(destination) || connections.connections[destination]?.connected;

  function handleAdd() {
    if (!destinationReady) return;
    const template = EXPORT_TEMPLATES.find((t) => t.id === templateId)!;
    schedules.addSchedule({ templateId, templateName: template.name, frequency, destination });
  }

  return (
    <div className="space-y-5 p-6">
      <div className="rounded-xl border border-slate-200 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-900">
          <CalendarClock className="h-4 w-4" />
          New recurring export
        </div>

        <div className="space-y-3">
          <div>
            <label htmlFor="sched-template" className="mb-1 block text-xs font-medium text-slate-600">
              Template
            </label>
            <SelectInput
              id="sched-template"
              value={templateId}
              onChange={(e) => setTemplateId(e.target.value as ExportTemplateId)}
            >
              {EXPORT_TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </SelectInput>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="sched-frequency" className="mb-1 block text-xs font-medium text-slate-600">
                Frequency
              </label>
              <SelectInput
                id="sched-frequency"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as ScheduleFrequency)}
              >
                {FREQUENCIES.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </SelectInput>
            </div>
            <div>
              <label htmlFor="sched-destination" className="mb-1 block text-xs font-medium text-slate-600">
                Destination
              </label>
              <SelectInput
                id="sched-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value as ExportDestination)}
              >
                {SCHEDULABLE_DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </SelectInput>
            </div>
          </div>

          {!destinationReady && (
            <p className="text-xs text-amber-600">
              Connect {getDestination(destination).name} in the Connections tab before scheduling to it.
            </p>
          )}

          <Button size="sm" onClick={handleAdd} disabled={!destinationReady} className="w-full">
            <Plus className="h-3.5 w-3.5" />
            Create schedule
          </Button>
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-slate-500">
          {schedules.schedules.length} active schedule{schedules.schedules.length === 1 ? "" : "s"}
        </p>
        {schedules.schedules.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 py-6 text-center text-sm text-slate-400">
            No recurring exports set up yet.
          </p>
        ) : (
          <ul className="space-y-2">
            {schedules.schedules.map((s) => {
              const dest = getDestination(s.destination);
              const Icon = dest.icon;
              const nextRun = computeNextRun(s.createdAt, s.frequency);
              return (
                <li
                  key={s.id}
                  className={`flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 ${
                    s.enabled ? "" : "opacity-50"
                  }`}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${dest.color}1a` }}
                  >
                    <Icon className="h-4 w-4" style={{ color: dest.color }} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">{s.templateName}</p>
                    <p className="text-xs text-slate-500">
                      {FREQUENCIES.find((f) => f.value === s.frequency)?.label} · {dest.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {s.enabled ? `Next run: ${formatNextRun(nextRun)}` : "Paused"}
                    </p>
                  </div>
                  <Toggle
                    checked={s.enabled}
                    onChange={() => schedules.toggleSchedule(s.id)}
                    label={`Toggle ${s.templateName} schedule`}
                  />
                  <button
                    type="button"
                    onClick={() => schedules.removeSchedule(s.id)}
                    aria-label={`Delete ${s.templateName} schedule`}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

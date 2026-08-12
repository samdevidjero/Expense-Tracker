import type { Expense } from "@/types/expense";

export type ExportTemplateId = "tax-report" | "monthly-summary" | "category-analysis" | "custom";

export interface ExportTemplate {
  id: ExportTemplateId;
  name: string;
  description: string;
  compute: (expenses: Expense[]) => { filtered: Expense[]; rangeLabel: string };
}

export type CloudProviderId = "google-sheets" | "dropbox" | "onedrive" | "google-drive";

export type ExportDestination = "download" | "email" | CloudProviderId;

export interface ConnectionState {
  provider: CloudProviderId;
  connected: boolean;
  accountEmail: string | null;
  connectedAt: string | null;
  lastSyncedAt: string | null;
  status: "idle" | "connecting" | "syncing";
}

export type HistoryStatus = "completed" | "processing" | "failed";

export interface HistoryEntry {
  id: string;
  templateId: ExportTemplateId;
  templateName: string;
  destination: ExportDestination;
  recordCount: number;
  totalAmount: number;
  createdAt: string;
  status: HistoryStatus;
  detail: string; // e.g. recipient email, "Saved to Dropbox", "Downloaded", share link id
  shareId?: string;
}

export type ScheduleFrequency = "daily" | "weekly" | "monthly";

export interface ScheduleEntry {
  id: string;
  templateId: ExportTemplateId;
  templateName: string;
  frequency: ScheduleFrequency;
  destination: ExportDestination;
  enabled: boolean;
  createdAt: string;
}

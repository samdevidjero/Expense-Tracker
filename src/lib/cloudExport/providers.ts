import { Table2, Box, Cloud, HardDrive, Mail, Download, type LucideIcon } from "lucide-react";
import type { CloudProviderId, ExportDestination } from "@/lib/cloudExport/types";

export interface DestinationMeta {
  id: ExportDestination;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  isCloud: boolean;
}

export const DESTINATIONS: DestinationMeta[] = [
  {
    id: "download",
    name: "Download",
    description: "Save a CSV file to this device",
    icon: Download,
    color: "#2a78d6",
    isCloud: false,
  },
  {
    id: "email",
    name: "Email",
    description: "Send as an attachment",
    icon: Mail,
    color: "#eb6834",
    isCloud: false,
  },
  {
    id: "google-sheets",
    name: "Google Sheets",
    description: "Create a live, editable sheet",
    icon: Table2,
    color: "#1baf7a",
    isCloud: true,
  },
  {
    id: "dropbox",
    name: "Dropbox",
    description: "Save to your Dropbox",
    icon: Box,
    color: "#eda100",
    isCloud: true,
  },
  {
    id: "onedrive",
    name: "OneDrive",
    description: "Save to your OneDrive",
    icon: Cloud,
    color: "#4a3aa7",
    isCloud: true,
  },
  {
    id: "google-drive",
    name: "Google Drive",
    description: "Save to your Drive",
    icon: HardDrive,
    color: "#008300",
    isCloud: true,
  },
];

export const CLOUD_PROVIDERS = DESTINATIONS.filter((d) => d.isCloud) as Array<
  DestinationMeta & { id: CloudProviderId }
>;

export function getDestination(id: ExportDestination): DestinationMeta {
  return DESTINATIONS.find((d) => d.id === id) ?? DESTINATIONS[0];
}

export function isCloudProvider(id: ExportDestination): id is CloudProviderId {
  return CLOUD_PROVIDERS.some((p) => p.id === id);
}

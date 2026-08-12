import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/cloud-export/StatusPill";
import { CLOUD_PROVIDERS } from "@/lib/cloudExport/providers";
import { formatRelativeTime } from "@/lib/cloudExport/relativeTime";
import type { useCloudConnections } from "@/hooks/useCloudConnections";

interface ConnectionsTabProps {
  connections: ReturnType<typeof useCloudConnections>;
}

export function ConnectionsTab({ connections }: ConnectionsTabProps) {
  return (
    <div className="space-y-3 p-6">
      <p className="text-xs text-slate-400">
        Simulated for this demo — no real accounts are connected and no data leaves your browser.
      </p>

      {CLOUD_PROVIDERS.map((provider) => {
        const state = connections.connections[provider.id];
        const Icon = provider.icon;
        const connecting = state?.status === "connecting";
        const connected = state?.connected;

        return (
          <div key={provider.id} className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${provider.color}1a` }}
                >
                  <Icon className="h-4.5 w-4.5" style={{ color: provider.color }} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-900">{provider.name}</p>
                  <p className="text-xs text-slate-500">{provider.description}</p>
                </div>
              </div>

              {connecting ? (
                <StatusPill label="Connecting…" tone="pending" spin />
              ) : connected ? (
                <StatusPill label="Connected" tone="success" />
              ) : (
                <StatusPill label="Not connected" tone="neutral" />
              )}
            </div>

            <div className="mt-3 flex items-center justify-between">
              {connected ? (
                <div className="text-xs text-slate-500">
                  <p>{state.accountEmail}</p>
                  <p className="mt-0.5 flex items-center gap-1">
                    <RefreshCw className="h-3 w-3" />
                    Synced {state.lastSyncedAt ? formatRelativeTime(state.lastSyncedAt) : "—"}
                  </p>
                </div>
              ) : (
                <span className="text-xs text-slate-400">
                  {connecting ? "Signing in…" : "Not linked to this workspace yet"}
                </span>
              )}

              {connected ? (
                <Button variant="ghost" size="sm" onClick={() => connections.disconnect(provider.id)}>
                  Disconnect
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => connections.connect(provider.id)}
                  disabled={connecting}
                >
                  Connect
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

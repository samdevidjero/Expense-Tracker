"use client";

import { useCallback, useEffect, useRef } from "react";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { CLOUD_PROVIDERS } from "@/lib/cloudExport/providers";
import type { CloudProviderId, ConnectionState } from "@/lib/cloudExport/types";

const KEY = "expense-tracker:export-connections:v1";
const DEMO_EMAIL = "demo.user@example.com";
const CONNECT_DELAY_MS = 900;

function defaultConnections(): Record<CloudProviderId, ConnectionState> {
  const entries = CLOUD_PROVIDERS.map((p) => [
    p.id,
    {
      provider: p.id,
      connected: false,
      accountEmail: null,
      connectedAt: null,
      lastSyncedAt: null,
      status: "idle" as const,
    },
  ]);
  return Object.fromEntries(entries);
}

export function useCloudConnections() {
  const [connections, setConnections] = useLocalStorageState<Record<CloudProviderId, ConnectionState>>(
    KEY,
    defaultConnections()
  );
  const timers = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    const active = timers.current;
    return () => {
      active.forEach((t) => clearTimeout(t));
      active.clear();
    };
  }, []);

  const connect = useCallback(
    (provider: CloudProviderId) => {
      setConnections((prev) => ({
        ...prev,
        [provider]: { ...prev[provider], status: "connecting" },
      }));
      const timer = setTimeout(() => {
        setConnections((prev) => ({
          ...prev,
          [provider]: {
            ...prev[provider],
            connected: true,
            accountEmail: DEMO_EMAIL,
            connectedAt: new Date().toISOString(),
            lastSyncedAt: new Date().toISOString(),
            status: "idle",
          },
        }));
        timers.current.delete(timer);
      }, CONNECT_DELAY_MS);
      timers.current.add(timer);
    },
    [setConnections]
  );

  const disconnect = useCallback(
    (provider: CloudProviderId) => {
      setConnections((prev) => ({
        ...prev,
        [provider]: {
          ...prev[provider],
          connected: false,
          accountEmail: null,
          connectedAt: null,
          lastSyncedAt: null,
          status: "idle",
        },
      }));
    },
    [setConnections]
  );

  const markSynced = useCallback(
    (provider: CloudProviderId) => {
      setConnections((prev) => ({
        ...prev,
        [provider]: { ...prev[provider], lastSyncedAt: new Date().toISOString() },
      }));
    },
    [setConnections]
  );

  return { connections, connect, disconnect, markSynced };
}

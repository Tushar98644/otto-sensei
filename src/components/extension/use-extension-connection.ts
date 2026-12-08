"use client";

import { useQuery } from "@tanstack/react-query";
import { useSessionUserId } from "@/components/account/session-user";
import { api } from "@/lib/api/client";
import { getQueryClient, useAppQueryClient } from "@/lib/queries/client";
import { EXTENSION_CONNECTION, queryKeys } from "@/lib/queries/keys";

export type ExtensionStatus = "loading" | "connected" | "missing" | "error";

// Whether Otto for Chrome is linked to this account, as the server knows it.
export function useExtensionStatus(): ExtensionStatus {
  const userId = useSessionUserId();
  const client = useAppQueryClient();
  const query = useQuery(
    {
      queryKey: queryKeys.extensionConnection(userId ?? ""),
      queryFn: () => api.extensionConnection(),
      enabled: userId !== null,
    },
    client,
  );
  if (query.data) return query.data.connection ? "connected" : "missing";
  return query.isError ? "error" : "loading";
}

export function forgetExtensionStatus(): void {
  void getQueryClient().invalidateQueries({ queryKey: EXTENSION_CONNECTION });
}

"use client";

import { getQueryClient } from "@/lib/queries/client";
import { LETTERED_APPLICATIONS, WRITINGS } from "@/lib/queries/keys";

export function forgetWritings(): void {
  const client = getQueryClient();
  void client.invalidateQueries({ queryKey: WRITINGS });
  void client.invalidateQueries({ queryKey: LETTERED_APPLICATIONS });
}

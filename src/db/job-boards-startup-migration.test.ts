import { PGlite } from "@electric-sql/pglite";
import { afterAll, describe, expect, it } from "vitest";
import { LOCAL_ONLY_DDL } from "./local-schema";
import { readMigrations } from "./migration-files";
import { PGLITE_EXTENSIONS } from "./pglite-extensions";
import { MIGRATIONS_TIMEOUT_MS } from "./test-template";

const VERSION = "20261209120000";

describe("job boards startup migration", { timeout: MIGRATIONS_TIMEOUT_MS }, () => {
  const client = new PGlite({ extensions: PGLITE_EXTENSIONS });
  afterAll(() => client.close());

  it("keeps every board, not a startup and with no YC batch until a seed says so", async () => {
    await client.exec(LOCAL_ONLY_DDL);
    const migrations = readMigrations();
    for (const migration of migrations.filter((m) => m.version < VERSION))
      await client.exec(migration.sql);
    await client.query(
      "insert into public.job_boards (source, token, company) values ('greenhouse', 'acme', 'Acme')",
    );

    const target = migrations.find((m) => m.version === VERSION);
    expect(target).toBeDefined();
    await client.exec(target!.sql);
    await client.exec(target!.sql);

    const before = await client.query<{ startup: boolean; yc: string | null }>(
      "select startup, yc from public.job_boards where token = 'acme'",
    );
    expect(before.rows).toEqual([{ startup: false, yc: null }]);
    await client.query(
      "update public.job_boards set startup = true, yc = 'W24' where token = 'acme'",
    );
    const after = await client.query<{ startup: boolean; yc: string | null }>(
      "select startup, yc from public.job_boards where token = 'acme'",
    );
    expect(after.rows).toEqual([{ startup: true, yc: "W24" }]);
  });
});

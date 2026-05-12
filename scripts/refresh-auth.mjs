/**
 * Forces storageState refresh (E2E_REFRESH_AUTH=1) and runs one spec so global setup executes.
 */
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const result = spawnSync(
  "npx",
  ["playwright", "test", "tests/auth-storage-refresh.spec.ts"],
  {
    cwd: root,
    env: { ...process.env, E2E_REFRESH_AUTH: "1" },
    shell: true,
    stdio: "inherit",
  },
);
process.exit(result.status ?? 1);

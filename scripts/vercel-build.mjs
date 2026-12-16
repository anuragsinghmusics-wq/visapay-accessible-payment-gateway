import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const schemaPath = path.join(rootDir, "server", "prisma", "schema.prisma");

const run = (cmd) => {
  console.log(`[vercel-build] Running: ${cmd}`);
  execSync(cmd, { stdio: "inherit", env: process.env });
};

// Switch Prisma datasource to postgresql on Vercel when DATABASE_URL is a postgres URL (or during Vercel build)
let schemaOriginal = null;
if (fs.existsSync(schemaPath)) {
  schemaOriginal = fs.readFileSync(schemaPath, "utf8");
  const isPostgres =
    process.env.DATABASE_URL?.startsWith("postgres") ||
    Boolean(process.env.VERCEL);

  if (isPostgres && schemaOriginal.includes('provider = "sqlite"')) {
    console.log("[vercel-build] Switching Prisma provider to postgresql for Vercel deployment...");
    const updated = schemaOriginal.replace('provider = "sqlite"', 'provider = "postgresql"');
    fs.writeFileSync(schemaPath, updated, "utf8");
  }
}

try {
  run("npm run build:shared");
  run("npm run build:client");
  run("npx prisma generate --schema=server/prisma/schema.prisma");
  if (process.env.DATABASE_URL?.startsWith("postgres")) {
    run("npx prisma db push --schema=server/prisma/schema.prisma --skip-generate");
    run("npx tsx server/src/prisma/seed.ts --if-empty");
  }
  run("npm run build:server");
} finally {
  // Restore original schema if modified locally
  if (schemaOriginal !== null && !process.env.VERCEL) {
    fs.writeFileSync(schemaPath, schemaOriginal, "utf8");
  }
}

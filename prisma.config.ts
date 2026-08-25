import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Load Next.js environment variables
config({ path: ".env.local" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url:
      process.env.DATABASE_URL ??
      "postgresql://localhost:5432/ragini_diagnostics",
  },
});

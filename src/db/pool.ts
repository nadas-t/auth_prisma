import { Pool } from "pg";
import "dotenv/config";

const DATABASE_URL =
  `postgresql://${encodeURIComponent(process.env.DB_USER ?? "")}:` +
  `${encodeURIComponent(process.env.DB_PASSWORD ?? "")}@` +
  `${process.env.DB_HOST ?? "localhost"}:` +
  `${process.env.DB_PORT ?? "5432"}/` +
  `${process.env.DB_NAME ?? ""}`;

const connectionString = DATABASE_URL;

export const pool = new Pool({
  connectionString,
});

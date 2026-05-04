import "dotenv/config";
import createClient, { type Middleware } from "openapi-fetch";
import type { paths } from "./schema";

const apiKey = process.env.BLUEBOT_API_KEY;
if (!apiKey) {
  throw new Error("Missing BLUEBOT_API_KEY in environment (see .env.example).");
}

const apiKeyMiddleware: Middleware = {
  async onRequest({ request }) {
    request.headers.set("bluebot-api-key", apiKey);
    return request;
  },
};

export const client = createClient<paths>({
  baseUrl: process.env.BLUEBOT_API_BASE_URL ?? "https://prod.bluebot.com",
});

client.use(apiKeyMiddleware);

export function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(`Missing ${name} in environment (see .env.example).`);
  }
  return v;
}

export function isoMinutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

export function isoHoursAgo(hours: number): string {
  return isoMinutesAgo(hours * 60);
}

export function isoDaysAgo(days: number): string {
  return isoHoursAgo(days * 24);
}

export function isoNow(): string {
  return new Date().toISOString();
}

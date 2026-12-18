import { client, isoNow, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");
const timezone = "America/Los_Angeles";

// Midnight today in `timezone`, as an ISO 8601 time with that zone's offset,
// e.g. 2026-12-18T00:00:00-08:00.
function isoStartOfTodayInZone(timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZoneName: "longOffset",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const zone = get("timeZoneName");
  const offset = zone === "GMT" ? "+00:00" : zone.slice(3);
  return `${get("year")}-${get("month")}-${get("day")}T00:00:00${offset}`;
}

// resolution=total collapses the range into a single row of aggregates: from
// the start of today to now, that row is today's running total.
const { data, error } = await client.GET(
  "/management/v1/flow/datapoints/{id}",
  {
    params: {
      path: { id },
      query: {
        resolution: "total",
        from: isoStartOfTodayInZone(timezone),
        to: isoNow(),
        timezone,
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

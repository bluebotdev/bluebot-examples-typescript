import { client, isoDaysAgo, isoNow, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

// Each time a valve opened or closed in the past 30 days. `changed` keeps the
// reports that changed one state key, or any key under it: valve, water_leak,
// alarm (any alarm), parameters.heartbeat_interval_min, zero_status.
const { data, error } = await client.GET(
  "/management/v1/device/{id}/reports",
  {
    params: {
      path: { id },
      query: {
        changed: "valve",
        from: isoDaysAgo(30),
        to: isoNow(),
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

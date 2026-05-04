import { client, isoHoursAgo, isoNow, requireEnv } from "../client.js";

const ids = requireEnv("BLUEBOT_DEVICE_IDS");

const { data, error } = await client.GET(
  "/management/v1/flow/latest",
  {
    params: {
      query: {
        ids,
        metrics: ["uptime"],
        from: isoHoursAgo(1),
        to: isoNow(),
        uptimeResolution: "1min",
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

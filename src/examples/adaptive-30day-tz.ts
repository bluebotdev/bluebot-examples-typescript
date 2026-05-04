import { client, isoDaysAgo, isoNow, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

const { data, error } = await client.GET(
  "/management/v1/flow/adaptive/{id}",
  {
    params: {
      path: { id },
      query: {
        from: isoDaysAgo(30),
        to: isoNow(),
        maxDatapoints: 1000,
        timezone: "America/Los_Angeles",
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

import { client, isoDaysAgo, isoNow, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

const { data, error } = await client.GET(
  "/management/v1/flow/datapoints/{id}",
  {
    params: {
      path: { id },
      query: {
        resolution: "1hour",
        from: isoDaysAgo(30),
        to: isoNow(),
        sum: true,
        group: "day",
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

import { client, isoDaysAgo, isoNow, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

const { data, error } = await client.GET(
  "/management/v1/flow/datapoints/{id}",
  {
    params: {
      path: { id },
      query: {
        resolution: "raw",
        from: isoDaysAgo(1),
        to: isoNow(),
        count: true,
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

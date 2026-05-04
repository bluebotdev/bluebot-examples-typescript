import { client, isoMinutesAgo, isoNow, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

const { data, error } = await client.GET(
  "/management/v1/flow/datapoints/{id}",
  {
    params: {
      path: { id },
      query: {
        resolution: "raw",
        from: isoMinutesAgo(5),
        to: isoNow(),
        limit: 200,
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

import { client, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

// The twenty most recent commands sent to one device, of any kind and from any app.
const { data, error } = await client.GET(
  "/management/v1/device/{id}/commands",
  {
    params: {
      path: { id },
      query: {
        limit: 20,
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

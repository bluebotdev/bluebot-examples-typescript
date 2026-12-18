import { client, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

// The last known value of each thing a device reports about itself, each
// with the time of the report that last carried it.
const { data, error } = await client.GET("/management/v1/device/{id}/state", {
  params: {
    path: { id },
  },
});

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

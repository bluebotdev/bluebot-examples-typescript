import { client, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

// The latest reports that changed something: heartbeats that only repeat
// what was already known are left out, so every row is a change.
const { data, error } = await client.GET(
  "/management/v1/device/{id}/reports",
  {
    params: {
      path: { id },
      query: {
        changedOnly: true,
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

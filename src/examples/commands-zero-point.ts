import { client, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

// One command by name. `total` counts every match, so limit=1 answers
// "how many times, and when last?" in one small response.
const { data, error } = await client.GET(
  "/management/v1/device/{id}/commands",
  {
    params: {
      path: { id },
      query: {
        command: "szv",
        limit: 1,
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

const last = data.data[0];
console.log(
  last
    ? `${data.total} zero point command(s); the last on ${last.receivedAt}, from ${last.source}.`
    : "No zero point command has been sent to this device.",
);

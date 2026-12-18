import { client, isoDaysAgo, isoNow, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

// The past seven days, without the commands that only ask the device to
// report (fr, get_parameters, status, refresh): what's left set or did something.
const { data, error } = await client.GET(
  "/management/v1/device/{id}/commands",
  {
    params: {
      path: { id },
      query: {
        excludeReads: true,
        from: isoDaysAgo(7),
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

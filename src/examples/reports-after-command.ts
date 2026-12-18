import { client, requireEnv } from "../client.js";

const id = requireEnv("BLUEBOT_DEVICE_ID");

// The latest command that set or did something.
const { data: commands, error: commandsError } = await client.GET(
  "/management/v1/device/{id}/commands",
  {
    params: {
      path: { id },
      query: {
        excludeReads: true,
        limit: 1,
      },
    },
  },
);

if (commandsError) {
  console.error("Request failed:", commandsError);
  process.exit(1);
}

const command = commands.data[0];
if (!command) {
  console.log("No command has been sent to this device.");
  process.exit(0);
}

// A device answers a command with its next reports. A command's outcome says
// what the platform did with it; what the device reported in the ten minutes
// after, oldest first, is the evidence that the device got it. After a zero
// point command (szv), a meter's zero_status goes from calibrating to its result.
const from = command.receivedAt;
const to = new Date(new Date(from).getTime() + 10 * 60_000).toISOString();

const { data, error } = await client.GET(
  "/management/v1/device/{id}/reports",
  {
    params: {
      path: { id },
      query: {
        from,
        to,
        order: "asc",
      },
    },
  },
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify({ command, reports: data.data }, null, 2));

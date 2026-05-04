import { client } from "../client.js";

const { data, error } = await client.GET(
  "/management/v1/organizations/mine",
);

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

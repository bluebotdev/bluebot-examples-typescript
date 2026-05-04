import { client } from "../client.js";

const { data, error } = await client.GET("/management/v1/device", {
  params: {
    query: {
      limit: 25,
      offset: 0,
      pagination: true,
    },
  },
});

if (error) {
  console.error("Request failed:", error);
  process.exit(1);
}

console.log(JSON.stringify(data, null, 2));

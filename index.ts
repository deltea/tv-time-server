import { Redis } from "@upstash/redis";
import express, { type Request, type Response } from "express";

const app = express();
const port = 8000;

const redis = new Redis({
  url: process.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN,
});

app.post("/", async (req: Request, res: Response) => {
  console.log("changing queue...");

  await redis.lpop("queue");
  await redis.set("started-at", Date.now().toString());

  console.log("next video started");
  res.status(200).send("next video started");
});

app.listen(port, () => {
  console.log(`running on port ${port}`);
});

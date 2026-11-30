import express from "express";
import webhooksRouter from "./webhooks/webhooks.routes.js";

export const app = express();

app.use(express.json());

app.use("/webhooks", webhooksRouter);

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

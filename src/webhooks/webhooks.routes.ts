import express from "express";

const router = express.Router();

router.post("/:source", (req, res) => {
  res.status(202).json({ ok: true });
});

export default router;

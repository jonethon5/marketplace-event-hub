import express from "express";
import { prisma } from "../shared/prisma.js";

const router = express.Router();

router.post("/:source", async (req, res) => {
    const source = req.params.source;
    const externalEventId = req.body.id;
    const type = req.body.type;

    try {
        const event = await prisma.event.create({
            data: {
                source: source,
                externalEventId: externalEventId,
                type: type,
                payload: req.body,
            },
        });
        res.status(202).json({ id: event.id });
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            res.status(200).json({ duplicado: true });
            return;
        }
        throw error;

    });

export default router;

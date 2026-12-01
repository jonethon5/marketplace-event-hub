import request from "supertest";
import { describe, it, expect, afterAll, beforeEach } from "vitest";
import { app } from "../../src/app.js";
import { prisma } from "../../src/shared/prisma.js";

beforeEach(async () => {
    await prisma.event.deleteMany({ where: { source: "teste-shopee" } });
});

afterAll(async () => {
    await prisma.$disconnect();
});

describe("POST /webhooks/teste-shopee", () => {
    it("responde 202 e devolve o id quando o evento é novo", async () => {
        const primeiro = await request(app)
            .post("/webhooks/teste-shopee")
            .send({ id: "evt-1", type: "order.created" });

        const segundo = await request(app)
            .post("/webhooks/teste-shopee")
            .send({ id: "evt-1", type: "order.created" });

        expect(primeiro.status).toBe(202);
        expect(segundo.status).toBe(200);

        expect(segundo.body).toEqual({ duplicado: true })
        expect(primeiro.body).toHaveProperty("id")
        const eventos = await prisma.event.count({
            where: { source: "teste-shopee", type: "order.created" },
        });
        expect(eventos).toBe(1);

    });

});

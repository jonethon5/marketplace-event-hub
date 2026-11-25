import request from "supertest";
import { describe, it, expect } from "vitest";
import { app } from "./app.js";

describe("GET /health", () => {
  it("responde 200 com status ok", async () => {
    // 1. chame a rota com o supertest
    const response = await request(app).get("/health");
    // 2. confira o status
    expect(response.status).toBe(200);
    // 3. confira o corpo
    expect(response.body).toEqual({ status: "OK" });
  });
});

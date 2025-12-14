const request = require("supertest");
const app = require("../index"); // works because index.js exports app
const mongoose = require("mongoose");

const ADMIN_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5M2VhNjVlZTYxYTc1MmZmNzU5NjQ2MyIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc2NTcxNzA5MSwiZXhwIjoxNzY1NzIwNjkxfQ.SCxrr0sA2WuK9DhdsQlHx_79NxEX5COn2Dz6G_e_qZQ";

describe("Sweet API Tests", () => {
  let sweetId;

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test("ADD sweet (admin)", async () => {
    const res = await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`)
      .send({
        name: "Test Sweet",
        category: "Indian",
        price: 20,
        quantity: 5,
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe("Test Sweet");
    sweetId = res.body._id;
  });

  test("GET all sweets", async () => {
    const res = await request(app)
      .get("/api/sweets")
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("PURCHASE sweet", async () => {
    const res = await request(app)
      .post(`/api/sweets/${sweetId}/purchase`)
      .set("Authorization", `Bearer ${ADMIN_TOKEN}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Purchased");
  });
});

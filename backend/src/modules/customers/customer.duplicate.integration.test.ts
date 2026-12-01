import { afterEach, describe, expect, it } from "vitest";
import request from "supertest";
import app from "../../app.js";
import { prisma } from "../../lib/prisma.js";

describe("POST /customers - duplicate tax ID integration", () => {
  // Genera un DNI válido y suficientemente variable para aislar la prueba.
  const digits = String(Date.now() % 100_000_000).padStart(8, "0");
  const checkLetters = "TRWAGMYFPDXBNJZSQVHLCKE";
  const taxId = digits + checkLetters[Number(digits) % 23];

  const customer = {
    companyName: "Cliente Prueba Duplicados",
    taxId,
    email: "duplicados@integration-test.example",
    country: "ES",
    plan: "Professional",
  };

  afterEach(async () => {
    // Elimina únicamente los clientes creados para este caso.
    await prisma.customer.deleteMany({
      where: {
        country: customer.country,
        taxId: customer.taxId,
        email: customer.email,
      },
    });
  });

  it("returns 409 when country and tax ID already exist", async () => {
    const firstResponse = await request(app).post("/customers").send(customer);

    expect(firstResponse.status).toBe(201);

    const secondResponse = await request(app)
      .post("/customers")
      .send({
        ...customer,
        companyName: "Segundo Cliente Duplicado",
      });

    // Este es el comportamiento correcto que queremos garantizar.
    expect(secondResponse.status).toBe(409);
    expect(secondResponse.body.error).toBe("DuplicateCustomerError");

    const savedCustomers = await prisma.customer.count({
      where: {
        country: customer.country,
        taxId: customer.taxId,
      },
    });

    expect(savedCustomers).toBe(1);
  });
});

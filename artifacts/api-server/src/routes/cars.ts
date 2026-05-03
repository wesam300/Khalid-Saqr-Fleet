import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { carsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListCarsQueryParams,
  CreateCarBody,
  GetCarParams,
  UpdateCarParams,
  UpdateCarBody,
  DeleteCarParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/cars", async (req, res) => {
  try {
    const query = ListCarsQueryParams.parse(req.query);
    let cars = await db.select().from(carsTable);
    if (query.category) {
      cars = cars.filter((c) => c.category === query.category);
    }
    if (query.available !== undefined) {
      cars = cars.filter((c) => c.available === query.available);
    }
    res.json(cars.map(formatCar));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/cars", async (req, res) => {
  try {
    const body = CreateCarBody.parse(req.body);
    const [car] = await db.insert(carsTable).values(body).returning();
    res.status(201).json(formatCar(car));
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

router.get("/cars/:id", async (req, res) => {
  try {
    const { id } = GetCarParams.parse({ id: Number(req.params.id) });
    const [car] = await db.select().from(carsTable).where(eq(carsTable.id, id));
    if (!car) return res.status(404).json({ error: "Car not found" });
    res.json(formatCar(car));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/cars/:id", async (req, res) => {
  try {
    const { id } = UpdateCarParams.parse({ id: Number(req.params.id) });
    const body = UpdateCarBody.parse(req.body);
    const [car] = await db.update(carsTable).set(body).where(eq(carsTable.id, id)).returning();
    if (!car) return res.status(404).json({ error: "Car not found" });
    res.json(formatCar(car));
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

router.delete("/cars/:id", async (req, res) => {
  try {
    const { id } = DeleteCarParams.parse({ id: Number(req.params.id) });
    await db.delete(carsTable).where(eq(carsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

function formatCar(car: typeof carsTable.$inferSelect) {
  return {
    id: car.id,
    name: car.name,
    brand: car.brand,
    model: car.model,
    year: car.year,
    category: car.category,
    dailyRate: Number(car.dailyRate),
    imageUrl: car.imageUrl,
    description: car.description,
    features: car.features,
    available: car.available,
    seats: car.seats,
    transmission: car.transmission,
    fuelType: car.fuelType,
    createdAt: car.createdAt?.toISOString(),
  };
}

export default router;

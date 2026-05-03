import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { bookingsTable, carsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListBookingsQueryParams,
  CreateBookingBody,
  GetBookingParams,
  UpdateBookingParams,
  UpdateBookingBody,
  DeleteBookingParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/bookings", async (req, res) => {
  try {
    const query = ListBookingsQueryParams.parse(req.query);
    let bookings = await db.select().from(bookingsTable);
    if (query.status) {
      bookings = bookings.filter((b) => b.status === query.status);
    }
    res.json(bookings.map(formatBooking));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/bookings", async (req, res) => {
  try {
    const body = CreateBookingBody.parse(req.body);

    const [car] = await db.select().from(carsTable).where(eq(carsTable.id, body.carId));
    if (!car) return res.status(404).json({ error: "Car not found" });

    const start = new Date(body.startDate);
    const end = new Date(body.endDate);
    const totalDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
    const totalPrice = totalDays * Number(car.dailyRate);

    const [booking] = await db
      .insert(bookingsTable)
      .values({
        ...body,
        carName: car.name,
        totalDays,
        totalPrice: String(totalPrice),
        status: "pending",
      })
      .returning();

    res.status(201).json(formatBooking(booking));
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

router.get("/bookings/:id", async (req, res) => {
  try {
    const { id } = GetBookingParams.parse({ id: Number(req.params.id) });
    const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id));
    if (!booking) return res.status(404).json({ error: "Booking not found" });
    res.json(formatBooking(booking));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/bookings/:id", async (req, res) => {
  try {
    const { id } = UpdateBookingParams.parse({ id: Number(req.params.id) });
    const body = UpdateBookingBody.parse(req.body);
    const [booking] = await db
      .update(bookingsTable)
      .set(body)
      .where(eq(bookingsTable.id, id))
      .returning();
    if (!booking) return res.status(404).json({ error: "Booking not found" });
    res.json(formatBooking(booking));
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

router.delete("/bookings/:id", async (req, res) => {
  try {
    const { id } = DeleteBookingParams.parse({ id: Number(req.params.id) });
    await db.delete(bookingsTable).where(eq(bookingsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

function formatBooking(b: typeof bookingsTable.$inferSelect) {
  return {
    id: b.id,
    customerName: b.customerName,
    customerPhone: b.customerPhone,
    customerEmail: b.customerEmail,
    carId: b.carId,
    carName: b.carName,
    startDate: b.startDate,
    endDate: b.endDate,
    totalDays: b.totalDays,
    totalPrice: b.totalPrice ? Number(b.totalPrice) : undefined,
    status: b.status,
    notes: b.notes,
    createdAt: b.createdAt?.toISOString(),
  };
}

export default router;

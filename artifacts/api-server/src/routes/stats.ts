import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { carsTable, bookingsTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats", async (req, res) => {
  try {
    const cars = await db.select().from(carsTable);
    const bookings = await db.select().from(bookingsTable);

    const totalCars = cars.length;
    const availableCars = cars.filter((c) => c.available).length;
    const totalBookings = bookings.length;
    const pendingBookings = bookings.filter((b) => b.status === "pending").length;
    const confirmedBookings = bookings.filter((b) => b.status === "confirmed").length;
    const completedBookings = bookings.filter((b) => b.status === "completed").length;

    const totalRevenue = bookings
      .filter((b) => b.status === "completed")
      .reduce((sum, b) => sum + (b.totalPrice ? Number(b.totalPrice) : 0), 0);

    const now = new Date();
    const monthlyRevenue = bookings
      .filter((b) => {
        const created = new Date(b.createdAt);
        return (
          b.status === "completed" &&
          created.getMonth() === now.getMonth() &&
          created.getFullYear() === now.getFullYear()
        );
      })
      .reduce((sum, b) => sum + (b.totalPrice ? Number(b.totalPrice) : 0), 0);

    res.json({
      totalCars,
      availableCars,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      completedBookings,
      totalRevenue,
      monthlyRevenue,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/stats/bookings-by-month", async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT 
        TO_CHAR(created_at, 'YYYY-MM') as month,
        COUNT(*) as count,
        COALESCE(SUM(total_price), 0) as revenue
      FROM bookings
      GROUP BY TO_CHAR(created_at, 'YYYY-MM')
      ORDER BY month DESC
      LIMIT 12
    `);
    const rows = (result.rows as Array<{ month: string; count: string; revenue: string }>).map((r) => ({
      month: r.month,
      count: Number(r.count),
      revenue: Number(r.revenue),
    }));
    res.json(rows);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/stats/cars-by-category", async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT category, COUNT(*) as count
      FROM cars
      GROUP BY category
      ORDER BY count DESC
    `);
    const rows = (result.rows as Array<{ category: string; count: string }>).map((r) => ({
      category: r.category,
      count: Number(r.count),
    }));
    res.json(rows);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

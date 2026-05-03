import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { testimonialsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateTestimonialBody, DeleteTestimonialParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/testimonials", async (req, res) => {
  try {
    const testimonials = await db.select().from(testimonialsTable);
    res.json(
      testimonials.map((t) => ({
        id: t.id,
        customerName: t.customerName,
        rating: t.rating,
        comment: t.comment,
        city: t.city,
        createdAt: t.createdAt?.toISOString(),
      }))
    );
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/testimonials", async (req, res) => {
  try {
    const body = CreateTestimonialBody.parse(req.body);
    const [t] = await db.insert(testimonialsTable).values(body).returning();
    res.status(201).json({ id: t.id, customerName: t.customerName, rating: t.rating, comment: t.comment, city: t.city, createdAt: t.createdAt?.toISOString() });
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

router.delete("/testimonials/:id", async (req, res) => {
  try {
    const { id } = DeleteTestimonialParams.parse({ id: Number(req.params.id) });
    await db.delete(testimonialsTable).where(eq(testimonialsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { siteContentTable } from "@workspace/db";
import { UpdateContentBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/content", async (req, res) => {
  try {
    const rows = await db.select().from(siteContentTable);
    if (rows.length === 0) {
      const [row] = await db
        .insert(siteContentTable)
        .values({
          heroTitle: "شركة خالد صقر لتأجير السيارات",
          heroSubtitle: "أفضل تجربة تأجير سيارات في المملكة العربية السعودية",
          aboutText: "شركة خالد صقر لتأجير السيارات، نوفر أحدث السيارات بأفضل الأسعار في المملكة العربية السعودية. خدمة متميزة منذ سنوات.",
          phone: "+966500000000",
          whatsapp: "+966500000000",
          email: "info@khalidsaqr.com",
          address: "الرياض، المملكة العربية السعودية",
          workingHours: "السبت - الخميس: 8ص - 10م",
        })
        .returning();
      return res.json(row);
    }
    res.json(rows[0]);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/content", async (req, res) => {
  try {
    const body = UpdateContentBody.parse(req.body);
    const rows = await db.select().from(siteContentTable);
    let row;
    if (rows.length === 0) {
      [row] = await db.insert(siteContentTable).values(body).returning();
    } else {
      [row] = await db
        .update(siteContentTable)
        .set(body)
        .returning();
    }
    res.json(row);
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

export default router;

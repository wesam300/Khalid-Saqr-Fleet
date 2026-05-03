import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const siteContentTable = pgTable("site_content", {
  id: serial("id").primaryKey(),
  heroTitle: text("hero_title").notNull().default("شركة خالد صقر لتأجير السيارات"),
  heroSubtitle: text("hero_subtitle"),
  aboutText: text("about_text"),
  phone: text("phone"),
  whatsapp: text("whatsapp"),
  email: text("email"),
  address: text("address"),
  workingHours: text("working_hours"),
  instagramUrl: text("instagram_url"),
  twitterUrl: text("twitter_url"),
});

export const insertSiteContentSchema = createInsertSchema(siteContentTable).omit({ id: true });
export type InsertSiteContent = z.infer<typeof insertSiteContentSchema>;
export type SiteContent = typeof siteContentTable.$inferSelect;

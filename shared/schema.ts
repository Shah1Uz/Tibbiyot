import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const medicalFacilities = pgTable("medical_facilities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  nameUz: text("name_uz").notNull(),
  nameRu: text("name_ru").notNull(),
  nameEn: text("name_en").notNull(),
  address: text("address").notNull(),
  addressUz: text("address_uz").notNull(),
  addressRu: text("address_ru").notNull(),
  addressEn: text("address_en").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  region: text("region").notNull(),
  type: text("type").notNull(), // hospital, clinic, emergency, etc.
  phone: text("phone"),
  isOpen24Hours: text("is_open_24_hours").default("false"),
  openingHours: text("opening_hours"),
  status: text("status").default("open"), // open, closed, emergency_only
});

export const regions = pgTable("regions", {
  id: varchar("id").primaryKey(),
  nameUz: text("name_uz").notNull(),
  nameRu: text("name_ru").notNull(),
  nameEn: text("name_en").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
});

export const insertMedicalFacilitySchema = createInsertSchema(medicalFacilities).omit({
  id: true,
});

export const insertRegionSchema = createInsertSchema(regions);

export type InsertMedicalFacility = z.infer<typeof insertMedicalFacilitySchema>;
export type MedicalFacility = typeof medicalFacilities.$inferSelect;
export type InsertRegion = z.infer<typeof insertRegionSchema>;
export type Region = typeof regions.$inferSelect;

// Utility types
export type Language = 'uz' | 'ru' | 'en';
export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type FacilityWithDistance = MedicalFacility & {
  distance: number;
};

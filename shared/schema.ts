import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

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

// Authentication tables for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertMedicalFacilitySchema = createInsertSchema(medicalFacilities).omit({
  id: true,
});

export const insertRegionSchema = createInsertSchema(regions);
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true, updatedAt: true });

export type InsertMedicalFacility = z.infer<typeof insertMedicalFacilitySchema>;
export type MedicalFacility = typeof medicalFacilities.$inferSelect;
export type InsertRegion = z.infer<typeof insertRegionSchema>;
export type Region = typeof regions.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

// Utility types
export type Language = 'uz' | 'ru' | 'en';
export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type FacilityWithDistance = MedicalFacility & {
  distance: number;
};

import { 
  type MedicalFacility, 
  type InsertMedicalFacility, 
  type Region, 
  type InsertRegion,
  type User,
  type UpsertUser,
  type PhoneVerification,
  type InsertPhoneVerification,
  users,
  phoneVerifications,
  medicalFacilities,
  regions
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import { IStorage } from "./storage";

export class DatabaseStorage implements IStorage {
  // Medical Facilities
  async getMedicalFacilities(): Promise<MedicalFacility[]> {
    return await db.select().from(medicalFacilities);
  }

  async getMedicalFacilitiesByRegion(region: string): Promise<MedicalFacility[]> {
    return await db.select().from(medicalFacilities).where(eq(medicalFacilities.region, region));
  }

  async createMedicalFacility(facility: InsertMedicalFacility): Promise<MedicalFacility> {
    const [created] = await db.insert(medicalFacilities).values(facility).returning();
    return created;
  }

  // Regions
  async getRegions(): Promise<Region[]> {
    return await db.select().from(regions);
  }

  async createRegion(region: InsertRegion): Promise<Region> {
    const [created] = await db.insert(regions).values(region).returning();
    return created;
  }

  // User authentication operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Phone verification operations
  async createPhoneVerification(verification: InsertPhoneVerification): Promise<PhoneVerification> {
    const [created] = await db.insert(phoneVerifications).values(verification).returning();
    return created;
  }

  async getPhoneVerification(phoneNumber: string): Promise<PhoneVerification | undefined> {
    const [verification] = await db
      .select()
      .from(phoneVerifications)
      .where(
        and(
          eq(phoneVerifications.phoneNumber, phoneNumber),
          eq(phoneVerifications.isVerified, "false")
        )
      )
      .orderBy(phoneVerifications.createdAt)
      .limit(1);
    return verification;
  }

  async verifyPhoneCode(phoneNumber: string, code: string): Promise<boolean> {
    const verification = await this.getPhoneVerification(phoneNumber);
    
    if (!verification) return false;
    
    // Check if code matches and hasn't expired
    const now = new Date();
    if (verification.verificationCode === code && verification.expiresAt > now) {
      // Mark as verified
      await db
        .update(phoneVerifications)
        .set({ isVerified: "true" })
        .where(eq(phoneVerifications.id, verification.id));
      return true;
    }
    
    return false;
  }

  async createUserFromPhone(phoneNumber: string): Promise<User> {
    const userData: UpsertUser = {
      phoneNumber,
      authMethod: "phone",
      email: null,
      firstName: null,
      lastName: null,
      profileImageUrl: null,
    };
    
    return await this.upsertUser(userData);
  }
}
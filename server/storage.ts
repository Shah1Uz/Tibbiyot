import { type MedicalFacility, type InsertMedicalFacility, type Region, type InsertRegion } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Medical Facilities
  getMedicalFacilities(): Promise<MedicalFacility[]>;
  getMedicalFacilitiesByRegion(region: string): Promise<MedicalFacility[]>;
  createMedicalFacility(facility: InsertMedicalFacility): Promise<MedicalFacility>;
  
  // Regions
  getRegions(): Promise<Region[]>;
  createRegion(region: InsertRegion): Promise<Region>;
}

export class MemStorage implements IStorage {
  private medicalFacilities: Map<string, MedicalFacility>;
  private regions: Map<string, Region>;

  constructor() {
    this.medicalFacilities = new Map();
    this.regions = new Map();
    this.initializeData();
  }

  private async initializeData() {
    // Initialize regions
    const regionData: InsertRegion[] = [
      { id: "tashkent", nameUz: "Toshkent viloyati", nameRu: "Ташкентская область", nameEn: "Tashkent Region", latitude: 41.2995, longitude: 69.2401 },
      { id: "andijon", nameUz: "Andijon viloyati", nameRu: "Андижанская область", nameEn: "Andijan Region", latitude: 40.7821, longitude: 72.3442 },
      { id: "buxoro", nameUz: "Buxoro viloyati", nameRu: "Бухарская область", nameEn: "Bukhara Region", latitude: 39.7747, longitude: 64.4286 },
      { id: "fargona", nameUz: "Farg'ona viloyati", nameRu: "Ферганская область", nameEn: "Fergana Region", latitude: 40.3834, longitude: 71.7841 },
      { id: "jizzax", nameUz: "Jizzax viloyati", nameRu: "Джизакская область", nameEn: "Jizzakh Region", latitude: 40.1158, longitude: 67.8420 },
      { id: "xorazm", nameUz: "Xorazm viloyati", nameRu: "Хорезмская область", nameEn: "Khorezm Region", latitude: 41.5267, longitude: 60.3633 },
      { id: "namangan", nameUz: "Namangan viloyati", nameRu: "Наманганская область", nameEn: "Namangan Region", latitude: 40.9983, longitude: 71.6726 },
      { id: "navoiy", nameUz: "Navoiy viloyati", nameRu: "Навоийская область", nameEn: "Navoiy Region", latitude: 40.0844, longitude: 65.3792 },
      { id: "qashqadaryo", nameUz: "Qashqadaryo viloyati", nameRu: "Кашкадарьинская область", nameEn: "Kashkadarya Region", latitude: 38.8594, longitude: 65.7887 },
      { id: "samarqand", nameUz: "Samarqand viloyati", nameRu: "Самаркандская область", nameEn: "Samarkand Region", latitude: 39.6542, longitude: 66.9597 },
      { id: "sirdaryo", nameUz: "Sirdaryo viloyati", nameRu: "Сырдарьинская область", nameEn: "Syrdarya Region", latitude: 40.8206, longitude: 68.6533 },
      { id: "surxondaryo", nameUz: "Surxondaryo viloyati", nameRu: "Сурхандарьинская область", nameEn: "Surkhandarya Region", latitude: 37.9411, longitude: 67.5783 }
    ];

    for (const region of regionData) {
      this.regions.set(region.id, { ...region });
    }

    // Initialize medical facilities for each region
    const facilityData: InsertMedicalFacility[] = [
      // Tashkent facilities
      {
        nameUz: "Respublika shoshilinch tibbiy yordam ilmiy markazi", 
        nameRu: "Республиканский научный центр экстренной медицинской помощи", 
        nameEn: "Republican Research Center of Emergency Medicine",
        name: "Republican Research Center of Emergency Medicine",
        addressUz: "Farxod ko'chasi, 2, Toshkent", 
        addressRu: "ул. Фархад, 2, Ташкент", 
        addressEn: "Farkhod Street, 2, Tashkent",
        address: "Farkhod Street, 2, Tashkent",
        latitude: 41.3111, longitude: 69.2797, region: "tashkent", type: "emergency",
        phone: "+998712605050", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Toshkent tibbiyot akademiyasi klinikasi", 
        nameRu: "Клиника Ташкентской медицинской академии", 
        nameEn: "Tashkent Medical Academy Clinic",
        name: "Tashkent Medical Academy Clinic",
        addressUz: "Farobiy ko'chasi, 2, Toshkent", 
        addressRu: "ул. Фароби, 2, Ташкент", 
        addressEn: "Farobiy Street, 2, Tashkent",
        address: "Farobiy Street, 2, Tashkent",
        latitude: 41.2832, longitude: 69.2067, region: "tashkent", type: "clinic",
        phone: "+998712418080", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "1-shahar klinik kasalxonasi", 
        nameRu: "1-я городская клиническая больница", 
        nameEn: "City Clinical Hospital #1",
        name: "City Clinical Hospital #1",
        addressUz: "Amir Temur prospekti, 28, Toshkent", 
        addressRu: "пр. Амира Тимура, 28, Ташкент", 
        addressEn: "Amir Temur Avenue, 28, Tashkent",
        address: "Amir Temur Avenue, 28, Tashkent",
        latitude: 41.3025, longitude: 69.2223, region: "tashkent", type: "hospital",
        phone: "+998712417171", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Bolalar tibbiyot markazi", 
        nameRu: "Детский медицинский центр", 
        nameEn: "Children's Medical Center",
        name: "Children's Medical Center",
        addressUz: "Navoiy ko'chasi, 45, Toshkent", 
        addressRu: "ул. Навои, 45, Ташкент", 
        addressEn: "Navoi Street, 45, Tashkent",
        address: "Navoi Street, 45, Tashkent",
        latitude: 41.3198, longitude: 69.2785, region: "tashkent", type: "clinic",
        phone: "+998712345678", isOpen24Hours: "false", openingHours: "09:00-17:00", status: "closed"
      },
      {
        nameUz: "Milliy onkologiya ilmiy markazi", 
        nameRu: "Национальный научный центр онкологии", 
        nameEn: "National Cancer Research Center",
        name: "National Cancer Research Center",
        addressUz: "Farobiy ko'chasi, 383, Toshkent", 
        addressRu: "ул. Фароби, 383, Ташкент", 
        addressEn: "Farobiy Street, 383, Tashkent",
        address: "Farobiy Street, 383, Tashkent",
        latitude: 41.2695, longitude: 69.2033, region: "tashkent", type: "hospital",
        phone: "+998712652525", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },
      // Add facilities for other regions
      {
        nameUz: "Andijon viloyat kasalxonasi", 
        nameRu: "Андижанская областная больница", 
        nameEn: "Andijan Regional Hospital",
        name: "Andijan Regional Hospital",
        addressUz: "Bobur ko'chasi, 1, Andijon", 
        addressRu: "ул. Бабур, 1, Андижан", 
        addressEn: "Bobur Street, 1, Andijan",
        address: "Bobur Street, 1, Andijan",
        latitude: 40.7821, longitude: 72.3442, region: "andijon", type: "hospital",
        phone: "+998742231010", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Buxoro viloyat kasalxonasi", 
        nameRu: "Бухарская областная больница", 
        nameEn: "Bukhara Regional Hospital",
        name: "Bukhara Regional Hospital",
        addressUz: "Mustaqillik ko'chasi, 15, Buxoro", 
        addressRu: "ул. Мустакиллик, 15, Бухара", 
        addressEn: "Mustaqillik Street, 15, Bukhara",
        address: "Mustaqillik Street, 15, Bukhara",
        latitude: 39.7747, longitude: 64.4286, region: "buxoro", type: "hospital",
        phone: "+998652234567", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      }
    ];

    for (const facility of facilityData) {
      const id = randomUUID();
      this.medicalFacilities.set(id, { ...facility, id });
    }
  }

  async getMedicalFacilities(): Promise<MedicalFacility[]> {
    return Array.from(this.medicalFacilities.values());
  }

  async getMedicalFacilitiesByRegion(region: string): Promise<MedicalFacility[]> {
    return Array.from(this.medicalFacilities.values()).filter(
      facility => facility.region === region
    );
  }

  async createMedicalFacility(insertFacility: InsertMedicalFacility): Promise<MedicalFacility> {
    const id = randomUUID();
    const facility: MedicalFacility = { ...insertFacility, id };
    this.medicalFacilities.set(id, facility);
    return facility;
  }

  async getRegions(): Promise<Region[]> {
    return Array.from(this.regions.values());
  }

  async createRegion(insertRegion: InsertRegion): Promise<Region> {
    const region: Region = { ...insertRegion };
    this.regions.set(region.id, region);
    return region;
  }
}

export const storage = new MemStorage();

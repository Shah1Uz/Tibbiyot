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
      // Tashkent Region facilities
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

      // Andijon Region facilities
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
        nameUz: "Andijon shahar poliklinikasi", 
        nameRu: "Андижанская городская поликлиника", 
        nameEn: "Andijan City Polyclinic",
        name: "Andijan City Polyclinic",
        addressUz: "Mustaqillik ko'chasi, 28, Andijon", 
        addressRu: "ул. Мустакиллик, 28, Андижан", 
        addressEn: "Mustaqillik Street, 28, Andijan",
        address: "Mustaqillik Street, 28, Andijan",
        latitude: 40.7900, longitude: 72.3500, region: "andijon", type: "clinic",
        phone: "+998742225567", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // Buxoro Region facilities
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
      },
      {
        nameUz: "Buxoro shahar markaziy kasalxonasi", 
        nameRu: "Бухарская городская центральная больница", 
        nameEn: "Bukhara City Central Hospital",
        name: "Bukhara City Central Hospital",
        addressUz: "Alpomish ko'chasi, 12, Buxoro", 
        addressRu: "ул. Алпамыш, 12, Бухара", 
        addressEn: "Alpomish Street, 12, Bukhara",
        address: "Alpomish Street, 12, Bukhara",
        latitude: 39.7800, longitude: 64.4350, region: "buxoro", type: "hospital",
        phone: "+998652298765", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },

      // Farg'ona Region facilities
      {
        nameUz: "Farg'ona viloyat kasalxonasi", 
        nameRu: "Ферганская областная больница", 
        nameEn: "Fergana Regional Hospital",
        name: "Fergana Regional Hospital",
        addressUz: "Mustaqillik ko'chasi, 10, Farg'ona", 
        addressRu: "ул. Мустакиллик, 10, Фергана", 
        addressEn: "Mustaqillik Street, 10, Fergana",
        address: "Mustaqillik Street, 10, Fergana",
        latitude: 40.3834, longitude: 71.7841, region: "fargona", type: "hospital",
        phone: "+998732244455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Farg'ona tibbiyot instituti klinikasi", 
        nameRu: "Клиника Ферганского медицинского института", 
        nameEn: "Fergana Medical Institute Clinic",
        name: "Fergana Medical Institute Clinic",
        addressUz: "Yoshlik ko'chasi, 22, Farg'ona", 
        addressRu: "ул. Ёшлик, 22, Фергана", 
        addressEn: "Yoshlik Street, 22, Fergana",
        address: "Yoshlik Street, 22, Fergana",
        latitude: 40.3900, longitude: 71.7900, region: "fargona", type: "clinic",
        phone: "+998732287654", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // Jizzax Region facilities
      {
        nameUz: "Jizzax viloyat kasalxonasi", 
        nameRu: "Джизакская областная больница", 
        nameEn: "Jizzakh Regional Hospital",
        name: "Jizzakh Regional Hospital",
        addressUz: "Sharof Rashidov ko'chasi, 5, Jizzax", 
        addressRu: "ул. Шарафа Рашидова, 5, Джизак", 
        addressEn: "Sharof Rashidov Street, 5, Jizzakh",
        address: "Sharof Rashidov Street, 5, Jizzakh",
        latitude: 40.1158, longitude: 67.8420, region: "jizzax", type: "hospital",
        phone: "+998723334455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Jizzax shahar poliklinikasi", 
        nameRu: "Джизакская городская поликлиника", 
        nameEn: "Jizzakh City Polyclinic",
        name: "Jizzakh City Polyclinic",
        addressUz: "Guliston ko'chasi, 18, Jizzax", 
        addressRu: "ул. Гулистон, 18, Джизак", 
        addressEn: "Guliston Street, 18, Jizzakh",
        address: "Guliston Street, 18, Jizzakh",
        latitude: 40.1200, longitude: 67.8500, region: "jizzax", type: "clinic",
        phone: "+998723387654", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // Xorazm Region facilities
      {
        nameUz: "Xorazm viloyat kasalxonasi", 
        nameRu: "Хорезмская областная больница", 
        nameEn: "Khorezm Regional Hospital",
        name: "Khorezm Regional Hospital",
        addressUz: "Al-Xorazmiy ko'chasi, 3, Urganch", 
        addressRu: "ул. Аль-Хорезми, 3, Ургенч", 
        addressEn: "Al-Khorezmi Street, 3, Urgench",
        address: "Al-Khorezmi Street, 3, Urgench",
        latitude: 41.5267, longitude: 60.3633, region: "xorazm", type: "hospital",
        phone: "+998622224455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Urganch shahar tibbiyot markazi", 
        nameRu: "Ургенчский городской медицинский центр", 
        nameEn: "Urgench City Medical Center",
        name: "Urgench City Medical Center",
        addressUz: "Navigatorlar ko'chasi, 12, Urganch", 
        addressRu: "ул. Навигаторлар, 12, Ургенч", 
        addressEn: "Navigatorlar Street, 12, Urgench",
        address: "Navigatorlar Street, 12, Urgench",
        latitude: 41.5300, longitude: 60.3700, region: "xorazm", type: "clinic",
        phone: "+998622298765", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },

      // Namangan Region facilities
      {
        nameUz: "Namangan viloyat kasalxonasi", 
        nameRu: "Наманганская областная больница", 
        nameEn: "Namangan Regional Hospital",
        name: "Namangan Regional Hospital",
        addressUz: "Uychi ko'chasi, 7, Namangan", 
        addressRu: "ул. Уйчи, 7, Наманган", 
        addressEn: "Uychi Street, 7, Namangan",
        address: "Uychi Street, 7, Namangan",
        latitude: 40.9983, longitude: 71.6726, region: "namangan", type: "hospital",
        phone: "+998692334455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Namangan shahar poliklinikasi №1", 
        nameRu: "Наманганская городская поликлиника №1", 
        nameEn: "Namangan City Polyclinic #1",
        name: "Namangan City Polyclinic #1",
        addressUz: "Istiqlol ko'chasi, 25, Namangan", 
        addressRu: "ул. Истиклол, 25, Наманган", 
        addressEn: "Istiqlol Street, 25, Namangan",
        address: "Istiqlol Street, 25, Namangan",
        latitude: 41.0050, longitude: 71.6800, region: "namangan", type: "clinic",
        phone: "+998692387654", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // Navoiy Region facilities
      {
        nameUz: "Navoiy viloyat kasalxonasi", 
        nameRu: "Навоийская областная больница", 
        nameEn: "Navoiy Regional Hospital",
        name: "Navoiy Regional Hospital",
        addressUz: "Galaba ko'chasi, 20, Navoiy", 
        addressRu: "ул. Галаба, 20, Навои", 
        addressEn: "Galaba Street, 20, Navoiy",
        address: "Galaba Street, 20, Navoiy",
        latitude: 40.0844, longitude: 65.3792, region: "navoiy", type: "hospital",
        phone: "+998643224455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Navoiy shahar tibbiyot markazi", 
        nameRu: "Навоийский городской медицинский центр", 
        nameEn: "Navoiy City Medical Center",
        name: "Navoiy City Medical Center",
        addressUz: "Tinchlik ko'chasi, 8, Navoiy", 
        addressRu: "ул. Тинчлик, 8, Навои", 
        addressEn: "Tinchlik Street, 8, Navoiy",
        address: "Tinchlik Street, 8, Navoiy",
        latitude: 40.0900, longitude: 65.3850, region: "navoiy", type: "clinic",
        phone: "+998643298765", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },

      // Qashqadaryo Region facilities
      {
        nameUz: "Qashqadaryo viloyat kasalxonasi", 
        nameRu: "Кашкадарьинская областная больница", 
        nameEn: "Kashkadarya Regional Hospital",
        name: "Kashkadarya Regional Hospital",
        addressUz: "Mustaqillik ko'chasi, 14, Qarshi", 
        addressRu: "ул. Мустакиллик, 14, Карши", 
        addressEn: "Mustaqillik Street, 14, Karshi",
        address: "Mustaqillik Street, 14, Karshi",
        latitude: 38.8594, longitude: 65.7887, region: "qashqadaryo", type: "hospital",
        phone: "+998753224455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Qarshi shahar markaziy kasalxonasi", 
        nameRu: "Каршинская городская центральная больница", 
        nameEn: "Karshi City Central Hospital",
        name: "Karshi City Central Hospital",
        addressUz: "Nasaf ko'chasi, 11, Qarshi", 
        addressRu: "ул. Насаф, 11, Карши", 
        addressEn: "Nasaf Street, 11, Karshi",
        address: "Nasaf Street, 11, Karshi",
        latitude: 38.8650, longitude: 65.7950, region: "qashqadaryo", type: "hospital",
        phone: "+998753298765", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },

      // Samarqand Region facilities
      {
        nameUz: "Samarqand viloyat kasalxonasi", 
        nameRu: "Самаркандская областная больница", 
        nameEn: "Samarkand Regional Hospital",
        name: "Samarkand Regional Hospital",
        addressUz: "Registon ko'chasi, 1, Samarqand", 
        addressRu: "ул. Регистон, 1, Самарканд", 
        addressEn: "Registon Street, 1, Samarkand",
        address: "Registon Street, 1, Samarkand",
        latitude: 39.6542, longitude: 66.9597, region: "samarqand", type: "hospital",
        phone: "+998662224455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Samarqand tibbiyot instituti klinikasi", 
        nameRu: "Клиника Самаркандского медицинского института", 
        nameEn: "Samarkand Medical Institute Clinic",
        name: "Samarkand Medical Institute Clinic",
        addressUz: "Amir Temur ko'chasi, 18, Samarqand", 
        addressRu: "ул. Амира Тимура, 18, Самарканд", 
        addressEn: "Amir Temur Street, 18, Samarkand",
        address: "Amir Temur Street, 18, Samarkand",
        latitude: 39.6600, longitude: 66.9700, region: "samarqand", type: "clinic",
        phone: "+998662298765", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // Sirdaryo Region facilities
      {
        nameUz: "Sirdaryo viloyat kasalxonasi", 
        nameRu: "Сырдарьинская областная больница", 
        nameEn: "Syrdarya Regional Hospital",
        name: "Syrdarya Regional Hospital",
        addressUz: "Guliston ko'chasi, 9, Guliston", 
        addressRu: "ул. Гулистон, 9, Гулистан", 
        addressEn: "Guliston Street, 9, Guliston",
        address: "Guliston Street, 9, Guliston",
        latitude: 40.8206, longitude: 68.6533, region: "sirdaryo", type: "hospital",
        phone: "+998672224455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Guliston shahar poliklinikasi", 
        nameRu: "Гулистанская городская поликлиника", 
        nameEn: "Guliston City Polyclinic",
        name: "Guliston City Polyclinic",
        addressUz: "Yangiobod ko'chasi, 15, Guliston", 
        addressRu: "ул. Янгиобод, 15, Гулистан", 
        addressEn: "Yangiobod Street, 15, Guliston",
        address: "Yangiobod Street, 15, Guliston",
        latitude: 40.8250, longitude: 68.6600, region: "sirdaryo", type: "clinic",
        phone: "+998672298765", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // Surxondaryo Region facilities
      {
        nameUz: "Surxondaryo viloyat kasalxonasi", 
        nameRu: "Сурхандарьинская областная больница", 
        nameEn: "Surkhandarya Regional Hospital",
        name: "Surkhandarya Regional Hospital",
        addressUz: "Istiqlol ko'chasi, 12, Termiz", 
        addressRu: "ул. Истиклол, 12, Термез", 
        addressEn: "Istiqlol Street, 12, Termez",
        address: "Istiqlol Street, 12, Termez",
        latitude: 37.9411, longitude: 67.5783, region: "surxondaryo", type: "hospital",
        phone: "+998762224455", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Termiz shahar markaziy kasalxonasi", 
        nameRu: "Термезская городская центральная больница", 
        nameEn: "Termez City Central Hospital",
        name: "Termez City Central Hospital",
        addressUz: "Al-Hakim At-Termiziy ko'chasi, 6, Termiz", 
        addressRu: "ул. Аль-Хаким Ат-Термизи, 6, Термез", 
        addressEn: "Al-Hakim At-Termizi Street, 6, Termez",
        address: "Al-Hakim At-Termizi Street, 6, Termez",
        latitude: 37.9450, longitude: 67.5850, region: "surxondaryo", type: "hospital",
        phone: "+998762298765", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      }
    ];

    for (const facility of facilityData) {
      const id = randomUUID();
      this.medicalFacilities.set(id, { 
        ...facility, 
        id,
        status: facility.status || "open"
      });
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
    const facility: MedicalFacility = { 
      ...insertFacility, 
      id,
      status: insertFacility.status || "open"
    };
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

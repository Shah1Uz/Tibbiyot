import { 
  type MedicalFacility, 
  type InsertMedicalFacility, 
  type Region, 
  type InsertRegion,
  type User,
  type UpsertUser,
  type PhoneVerification,
  type InsertPhoneVerification
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Medical Facilities
  getMedicalFacilities(): Promise<MedicalFacility[]>;
  getMedicalFacilitiesByRegion(region: string): Promise<MedicalFacility[]>;
  createMedicalFacility(facility: InsertMedicalFacility): Promise<MedicalFacility>;
  
  // Regions
  getRegions(): Promise<Region[]>;
  createRegion(region: InsertRegion): Promise<Region>;
  
  // User authentication operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Phone verification operations
  createPhoneVerification(verification: InsertPhoneVerification): Promise<PhoneVerification>;
  getPhoneVerification(phoneNumber: string): Promise<PhoneVerification | undefined>;
  verifyPhoneCode(phoneNumber: string, code: string): Promise<boolean>;
  createUserFromPhone(phoneNumber: string): Promise<User>;
}

export class MemStorage implements IStorage {
  private medicalFacilities: Map<string, MedicalFacility>;
  private regions: Map<string, Region>;
  private users: Map<string, User>;
  private phoneVerifications: Map<string, PhoneVerification>;

  constructor() {
    this.medicalFacilities = new Map();
    this.regions = new Map();
    this.users = new Map();
    this.phoneVerifications = new Map();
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
      },
      {
        nameUz: "Termiz tez yordam shifoxonasi", 
        nameRu: "Термезская станция скорой помощи", 
        nameEn: "Termez Emergency Medical Station",
        name: "Termez Emergency Medical Station",
        addressUz: "Amir Temur ko'chasi, 35, Termiz", 
        addressRu: "ул. Амира Тимура, 35, Термез", 
        addressEn: "Amir Temur Street, 35, Termez",
        address: "Amir Temur Street, 35, Termez",
        latitude: 37.9380, longitude: 67.5720, region: "surxondaryo", type: "emergency",
        phone: "+998762333444", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Boysun tuman kasalxonasi", 
        nameRu: "Байсунская районная больница", 
        nameEn: "Boysun District Hospital",
        name: "Boysun District Hospital",
        addressUz: "Markaziy ko'cha, 8, Boysun", 
        addressRu: "Центральная ул., 8, Байсун", 
        addressEn: "Central Street, 8, Boysun",
        address: "Central Street, 8, Boysun",
        latitude: 38.2050, longitude: 67.2100, region: "surxondaryo", type: "hospital",
        phone: "+998762445566", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // Additional facilities for Tashkent region
      {
        nameUz: "Respublika yurak-qon tomir kasalliklari markazi", 
        nameRu: "Республиканский центр кардиологии", 
        nameEn: "Republican Center of Cardiology",
        name: "Republican Center of Cardiology",
        addressUz: "Mirobod ko'chasi, 4, Toshkent", 
        addressRu: "ул. Миробод, 4, Ташкент", 
        addressEn: "Mirobod Street, 4, Tashkent",
        address: "Mirobod Street, 4, Tashkent",
        latitude: 41.2950, longitude: 69.2450, region: "tashkent", type: "hospital",
        phone: "+998712441122", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Toshkent shahar 3-poliklinikasi", 
        nameRu: "3-я городская поликлиника Ташкента", 
        nameEn: "Tashkent City Polyclinic #3",
        name: "Tashkent City Polyclinic #3",
        addressUz: "Chilonzor tumani, 15-kvartal", 
        addressRu: "Чиланзарский район, 15 квартал", 
        addressEn: "Chilanzar District, 15th Quarter",
        address: "Chilanzar District, 15th Quarter",
        latitude: 41.2750, longitude: 69.2050, region: "tashkent", type: "clinic",
        phone: "+998712556677", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Respublika neyrojarrohlik markazi", 
        nameRu: "Республиканский центр нейрохирургии", 
        nameEn: "Republican Center of Neurosurgery",
        name: "Republican Center of Neurosurgery",
        addressUz: "Qorasu ko'chasi, 12, Toshkent", 
        addressRu: "ул. Карасу, 12, Ташкент", 
        addressEn: "Qorasu Street, 12, Tashkent",
        address: "Qorasu Street, 12, Tashkent",
        latitude: 41.3200, longitude: 69.2900, region: "tashkent", type: "hospital",
        phone: "+998712667788", isOpen24Hours: "false", openingHours: "08:00-20:00", status: "open"
      },

      // Additional facilities for Andijon region
      {
        nameUz: "Andijon shahar tez yordam shifoxonasi", 
        nameRu: "Андижанская городская станция скорой помощи", 
        nameEn: "Andijan City Emergency Medical Station",
        name: "Andijan City Emergency Medical Station",
        addressUz: "Navoiy ko'chasi, 55, Andijon", 
        addressRu: "ул. Навои, 55, Андижан", 
        addressEn: "Navoiy Street, 55, Andijan",
        address: "Navoiy Street, 55, Andijan",
        latitude: 40.7850, longitude: 72.3400, region: "andijon", type: "emergency",
        phone: "+998742333555", isOpen24Hours: "true", openingHours: "24/7", status: "open"
      },
      {
        nameUz: "Xonobod tuman kasalxonasi", 
        nameRu: "Ханабадская районная больница", 
        nameEn: "Khanabad District Hospital",
        name: "Khanabad District Hospital",
        addressUz: "Amir Temur ko'chasi, 18, Xonobod", 
        addressRu: "ул. Амира Тимура, 18, Ханабад", 
        addressEn: "Amir Temur Street, 18, Khanabad",
        address: "Amir Temur Street, 18, Khanabad",
        latitude: 40.9200, longitude: 72.1000, region: "andijon", type: "hospital",
        phone: "+998742445566", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Qo'rg'ontepa tuman poliklinikasi", 
        nameRu: "Кургантепинская районная поликлиника", 
        nameEn: "Qurghontepa District Polyclinic",
        name: "Qurghontepa District Polyclinic",
        addressUz: "Mustaqillik ko'chasi, 32, Qo'rg'ontepa", 
        addressRu: "ул. Мустакиллик, 32, Кургантепа", 
        addressEn: "Mustaqillik Street, 32, Qurghontepa",
        address: "Mustaqillik Street, 32, Qurghontepa",
        latitude: 40.8300, longitude: 72.7500, region: "andijon", type: "clinic",
        phone: "+998742556677", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // Additional facilities for other regions
      {
        nameUz: "Buxoro shahar 2-son poliklinikasi", 
        nameRu: "2-я городская поликлиника Бухары", 
        nameEn: "Bukhara City Polyclinic #2",
        name: "Bukhara City Polyclinic #2",
        addressUz: "Ibn Sino ko'chasi, 25, Buxoro", 
        addressRu: "ул. Ибн Сино, 25, Бухара", 
        addressEn: "Ibn Sino Street, 25, Bukhara",
        address: "Ibn Sino Street, 25, Bukhara",
        latitude: 39.7700, longitude: 64.4200, region: "buxoro", type: "clinic",
        phone: "+998652334455", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },
      {
        nameUz: "Kogon shahar kasalxonasi", 
        nameRu: "Каганская городская больница", 
        nameEn: "Kogon City Hospital",
        name: "Kogon City Hospital",
        addressUz: "Sharq ko'chasi, 14, Kogon", 
        addressRu: "ул. Шарк, 14, Каган", 
        addressEn: "Sharq Street, 14, Kogon",
        address: "Sharq Street, 14, Kogon",
        latitude: 39.7200, longitude: 64.5600, region: "buxoro", type: "hospital",
        phone: "+998652445566", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },

      {
        nameUz: "Farg'ona shahar 2-poliklinikasi", 
        nameRu: "2-я городская поликлиника Ферганы", 
        nameEn: "Fergana City Polyclinic #2",
        name: "Fergana City Polyclinic #2",
        addressUz: "Al-Farg'oniy ko'chasi, 45, Farg'ona", 
        addressRu: "ул. Аль-Фергани, 45, Фергана", 
        addressEn: "Al-Ferghani Street, 45, Fergana",
        address: "Al-Ferghani Street, 45, Fergana",
        latitude: 40.3750, longitude: 71.7950, region: "fargona", type: "clinic",
        phone: "+998732334455", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },
      {
        nameUz: "Quva tuman kasalxonasi", 
        nameRu: "Кувинская районная больница", 
        nameEn: "Quva District Hospital",
        name: "Quva District Hospital",
        addressUz: "Markaziy ko'cha, 22, Quva", 
        addressRu: "Центральная ул., 22, Кува", 
        addressEn: "Central Street, 22, Quva",
        address: "Central Street, 22, Quva",
        latitude: 40.5200, longitude: 72.0500, region: "fargona", type: "hospital",
        phone: "+998732445566", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },

      {
        nameUz: "Zarafshon shahar kasalxonasi", 
        nameRu: "Зарафшанская городская больница", 
        nameEn: "Zarafshan City Hospital",
        name: "Zarafshan City Hospital",
        addressUz: "Mustaqillik ko'chasi, 28, Zarafshon", 
        addressRu: "ул. Мустакиллик, 28, Зарафшан", 
        addressEn: "Mustaqillik Street, 28, Zarafshan",
        address: "Mustaqillik Street, 28, Zarafshan",
        latitude: 41.5800, longitude: 64.2000, region: "navoiy", type: "hospital",
        phone: "+998643334455", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Qiziltepa tuman poliklinikasi", 
        nameRu: "Кызылтепинская районная поликлиника", 
        nameEn: "Qiziltepa District Polyclinic",
        name: "Qiziltepa District Polyclinic",
        addressUz: "Tinchlik ko'chasi, 12, Qiziltepa", 
        addressRu: "ул. Тинчлик, 12, Кызылтепа", 
        addressEn: "Tinchlik Street, 12, Qiziltepa",
        address: "Tinchlik Street, 12, Qiziltepa",
        latitude: 40.3000, longitude: 65.1500, region: "navoiy", type: "clinic",
        phone: "+998643445566", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      // More facilities for remaining regions
      {
        nameUz: "Xiva shahar kasalxonasi", 
        nameRu: "Хивинская городская больница", 
        nameEn: "Khiva City Hospital",
        name: "Khiva City Hospital",
        addressUz: "Amir Temur ko'chasi, 8, Xiva", 
        addressRu: "ул. Амира Тимура, 8, Хива", 
        addressEn: "Amir Temur Street, 8, Khiva",
        address: "Amir Temur Street, 8, Khiva",
        latitude: 41.3775, longitude: 60.3619, region: "xorazm", type: "hospital",
        phone: "+998623334455", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Bog'ot tuman poliklinikasi", 
        nameRu: "Багатская районная поликлиника", 
        nameEn: "Bog'ot District Polyclinic",
        name: "Bog'ot District Polyclinic",
        addressUz: "Markaziy ko'cha, 15, Bog'ot", 
        addressRu: "Центральная ул., 15, Багат", 
        addressEn: "Central Street, 15, Bog'ot",
        address: "Central Street, 15, Bog'ot",
        latitude: 41.1800, longitude: 60.8500, region: "xorazm", type: "clinic",
        phone: "+998623445566", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      {
        nameUz: "Pop tuman kasalxonasi", 
        nameRu: "Папская районная больница", 
        nameEn: "Pop District Hospital",
        name: "Pop District Hospital",
        addressUz: "Guliston ko'chasi, 18, Pop", 
        addressRu: "ул. Гулистон, 18, Пап", 
        addressEn: "Guliston Street, 18, Pop",
        address: "Guliston Street, 18, Pop",
        latitude: 40.8600, longitude: 71.1200, region: "namangan", type: "hospital",
        phone: "+998692445566", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Chust tuman poliklinikasi", 
        nameRu: "Чустская районная поликлиника", 
        nameEn: "Chust District Polyclinic",
        name: "Chust District Polyclinic",
        addressUz: "Tinchlik ko'chasi, 22, Chust", 
        addressRu: "ул. Тинчлик, 22, Чуст", 
        addressEn: "Tinchlik Street, 22, Chust",
        address: "Tinchlik Street, 22, Chust",
        latitude: 41.0100, longitude: 71.2300, region: "namangan", type: "clinic",
        phone: "+998692556677", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      {
        nameUz: "Zaamin tuman kasalxonasi", 
        nameRu: "Зааминская районная больница", 
        nameEn: "Zaamin District Hospital",
        name: "Zaamin District Hospital",
        addressUz: "Markaziy ko'cha, 12, Zaamin", 
        addressRu: "Центральная ул., 12, Заамин", 
        addressEn: "Central Street, 12, Zaamin",
        address: "Central Street, 12, Zaamin",
        latitude: 39.9500, longitude: 68.4000, region: "jizzax", type: "hospital",
        phone: "+998723445566", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Forish tuman poliklinikasi", 
        nameRu: "Фаришская районная поликлиника", 
        nameEn: "Forish District Polyclinic",
        name: "Forish District Polyclinic",
        addressUz: "Yoshlik ko'chasi, 8, Forish", 
        addressRu: "ул. Ёшлик, 8, Фариш", 
        addressEn: "Yoshlik Street, 8, Forish",
        address: "Yoshlik Street, 8, Forish",
        latitude: 40.3800, longitude: 67.6000, region: "jizzax", type: "clinic",
        phone: "+998723556677", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      {
        nameUz: "Kattaqo'rg'on shahar kasalxonasi", 
        nameRu: "Каттакурганская городская больница", 
        nameEn: "Kattakurgan City Hospital",
        name: "Kattakurgan City Hospital",
        addressUz: "Istiqlol ko'chasi, 25, Kattaqo'rg'on", 
        addressRu: "ул. Истиклол, 25, Каттакурган", 
        addressEn: "Istiqlol Street, 25, Kattakurgan",
        address: "Istiqlol Street, 25, Kattakurgan",
        latitude: 39.9000, longitude: 66.7500, region: "samarqand", type: "hospital",
        phone: "+998662334455", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Pastdarg'om tuman poliklinikasi", 
        nameRu: "Пастдаргомская районная поликлиника", 
        nameEn: "Pastdarg'om District Polyclinic",
        name: "Pastdarg'om District Polyclinic",
        addressUz: "Navoiy ko'chasi, 14, Pastdarg'om", 
        addressRu: "ул. Навои, 14, Пастдаргом", 
        addressEn: "Navoiy Street, 14, Pastdarg'om",
        address: "Navoiy Street, 14, Pastdarg'om",
        latitude: 39.3500, longitude: 66.7800, region: "samarqand", type: "clinic",
        phone: "+998662445566", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      {
        nameUz: "Bayaut tuman kasalxonasi", 
        nameRu: "Баяутская районная больница", 
        nameEn: "Bayaut District Hospital",
        name: "Bayaut District Hospital",
        addressUz: "Markaziy ko'cha, 6, Bayaut", 
        addressRu: "Центральная ул., 6, Баяут", 
        addressEn: "Central Street, 6, Bayaut",
        address: "Central Street, 6, Bayaut",
        latitude: 40.9000, longitude: 68.2000, region: "sirdaryo", type: "hospital",
        phone: "+998672334455", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Mirzaobod tuman poliklinikasi", 
        nameRu: "Мирзаабадская районная поликлиника", 
        nameEn: "Mirzaobod District Polyclinic",
        name: "Mirzaobod District Polyclinic",
        addressUz: "Sharq ko'chasi, 10, Mirzaobod", 
        addressRu: "ул. Шарк, 10, Мирзаабад", 
        addressEn: "Sharq Street, 10, Mirzaobod",
        address: "Sharq Street, 10, Mirzaobod",
        latitude: 40.6500, longitude: 68.8000, region: "sirdaryo", type: "clinic",
        phone: "+998672445566", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
      },

      {
        nameUz: "Shahrisabz shahar kasalxonasi", 
        nameRu: "Шахрисабзская городская больница", 
        nameEn: "Shahrisabz City Hospital",
        name: "Shahrisabz City Hospital",
        addressUz: "Amir Temur ko'chasi, 12, Shahrisabz", 
        addressRu: "ул. Амира Тимура, 12, Шахрисабз", 
        addressEn: "Amir Temur Street, 12, Shahrisabz",
        address: "Amir Temur Street, 12, Shahrisabz",
        latitude: 39.0500, longitude: 66.8300, region: "qashqadaryo", type: "hospital",
        phone: "+998753334455", isOpen24Hours: "false", openingHours: "08:00-18:00", status: "open"
      },
      {
        nameUz: "Kitob tuman poliklinikasi", 
        nameRu: "Китабская районная поликлиника", 
        nameEn: "Kitob District Polyclinic",
        name: "Kitob District Polyclinic",
        addressUz: "Guliston ko'chasi, 16, Kitob", 
        addressRu: "ул. Гулистон, 16, Китаб", 
        addressEn: "Guliston Street, 16, Kitob",
        address: "Guliston Street, 16, Kitob",
        latitude: 39.1800, longitude: 66.8800, region: "qashqadaryo", type: "clinic",
        phone: "+998753445566", isOpen24Hours: "false", openingHours: "08:00-17:00", status: "open"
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

  // User authentication operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const id = userData.id || randomUUID();
    const now = new Date();
    const user: User = {
      id,
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      phoneNumber: userData.phoneNumber || null,
      authMethod: userData.authMethod || "replit",
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(id, user);
    return user;
  }

  // Phone verification operations
  async createPhoneVerification(verification: InsertPhoneVerification): Promise<PhoneVerification> {
    const id = randomUUID();
    const phoneVerification: PhoneVerification = {
      id,
      phoneNumber: verification.phoneNumber,
      verificationCode: verification.verificationCode,
      isVerified: verification.isVerified || "false",
      expiresAt: verification.expiresAt,
      createdAt: new Date(),
    };
    this.phoneVerifications.set(id, phoneVerification);
    return phoneVerification;
  }

  async getPhoneVerification(phoneNumber: string): Promise<PhoneVerification | undefined> {
    for (const verification of this.phoneVerifications.values()) {
      if (verification.phoneNumber === phoneNumber && verification.isVerified === "false") {
        return verification;
      }
    }
    return undefined;
  }

  async verifyPhoneCode(phoneNumber: string, code: string): Promise<boolean> {
    const verification = await this.getPhoneVerification(phoneNumber);
    
    if (!verification) return false;
    
    // Check if code matches and hasn't expired
    const now = new Date();
    if (verification.verificationCode === code && verification.expiresAt > now) {
      // Mark as verified
      verification.isVerified = "true";
      this.phoneVerifications.set(verification.id, verification);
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

export const storage = new MemStorage();

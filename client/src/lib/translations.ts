export type Language = 'uz' | 'ru' | 'en';

export const translations = {
  uz: {
    // Language Selection
    appName: "Tibbiyot",
    appDescription: "Tibbiy muassasalarni qidirish",
    chooseLanguage: "Tilni tanlang",
    uzbek: "O'zbek tili",
    russian: "Rus tili", 
    english: "Ingliz tili",

    // Location Permission
    locationTitle: "Joylashuvga ruxsat",
    locationDescription: "Eng yaqin tibbiy muassasalarni topish uchun joylashuvingizga ruxsat kerak.",
    allowLocationBtn: "Joylashuvga ruxsat",
    denyLocationBtn: "Joylashuvsiz davom etish",

    // Loading
    loadingText: "Qidirilmoqda",

    // Main App
    nearestFacilities: "Sizga eng yaqin tibbiy muassasalar",
    currentLocation: "Joriy joylashuv",
    selectRegion: "Viloyat tanlang",
    
    // Facility Details
    openNow: "Hozir ochiq",
    open24Hours: "24/7 ochiq",
    closed: "Yopiq",

    // Regions
    tashkent: "Toshkent viloyati",
    andijon: "Andijon viloyati",
    buxoro: "Buxoro viloyati",
    fargona: "Farg'ona viloyati",
    jizzax: "Jizzax viloyati",
    xorazm: "Xorazm viloyati",
    namangan: "Namangan viloyati",
    navoiy: "Navoiy viloyati",
    qashqadaryo: "Qashqadaryo viloyati",
    samarqand: "Samarqand viloyati",
    sirdaryo: "Sirdaryo viloyati",
    surxondaryo: "Surxondaryo viloyati",

    // Alerts & Errors
    alertTitle: "Joylashuv kerak",
    alertMessage: "Joylashuvga ruxsat bermasangiz, yaqin atrofdagi tibbiy muassasalarni ko'ra olmaysiz.",
    okBtn: "Yaxshi",
    outsideUzbekistan: "Ilova faqat O'zbekiston hududida ishlaydi.",
    locationError: "Joylashuvni aniqlab bo'lmadi",
    noFacilities: "Tibbiy muassasalar topilmadi",

    // Distance
    meters: "m",
    kilometers: "km"
  },
  
  ru: {
    // Language Selection
    appName: "Tibbiyot",
    appDescription: "Поиск медицинских учреждений",
    chooseLanguage: "Выберите язык",
    uzbek: "Узбекский язык",
    russian: "Русский язык",
    english: "Английский язык",

    // Location Permission
    locationTitle: "Доступ к геолокации",
    locationDescription: "Нам нужен доступ к вашему местоположению, чтобы найти ближайшие медицинские учреждения.",
    allowLocationBtn: "Разрешить геолокацию",
    denyLocationBtn: "Продолжить без геолокации",

    // Loading
    loadingText: "Идет поиск",

    // Main App
    nearestFacilities: "Ближайшие медицинские учреждения",
    currentLocation: "Текущее местоположение",
    selectRegion: "Выберите область",

    // Facility Details
    openNow: "Открыто сейчас",
    open24Hours: "Открыто 24/7",
    closed: "Закрыто",

    // Regions
    tashkent: "Ташкентская область",
    andijon: "Андижанская область",
    buxoro: "Бухарская область",
    fargona: "Ферганская область",
    jizzax: "Джизакская область",
    xorazm: "Хорезмская область",
    namangan: "Наманганская область",
    navoiy: "Навоийская область",
    qashqadaryo: "Кашкадарьинская область",
    samarqand: "Самаркандская область",
    sirdaryo: "Сырдарьинская область",
    surxondaryo: "Сурхандарьинская область",

    // Alerts & Errors
    alertTitle: "Требуется геолокация",
    alertMessage: "Без доступа к местоположению мы не можем показать ближайшие медицинские учреждения.",
    okBtn: "ОК",
    outsideUzbekistan: "Приложение работает только на территории Узбекистана.",
    locationError: "Не удалось определить местоположение",
    noFacilities: "Медицинские учреждения не найдены",

    // Distance
    meters: "м",
    kilometers: "км"
  },

  en: {
    // Language Selection
    appName: "Tibbiyot",
    appDescription: "Medical Facilities Finder",
    chooseLanguage: "Choose Language",
    uzbek: "Uzbek language",
    russian: "Russian language",
    english: "English language",

    // Location Permission
    locationTitle: "Location Access",
    locationDescription: "We need access to your location to find the nearest medical facilities around you.",
    allowLocationBtn: "Allow Location",
    denyLocationBtn: "Continue without location",

    // Loading
    loadingText: "Searching",

    // Main App
    nearestFacilities: "Nearest Medical Facilities",
    currentLocation: "Current Location",
    selectRegion: "Select Region",

    // Facility Details
    openNow: "Open now",
    open24Hours: "Open 24/7",
    closed: "Closed",

    // Regions
    tashkent: "Tashkent Region",
    andijon: "Andijan Region",
    buxoro: "Bukhara Region",
    fargona: "Fergana Region",
    jizzax: "Jizzakh Region",
    xorazm: "Khorezm Region",
    namangan: "Namangan Region",
    navoiy: "Navoiy Region",
    qashqadaryo: "Kashkadarya Region",
    samarqand: "Samarkand Region",
    sirdaryo: "Syrdarya Region",
    surxondaryo: "Surkhandarya Region",

    // Alerts & Errors
    alertTitle: "Location Required",
    alertMessage: "Without location access, we cannot show nearby medical facilities.",
    okBtn: "OK",
    outsideUzbekistan: "This app works only within Uzbekistan.",
    locationError: "Could not determine location",
    noFacilities: "No medical facilities found",

    // Distance
    meters: "m",
    kilometers: "km"
  }
};

export function getTranslation(language: Language, key: string): string {
  const keys = key.split('.');
  let value: any = translations[language];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}

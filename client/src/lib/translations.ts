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
    kilometers: "km",

    // Authentication
    welcome: "Xush kelibsiz",
    login_to_continue: "Davom etish uchun tizimga kiring",
    phone: "Telefon",
    secure_google_login: "Google orqali xavfsiz kirish",
    continue_with_google: "Google orqali davom etish",
    medical_app_description: "Yaqin atrofdagi tibbiy muassasalarni topish",
    find_hospitals: "Kasalxonalarni toping",
    secure_access: "Xavfsiz kirish",
    quick_secure_access: "Tez va xavfsiz kirish",
    google_login_description: "Google akkauntingiz orqali bir tugma bosish bilan tizimga kiring",
    secure_login_notice: "Barcha ma'lumotlar xavfsiz muhofaza qilinadi",
    phone_number: "Telefon raqami",
    phone_format_hint: "+998 bilan boshlangan 13 raqamli format",
    send_verification_code: "Tasdiqlash kodini yuborish",
    sending: "Yuborilmoqda...",
    verification_code_sent: "Tasdiqlash kodi yuborildi",
    check_sms_for_code: "SMS orqali kelgan kodni tekshiring",
    code_sent_to: "Kod yuborildi:",
    verification_code: "Tasdiqlash kodi",
    verify_code: "Kodni tasdiqlash",
    verifying: "Tasdiqlanmoqda...",
    back: "Orqaga",
    login_successful: "Muvaffaqiyatli kirildi",
    welcome_to_app: "Ilovaga xush kelibsiz",
    verification_failed: "Tasdiqlash muvaffaqiyatsiz",
    invalid_phone: "Noto'g'ri telefon raqami",
    phone_format_error: "Telefon raqami +998901234567 formatida bo'lishi kerak",
    invalid_code: "Noto'g'ri kod",
    code_6_digits: "Kod 6 ta raqamdan iborat bo'lishi kerak",
    logout: "Chiqish",
    profile: "Profil"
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
    kilometers: "км",

    // Authentication
    welcome: "Добро пожаловать",
    login_to_continue: "Войдите в систему, чтобы продолжить",
    phone: "Телефон",
    secure_google_login: "Безопасный вход через Google",
    continue_with_google: "Продолжить с Google",
    medical_app_description: "Поиск ближайших медицинских учреждений",
    find_hospitals: "Найти больницы",
    secure_access: "Безопасный доступ",
    quick_secure_access: "Быстрый и безопасный доступ",
    google_login_description: "Войдите в систему одним нажатием через ваш аккаунт Google",
    secure_login_notice: "Все данные надежно защищены",
    phone_number: "Номер телефона",
    phone_format_hint: "13-значный формат, начинающийся с +998",
    send_verification_code: "Отправить код подтверждения",
    sending: "Отправка...",
    verification_code_sent: "Код подтверждения отправлен",
    check_sms_for_code: "Проверьте код в SMS",
    code_sent_to: "Код отправлен на:",
    verification_code: "Код подтверждения",
    verify_code: "Подтвердить код",
    verifying: "Подтверждение...",
    back: "Назад",
    login_successful: "Успешный вход",
    welcome_to_app: "Добро пожаловать в приложение",
    verification_failed: "Ошибка подтверждения",
    invalid_phone: "Неверный номер телефона",
    phone_format_error: "Номер телефона должен быть в формате +998901234567",
    invalid_code: "Неверный код",
    code_6_digits: "Код должен состоять из 6 цифр",
    logout: "Выйти",
    profile: "Профиль"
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
    kilometers: "km",

    // Authentication
    welcome: "Welcome",
    login_to_continue: "Log in to continue",
    phone: "Phone",
    secure_google_login: "Secure login with Google",
    continue_with_google: "Continue with Google",
    medical_app_description: "Find nearby medical facilities",
    find_hospitals: "Find hospitals",
    secure_access: "Secure access",
    quick_secure_access: "Quick and secure access",
    google_login_description: "Sign in with one click using your Google account",
    secure_login_notice: "All data is securely protected",
    phone_number: "Phone number",
    phone_format_hint: "13-digit format starting with +998",
    send_verification_code: "Send verification code",
    sending: "Sending...",
    verification_code_sent: "Verification code sent",
    check_sms_for_code: "Check your SMS for the code",
    code_sent_to: "Code sent to:",
    verification_code: "Verification code",
    verify_code: "Verify code",
    verifying: "Verifying...",
    back: "Back",
    login_successful: "Login successful",
    welcome_to_app: "Welcome to the app",
    verification_failed: "Verification failed",
    invalid_phone: "Invalid phone number",
    phone_format_error: "Phone number must be in format +998901234567",
    invalid_code: "Invalid code",
    code_6_digits: "Code must be 6 digits",
    logout: "Logout",
    profile: "Profile"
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

import type { Language } from '../types';

type TranslationKeys = {
  // Navigation
  home: string;
  explore: string;
  flights: string;
  trains: string;
  buses: string;
  football: string;
  cinema: string;
  concerts: string;
  map: string;
  weather: string;
  myTickets: string;
  favorites: string;
  profile: string;
  login: string;
  register: string;
  logout: string;
  // Search
  searchPlaceholder: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  date: string;
  returnDate: string;
  passengers: string;
  search: string;
  oneWay: string;
  roundTrip: string;
  multiCity: string;
  // Categories
  economy: string;
  comfort: string;
  business: string;
  // Common
  price: string;
  duration: string;
  book: string;
  select: string;
  cancel: string;
  confirm: string;
  loading: string;
  noResults: string;
  viewDetails: string;
  // Booking
  bookingRef: string;
  passengerInfo: string;
  payment: string;
  eTicket: string;
  bookingConfirmed: string;
  // Tagline
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  // Footer
  aboutUs: string;
  contact: string;
  terms: string;
  privacy: string;
  support: string;
};

const translations: Record<Language, TranslationKeys> = {
  en: {
    home: 'Home',
    explore: 'Explore',
    flights: 'Flights',
    trains: 'Trains',
    buses: 'Buses',
    football: 'Football',
    cinema: 'Cinema',
    concerts: 'Concerts',
    map: 'Map',
    weather: 'Weather',
    myTickets: 'My Tickets',
    favorites: 'Favorites',
    profile: 'Profile',
    login: 'Log In',
    register: 'Sign Up',
    logout: 'Log Out',
    searchPlaceholder: 'Search destinations, events, movies...',
    from: 'From',
    to: 'To',
    departure: 'Departure',
    arrival: 'Arrival',
    date: 'Date',
    returnDate: 'Return Date',
    passengers: 'Passengers',
    search: 'Search',
    oneWay: 'One Way',
    roundTrip: 'Round Trip',
    multiCity: 'Multi-City',
    economy: 'Economy',
    comfort: 'Comfort Plus',
    business: 'Business',
    price: 'Price',
    duration: 'Duration',
    book: 'Book Now',
    select: 'Select',
    cancel: 'Cancel',
    confirm: 'Confirm',
    loading: 'Loading...',
    noResults: 'No results found',
    viewDetails: 'View Details',
    bookingRef: 'Booking Reference',
    passengerInfo: 'Passenger Information',
    payment: 'Payment',
    eTicket: 'E-Ticket',
    bookingConfirmed: 'Booking Confirmed!',
    tagline: 'YOUR WORLD. ONE TICKET.',
    heroTitle: 'Travel the World with TICKETON',
    heroSubtitle: 'Flights, trains, buses, concerts, cinema & football — all in one place.',
    aboutUs: 'About Us',
    contact: 'Contact',
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    support: 'Support',
  },
  ru: {
    home: 'Главная',
    explore: 'Обзор',
    flights: 'Авиабилеты',
    trains: 'Поезда',
    buses: 'Автобусы',
    football: 'Футбол',
    cinema: 'Кино',
    concerts: 'Концерты',
    map: 'Карта',
    weather: 'Погода',
    myTickets: 'Мои билеты',
    favorites: 'Избранное',
    profile: 'Профиль',
    login: 'Войти',
    register: 'Регистрация',
    logout: 'Выйти',
    searchPlaceholder: 'Поиск направлений, событий, фильмов...',
    from: 'Откуда',
    to: 'Куда',
    departure: 'Отправление',
    arrival: 'Прибытие',
    date: 'Дата',
    returnDate: 'Дата возврата',
    passengers: 'Пассажиры',
    search: 'Найти',
    oneWay: 'В одну сторону',
    roundTrip: 'Туда и обратно',
    multiCity: 'Несколько городов',
    economy: 'Эконом',
    comfort: 'Комфорт Плюс',
    business: 'Бизнес',
    price: 'Цена',
    duration: 'Время в пути',
    book: 'Забронировать',
    select: 'Выбрать',
    cancel: 'Отмена',
    confirm: 'Подтвердить',
    loading: 'Загрузка...',
    noResults: 'Ничего не найдено',
    viewDetails: 'Подробнее',
    bookingRef: 'Номер бронирования',
    passengerInfo: 'Данные пассажира',
    payment: 'Оплата',
    eTicket: 'Электронный билет',
    bookingConfirmed: 'Бронирование подтверждено!',
    tagline: 'ВАШ МИР. ОДИН БИЛЕТ.',
    heroTitle: 'Путешествуйте по миру с TICKETON',
    heroSubtitle: 'Авиабилеты, поезда, автобусы, концерты, кино и футбол — всё в одном месте.',
    aboutUs: 'О нас',
    contact: 'Контакты',
    terms: 'Условия использования',
    privacy: 'Политика конфиденциальности',
    support: 'Поддержка',
  },
  uz: {
    home: 'Bosh sahifa',
    explore: 'Ko\'rib chiqish',
    flights: 'Aviachiptalar',
    trains: 'Poyezdlar',
    buses: 'Avtobuslar',
    football: 'Futbol',
    cinema: 'Kino',
    concerts: 'Konsertlar',
    map: 'Xarita',
    weather: 'Ob-havo',
    myTickets: 'Chiptalarim',
    favorites: 'Sevimlilar',
    profile: 'Profil',
    login: 'Kirish',
    register: 'Ro\'yxatdan o\'tish',
    logout: 'Chiqish',
    searchPlaceholder: 'Yo\'nalishlar, tadbirlar, filmlar qidirish...',
    from: 'Qayerdan',
    to: 'Qayerga',
    departure: 'Jo\'nash',
    arrival: 'Kelish',
    date: 'Sana',
    returnDate: 'Qaytish sanasi',
    passengers: 'Yo\'lovchilar',
    search: 'Qidirish',
    oneWay: 'Bir tomonlama',
    roundTrip: 'Borib-kelish',
    multiCity: 'Bir nechta shahar',
    economy: 'Ekonom',
    comfort: 'Komfort Plus',
    business: 'Biznes',
    price: 'Narx',
    duration: 'Vaqt',
    book: 'Band qilish',
    select: 'Tanlash',
    cancel: 'Bekor qilish',
    confirm: 'Tasdiqlash',
    loading: 'Yuklanmoqda...',
    noResults: 'Natija topilmadi',
    viewDetails: 'Batafsil',
    bookingRef: 'Bandlov raqami',
    passengerInfo: 'Yo\'lovchi ma\'lumotlari',
    payment: 'To\'lov',
    eTicket: 'E-chipta',
    bookingConfirmed: 'Bandlov tasdiqlandi!',
    tagline: 'SIZNING DUNYONGIZ. BITTA CHIPTA.',
    heroTitle: 'TICKETON bilan dunyoni sayohat qiling',
    heroSubtitle: 'Aviachiptalar, poyezdlar, avtobuslar, konsertlar, kino va futbol — hammasi bir joyda.',
    aboutUs: 'Biz haqimizda',
    contact: 'Aloqa',
    terms: 'Foydalanish shartlari',
    privacy: 'Maxfiylik siyosati',
    support: 'Qo\'llab-quvvatlash',
  },
};

export const t = (key: keyof TranslationKeys, lang: Language): string => {
  return translations[lang][key] || translations.en[key];
};

export default translations;

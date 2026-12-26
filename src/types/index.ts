// ============= TICKETON TYPE DEFINITIONS =============

export type TicketCategory = 'flights' | 'trains' | 'buses' | 'football' | 'cinema' | 'concerts';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'expired' | 'refunded';

export type FlightClass = 'economy' | 'comfort' | 'business';

export type Language = 'en' | 'ru' | 'uz';

export type Currency = 'USD' | 'EUR' | 'UZS';

export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Passenger {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nationality: string;
  passportNumber: string;
  passportExpiry: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  code: string;
  image: string;
  lat: number;
  lng: number;
  description: string;
}

export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departure: string;
  arrival: string;
  duration: string;
  stops: number;
  price: number;
  currency: string;
  class: FlightClass;
  aircraft: string;
  baggage: string;
}

export interface Train {
  id: string;
  operator: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  currency: string;
  wagonType: string;
  available: number;
}

export interface Bus {
  id: string;
  operator: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  currency: string;
  seats: number;
  amenities: string[];
}

export interface FootballMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  stadium: string;
  city: string;
  date: string;
  time: string;
  league: string;
  prices: { standard: number; premium: number; vip: number };
  currency: string;
  image: string;
}

export interface Movie {
  id: string;
  title: string;
  poster: string;
  genre: string[];
  duration: string;
  rating: number;
  language: string;
  format: ('2D' | '3D' | 'IMAX')[];
  cinema: string;
  showtimes: string[];
  description: string;
}

export interface Concert {
  id: string;
  artist: string;
  image: string;
  venue: string;
  city: string;
  date: string;
  time: string;
  genre: string;
  prices: { standard: number; premium: number; vip: number };
  currency: string;
  available: boolean;
}

export interface Booking {
  id: string;
  reference: string;
  userId: string;
  category: TicketCategory;
  itemId: string;
  itemTitle: string;
  passengers: Passenger[];
  status: BookingStatus;
  totalPrice: number;
  currency: string;
  date: string;
  createdAt: string;
}

export interface WeatherForecast {
  date: string;
  temp: number;
  condition: string;
  icon: string;
  humidity: number;
  wind: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

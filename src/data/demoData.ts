import type { Flight, Train, Bus, FootballMatch, Movie, Concert, Destination } from '../types';

// ============= DESTINATIONS =============
export const destinations: Destination[] = [
  { id: 'd1', name: 'Tashkent', country: 'Uzbekistan', code: 'TAS', image: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=800&q=80', lat: 41.2995, lng: 69.2401, description: 'Capital city of Uzbekistan' },
  { id: 'd2', name: 'Samarkand', country: 'Uzbekistan', code: 'SKD', image: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=800&q=80', lat: 39.6542, lng: 66.9597, description: 'Ancient Silk Road city' },
  { id: 'd3', name: 'Dubai', country: 'UAE', code: 'DXB', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80', lat: 25.2048, lng: 55.2708, description: 'Modern metropolis in the desert' },
  { id: 'd4', name: 'Istanbul', country: 'Turkey', code: 'IST', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80', lat: 41.0082, lng: 28.9784, description: 'Where East meets West' },
  { id: 'd5', name: 'Moscow', country: 'Russia', code: 'SVO', image: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=800&q=80', lat: 55.7558, lng: 37.6173, description: 'Historic capital of Russia' },
  { id: 'd6', name: 'London', country: 'UK', code: 'LHR', image: 'https://images.unsplash.com/photo-1513635269975-eb7a7486666b?w=800&q=80', lat: 51.5074, lng: -0.1278, description: 'Iconic European capital' },
  { id: 'd7', name: 'Paris', country: 'France', code: 'CDG', image: 'https://images.unsplash.com/photo-1502602682916-037bb0d9e3b1?w=800&q=80', lat: 48.8566, lng: 2.3522, description: 'City of Light' },
  { id: 'd8', name: 'New York', country: 'USA', code: 'JFK', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80', lat: 40.7128, lng: -74.0060, description: 'The city that never sleeps' },
  { id: 'd9', name: 'Tokyo', country: 'Japan', code: 'NRT', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', lat: 35.6762, lng: 139.6503, description: 'Futuristic metropolis' },
  { id: 'd10', name: 'Bangkok', country: 'Thailand', code: 'BKK', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80', lat: 13.7563, lng: 100.5018, description: 'Vibrant Southeast Asian capital' },
  { id: 'd11', name: 'Seoul', country: 'South Korea', code: 'ICN', image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80', lat: 37.5665, lng: 126.9780, description: 'Dynamic Korean capital' },
  { id: 'd12', name: 'Singapore', country: 'Singapore', code: 'SIN', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80', lat: 1.3521, lng: 103.8198, description: 'Garden city-state' },
  { id: 'd13', name: 'Berlin', country: 'Germany', code: 'BER', image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&q=80', lat: 52.5200, lng: 13.4050, description: 'Historic German capital' },
  { id: 'd14', name: 'Rome', country: 'Italy', code: 'FCO', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80', lat: 41.9028, lng: 12.4964, description: 'Eternal City' },
  { id: 'd15', name: 'Barcelona', country: 'Spain', code: 'BCN', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80', lat: 41.3851, lng: 2.1734, description: 'Catalonian gem' },
  { id: 'd16', name: 'Amsterdam', country: 'Netherlands', code: 'AMS', image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80', lat: 52.3676, lng: 4.9041, description: 'Canal city of culture' },
  { id: 'd17', name: 'Bukhara', country: 'Uzbekistan', code: 'BHK', image: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=800&q=80', lat: 39.7747, lng: 64.4286, description: 'Sacred city of learning' },
  { id: 'd18', name: 'Almaty', country: 'Kazakhstan', code: 'ALA', image: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?w=800&q=80', lat: 43.2220, lng: 76.8512, description: 'Cultural capital of Kazakhstan' },
];

// ============= FLIGHTS =============
export const flights: Flight[] = [
  { id: 'f1', airline: 'Uzbekistan Airways', airlineLogo: '🇺🇿', from: 'Tashkent', fromCode: 'TAS', to: 'Dubai', toCode: 'DXB', departure: '2026-02-15T08:30', arrival: '2026-02-15T11:45', duration: '3h 15m', stops: 0, price: 320, currency: 'USD', class: 'economy', aircraft: 'Boeing 787', baggage: '23kg' },
  { id: 'f2', airline: 'Turkish Airlines', airlineLogo: '🇹🇷', from: 'Tashkent', fromCode: 'TAS', to: 'Istanbul', toCode: 'IST', departure: '2026-02-15T14:00', arrival: '2026-02-15T17:30', duration: '4h 30m', stops: 0, price: 280, currency: 'USD', class: 'economy', aircraft: 'Airbus A330', baggage: '23kg' },
  { id: 'f3', airline: 'Aeroflot', airlineLogo: '🇷🇺', from: 'Tashkent', fromCode: 'TAS', to: 'Moscow', toCode: 'SVO', departure: '2026-02-16T06:00', arrival: '2026-02-16T08:45', duration: '3h 45m', stops: 0, price: 250, currency: 'USD', class: 'economy', aircraft: 'Airbus A320', baggage: '23kg' },
  { id: 'f4', airline: 'Emirates', airlineLogo: '🇦🇪', from: 'Dubai', fromCode: 'DXB', to: 'London', toCode: 'LHR', departure: '2026-02-16T02:00', arrival: '2026-02-16T06:30', duration: '7h 30m', stops: 0, price: 650, currency: 'USD', class: 'business', aircraft: 'Boeing 777', baggage: '40kg' },
  { id: 'f5', airline: 'Air France', airlineLogo: '🇫🇷', from: 'Paris', fromCode: 'CDG', to: 'New York', toCode: 'JFK', departure: '2026-02-17T10:00', arrival: '2026-02-17T13:00', duration: '8h 00m', stops: 0, price: 720, currency: 'USD', class: 'business', aircraft: 'Boeing 787', baggage: '40kg' },
  { id: 'f6', airline: 'Korean Air', airlineLogo: '🇰🇷', from: 'Seoul', fromCode: 'ICN', to: 'Tokyo', toCode: 'NRT', departure: '2026-02-17T09:00', arrival: '2026-02-17T11:30', duration: '2h 30m', stops: 0, price: 180, currency: 'USD', class: 'economy', aircraft: 'Airbus A321', baggage: '23kg' },
  { id: 'f7', airline: 'Singapore Airlines', airlineLogo: '🇸🇬', from: 'Singapore', fromCode: 'SIN', to: 'Bangkok', toCode: 'BKK', departure: '2026-02-18T07:00', arrival: '2026-02-18T08:30', duration: '2h 30m', stops: 0, price: 150, currency: 'USD', class: 'economy', aircraft: 'Boeing 737', baggage: '23kg' },
  { id: 'f8', airline: 'Lufthansa', airlineLogo: '🇩🇪', from: 'Berlin', fromCode: 'BER', to: 'Rome', toCode: 'FCO', departure: '2026-02-18T15:00', arrival: '2026-02-18T17:15', duration: '2h 15m', stops: 0, price: 190, currency: 'USD', class: 'comfort', aircraft: 'Airbus A320', baggage: '30kg' },
  { id: 'f9', airline: 'British Airways', airlineLogo: '🇬🇧', from: 'London', fromCode: 'LHR', to: 'Barcelona', toCode: 'BCN', departure: '2026-02-19T08:00', arrival: '2026-02-19T11:20', duration: '2h 20m', stops: 0, price: 210, currency: 'USD', class: 'economy', aircraft: 'Airbus A319', baggage: '23kg' },
  { id: 'f10', airline: 'KLM', airlineLogo: '🇳🇱', from: 'Amsterdam', fromCode: 'AMS', to: 'Tashkent', toCode: 'TAS', departure: '2026-02-19T22:00', arrival: '2026-02-20T07:30', duration: '6h 30m', stops: 0, price: 380, currency: 'USD', class: 'economy', aircraft: 'Boeing 737', baggage: '23kg' },
  { id: 'f11', airline: 'Qatar Airways', airlineLogo: '🇶🇦', from: 'Tashkent', fromCode: 'TAS', to: 'Tokyo', toCode: 'NRT', departure: '2026-02-20T01:00', arrival: '2026-02-20T18:00', duration: '11h 00m', stops: 1, price: 890, currency: 'USD', class: 'business', aircraft: 'Boeing 777', baggage: '40kg' },
  { id: 'f12', airline: 'Uzbekistan Airways', airlineLogo: '🇺🇿', from: 'Samarkand', fromCode: 'SKD', to: 'Moscow', toCode: 'SVO', departure: '2026-02-20T12:00', arrival: '2026-02-20T15:00', duration: '4h 00m', stops: 0, price: 270, currency: 'USD', class: 'economy', aircraft: 'Airbus A320', baggage: '23kg' },
  { id: 'f13', airline: 'Turkish Airlines', airlineLogo: '🇹🇷', from: 'Istanbul', fromCode: 'IST', to: 'Dubai', toCode: 'DXB', departure: '2026-02-21T06:30', arrival: '2026-02-21T11:00', duration: '4h 30m', stops: 0, price: 310, currency: 'USD', class: 'comfort', aircraft: 'Boeing 737', baggage: '30kg' },
  { id: 'f14', airline: 'Japan Airlines', airlineLogo: '🇯🇵', from: 'Tokyo', fromCode: 'NRT', to: 'Seoul', toCode: 'ICN', departure: '2026-02-21T16:00', arrival: '2026-02-21T18:30', duration: '2h 30m', stops: 0, price: 200, currency: 'USD', class: 'economy', aircraft: 'Boeing 787', baggage: '23kg' },
  { id: 'f15', airline: 'Thai Airways', airlineLogo: '🇹🇭', from: 'Bangkok', fromCode: 'BKK', to: 'Singapore', toCode: 'SIN', departure: '2026-02-22T10:00', arrival: '2026-02-22T13:15', duration: '2h 15m', stops: 0, price: 160, currency: 'USD', class: 'economy', aircraft: 'Airbus A350', baggage: '23kg' },
];

// ============= TRAINS =============
export const trains: Train[] = [
  { id: 't1', operator: 'Afrosiyob', from: 'Tashkent', fromCode: 'TAS', to: 'Samarkand', toCode: 'SKD', departure: '2026-02-15T08:00', arrival: '2026-02-15T10:10', duration: '2h 10m', price: 25, currency: 'USD', wagonType: 'Business', available: 42 },
  { id: 't2', operator: 'Afrosiyob', from: 'Tashkent', fromCode: 'TAS', to: 'Bukhara', toCode: 'BHK', departure: '2026-02-15T16:00', arrival: '2026-02-15T20:28', duration: '4h 28m', price: 35, currency: 'USD', wagonType: 'Economy', available: 120 },
  { id: 't3', operator: 'Sharq', from: 'Samarkand', fromCode: 'SKD', to: 'Bukhara', toCode: 'BHK', departure: '2026-02-16T09:00', arrival: '2026-02-16T11:20', duration: '2h 20m', price: 15, currency: 'USD', wagonType: 'Economy', available: 85 },
  { id: 't4', operator: 'Talgo 250', from: 'Madrid', fromCode: 'MAD', to: 'Barcelona', toCode: 'BCN', departure: '2026-02-16T07:00', arrival: '2026-02-16T09:30', duration: '2h 30m', price: 65, currency: 'USD', wagonType: 'Preferente', available: 30 },
  { id: 't5', operator: 'Eurostar', from: 'London', fromCode: 'STP', to: 'Paris', toCode: 'PNO', departure: '2026-02-17T06:30', arrival: '2026-02-17T09:47', duration: '2h 17m', price: 120, currency: 'USD', wagonType: 'Standard', available: 55 },
  { id: 't6', operator: 'Deutsche Bahn', from: 'Berlin', fromCode: 'BLN', to: 'Amsterdam', toCode: 'AMS', departure: '2026-02-17T08:00', arrival: '2026-02-17T14:30', duration: '6h 30m', price: 85, currency: 'USD', wagonType: 'First Class', available: 20 },
  { id: 't7', operator: 'Trenitalia', from: 'Rome', fromCode: 'ROM', to: 'Milan', toCode: 'MIL', departure: '2026-02-18T07:00', arrival: '2026-02-18T10:00', duration: '3h 00m', price: 55, currency: 'USD', wagonType: 'Business', available: 38 },
  { id: 't8', operator: 'Sapsan', from: 'Moscow', fromCode: 'MOW', to: 'St Petersburg', toCode: 'LED', departure: '2026-02-18T06:00', arrival: '2026-02-18T10:00', duration: '4h 00m', price: 70, currency: 'USD', wagonType: 'Business', available: 15 },
  { id: 't9', operator: 'Shinkansen', from: 'Tokyo', fromCode: 'TYO', to: 'Osaka', toCode: 'OSA', departure: '2026-02-19T07:30', arrival: '2026-02-19T10:00', duration: '2h 30m', price: 130, currency: 'USD', wagonType: 'Green Car', available: 25 },
  { id: 't10', operator: 'KTX', from: 'Seoul', fromCode: 'SEL', to: 'Busan', toCode: 'PUS', departure: '2026-02-19T09:00', arrival: '2026-02-19T11:30', duration: '2h 30m', price: 45, currency: 'USD', wagonType: 'Standard', available: 60 },
];

// ============= BUSES =============
export const buses: Bus[] = [
  { id: 'b1', operator: 'Samavto Trans', from: 'Tashkent', to: 'Samarkand', departure: '2026-02-15T07:00', arrival: '2026-02-15T11:30', duration: '4h 30m', price: 12, currency: 'USD', seats: 35, amenities: ['WiFi', 'AC', 'USB'] },
  { id: 'b2', operator: 'UzBus', from: 'Tashkent', to: 'Bukhara', departure: '2026-02-15T09:00', arrival: '2026-02-15T16:00', duration: '7h 00m', price: 18, currency: 'USD', seats: 28, amenities: ['WiFi', 'AC', 'Meals'] },
  { id: 'b3', operator: 'FlixBus', from: 'Berlin', to: 'Amsterdam', departure: '2026-02-16T08:00', arrival: '2026-02-16T15:00', duration: '7h 00m', price: 35, currency: 'USD', seats: 42, amenities: ['WiFi', 'AC', 'Power', 'Toilet'] },
  { id: 'b4', operator: 'Eurolines', from: 'Paris', to: 'Barcelona', departure: '2026-02-16T22:00', arrival: '2026-02-17T14:00', duration: '16h 00m', price: 55, currency: 'USD', seats: 20, amenities: ['WiFi', 'AC', 'Meals', 'Reclining Seats'] },
  { id: 'b5', operator: 'Megabus', from: 'London', to: 'Edinburgh', departure: '2026-02-17T06:00', arrival: '2026-02-17T14:00', duration: '8h 00m', price: 25, currency: 'USD', seats: 48, amenities: ['WiFi', 'AC', 'USB'] },
  { id: 'b6', operator: 'Seoul Bus', from: 'Seoul', to: 'Busan', departure: '2026-02-17T07:00', arrival: '2026-02-17T11:00', duration: '4h 00m', price: 20, currency: 'USD', seats: 30, amenities: ['WiFi', 'AC', 'USB', 'Snacks'] },
  { id: 'b7', operator: 'Samavto Trans', from: 'Samarkand', to: 'Bukhara', departure: '2026-02-18T08:00', arrival: '2026-02-18T10:30', duration: '2h 30m', price: 8, currency: 'USD', seats: 40, amenities: ['AC'] },
  { id: 'b8', operator: 'Baltour', from: 'Rome', to: 'Naples', departure: '2026-02-18T10:00', arrival: '2026-02-18T12:30', duration: '2h 30m', price: 15, currency: 'USD', seats: 35, amenities: ['WiFi', 'AC', 'USB'] },
];

// ============= FOOTBALL MATCHES =============
export const footballMatches: FootballMatch[] = [
  { id: 'fb1', homeTeam: 'Real Madrid', awayTeam: 'Barcelona', homeLogo: '⚪', awayLogo: '🔵🔴', stadium: 'Santiago Bernabéu', city: 'Madrid', date: '2026-03-15', time: '21:00', league: 'La Liga', prices: { standard: 150, premium: 350, vip: 800 }, currency: 'USD', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80' },
  { id: 'fb2', homeTeam: 'Manchester United', awayTeam: 'Liverpool', homeLogo: '🔴', awayLogo: '🔴', stadium: 'Old Trafford', city: 'Manchester', date: '2026-03-22', time: '17:30', league: 'Premier League', prices: { standard: 120, premium: 280, vip: 650 }, currency: 'USD', image: 'https://images.unsplash.com/photo-1489944440615-453823487a8e?w=800&q=80' },
  { id: 'fb3', homeTeam: 'Bayern Munich', awayTeam: 'Borussia Dortmund', homeLogo: '🔴', awayLogo: '🟡', stadium: 'Allianz Arena', city: 'Munich', date: '2026-04-05', time: '18:30', league: 'Bundesliga', prices: { standard: 100, premium: 250, vip: 600 }, currency: 'USD', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80' },
  { id: 'fb4', homeTeam: 'PSG', awayTeam: 'Marseille', homeLogo: '🔵🔴', awayLogo: '⚪🔵', stadium: 'Parc des Princes', city: 'Paris', date: '2026-03-29', time: '20:45', league: 'Ligue 1', prices: { standard: 90, premium: 220, vip: 500 }, currency: 'USD', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80' },
  { id: 'fb5', homeTeam: 'Juventus', awayTeam: 'AC Milan', homeLogo: '⚪⚫', awayLogo: '🔴⚫', stadium: 'Allianz Stadium', city: 'Turin', date: '2026-04-12', time: '20:45', league: 'Serie A', prices: { standard: 85, premium: 200, vip: 480 }, currency: 'USD', image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80' },
  { id: 'fb6', homeTeam: 'Pakhtakor', awayTeam: 'Nasaf', homeLogo: '🟡', awayLogo: '🟢', stadium: 'Pakhtakor Markaziy', city: 'Tashkent', date: '2026-03-08', time: '19:00', league: 'Super League', prices: { standard: 15, premium: 40, vip: 100 }, currency: 'USD', image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=80' },
  { id: 'fb7', homeTeam: 'Arsenal', awayTeam: 'Chelsea', homeLogo: '🔴', awayLogo: '🔵', stadium: 'Emirates Stadium', city: 'London', date: '2026-04-19', time: '16:30', league: 'Premier League', prices: { standard: 130, premium: 300, vip: 700 }, currency: 'USD', image: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=800&q=80' },
  { id: 'fb8', homeTeam: 'Atletico Madrid', awayTeam: 'Sevilla', homeLogo: '🔴⚪', awayLogo: '⚪🔴', stadium: 'Metropolitano', city: 'Madrid', date: '2026-04-26', time: '21:00', league: 'La Liga', prices: { standard: 80, premium: 190, vip: 450 }, currency: 'USD', image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&q=80' },
];

// ============= MOVIES =============
export const movies: Movie[] = [
  { id: 'm1', title: 'The Last Horizon', poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=80', genre: ['Sci-Fi', 'Adventure'], duration: '2h 28m', rating: 8.4, language: 'English', format: ['2D', 'IMAX'], cinema: 'Cinema City', showtimes: ['10:00', '13:30', '17:00', '20:30'], description: 'A breathtaking journey to the edge of the universe.' },
  { id: 'm2', title: 'Midnight in Samarkand', poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80', genre: ['Drama', 'History'], duration: '2h 15m', rating: 7.8, language: 'Uzbek', format: ['2D'], cinema: 'Navoi Cinema', showtimes: ['11:00', '15:00', '19:00'], description: 'A historical epic set in the heart of the Silk Road.' },
  { id: 'm3', title: 'Neon Dreams', poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80', genre: ['Action', 'Thriller'], duration: '1h 58m', rating: 7.2, language: 'English', format: ['2D', '3D', 'IMAX'], cinema: 'Megaplanet', showtimes: ['12:00', '15:30', '19:00', '22:00'], description: 'In a neon-lit future, one hacker fights for freedom.' },
  { id: 'm4', title: 'The Silent Garden', poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80', genre: ['Romance', 'Drama'], duration: '2h 05m', rating: 8.1, language: 'English', format: ['2D'], cinema: 'Cinema City', showtimes: ['10:30', '14:00', '18:00', '21:00'], description: 'A touching love story that transcends time.' },
  { id: 'm5', title: 'Quantum Break', poster: 'https://images.unsplash.com/photo-1594909122845-10baa6808497?w=400&q=80', genre: ['Sci-Fi', 'Action'], duration: '2h 20m', rating: 7.9, language: 'English', format: ['3D', 'IMAX'], cinema: 'Megaplanet', showtimes: ['11:00', '14:30', '18:00', '21:30'], description: 'When time itself becomes the enemy.' },
  { id: 'm6', title: 'Ocean\'s Whisper', poster: 'https://images.unsplash.com/photo-1518676590747-1e3dcf5a05be?w=400&q=80', genre: ['Documentary'], duration: '1h 45m', rating: 8.6, language: 'English', format: ['2D', 'IMAX'], cinema: 'Cinema City', showtimes: ['13:00', '17:00'], description: 'Explore the deepest mysteries of our oceans.' },
  { id: 'm7', title: 'Shadow Protocol', poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&q=80', genre: ['Thriller', 'Mystery'], duration: '2h 10m', rating: 7.5, language: 'English', format: ['2D'], cinema: 'Navoi Cinema', showtimes: ['12:30', '16:00', '20:00'], description: 'A spy thriller that will keep you guessing.' },
  { id: 'm8', title: 'The Great Expedition', poster: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&q=80', genre: ['Adventure', 'Family'], duration: '1h 55m', rating: 7.7, language: 'English', format: ['2D', '3D'], cinema: 'Megaplanet', showtimes: ['10:00', '13:00', '16:00', '19:00'], description: 'An unforgettable family adventure across continents.' },
];

// ============= CONCERTS =============
export const concerts: Concert[] = [
  { id: 'c1', artist: 'The Weeknd', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', venue: 'Hisense Arena', city: 'London', date: '2026-04-10', time: '20:00', genre: 'Pop/R&B', prices: { standard: 85, premium: 180, vip: 450 }, currency: 'USD', available: true },
  { id: 'c2', artist: 'Coldplay', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80', venue: 'O2 Arena', city: 'London', date: '2026-05-15', time: '19:30', genre: 'Alternative Rock', prices: { standard: 95, premium: 200, vip: 500 }, currency: 'USD', available: true },
  { id: 'c3', artist: 'Dua Lipa', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80', venue: 'AccorHotels Arena', city: 'Paris', date: '2026-04-22', time: '21:00', genre: 'Pop', prices: { standard: 75, premium: 160, vip: 400 }, currency: 'USD', available: true },
  { id: 'c4', artist: 'Ed Sheeran', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', venue: 'Wembley Stadium', city: 'London', date: '2026-06-01', time: '19:00', genre: 'Pop/Acoustic', prices: { standard: 70, premium: 150, vip: 380 }, currency: 'USD', available: true },
  { id: 'c5', artist: 'BTS', image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80', venue: 'Tokyo Dome', city: 'Tokyo', date: '2026-05-20', time: '19:00', genre: 'K-Pop', prices: { standard: 120, premium: 250, vip: 600 }, currency: 'USD', available: true },
  { id: 'c6', artist: 'Ariana Grande', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', venue: 'Madison Square Garden', city: 'New York', date: '2026-07-12', time: '20:00', genre: 'Pop', prices: { standard: 100, premium: 220, vip: 550 }, currency: 'USD', available: true },
  { id: 'c7', artist: 'Imagine Dragons', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&q=80', venue: 'Olympiastadion', city: 'Berlin', date: '2026-06-18', time: '20:30', genre: 'Alternative Rock', prices: { standard: 80, premium: 170, vip: 420 }, currency: 'USD', available: true },
  { id: 'c8', artist: 'Sevinch Mo\'minova', image: 'https://images.unsplash.com/photo-1571974599782-87624638275e?w=800&q=80', venue: 'Humo Arena', city: 'Tashkent', date: '2026-03-25', time: '19:00', genre: 'Pop', prices: { standard: 30, premium: 70, vip: 150 }, currency: 'USD', available: true },
];

// ============= WEATHER (Demo) =============
export const demoWeather = [
  { date: '2026-02-15', temp: 8, condition: 'Partly Cloudy', icon: '⛅', humidity: 65, wind: 12 },
  { date: '2026-02-16', temp: 10, condition: 'Sunny', icon: '☀️', humidity: 55, wind: 8 },
  { date: '2026-02-17', temp: 12, condition: 'Sunny', icon: '☀️', humidity: 50, wind: 10 },
  { date: '2026-02-18', temp: 9, condition: 'Cloudy', icon: '☁️', humidity: 70, wind: 15 },
  { date: '2026-02-19', temp: 7, condition: 'Light Rain', icon: '🌧️', humidity: 80, wind: 20 },
  { date: '2026-02-20', temp: 11, condition: 'Partly Cloudy', icon: '⛅', humidity: 60, wind: 12 },
  { date: '2026-02-21', temp: 13, condition: 'Sunny', icon: '☀️', humidity: 45, wind: 8 },
];

export const formatPrice = (price: number, currency: string): string => {
  if (currency === 'USD') return `$${price}`;
  if (currency === 'EUR') return `€${price}`;
  if (currency === 'UZS') return `${(price * 12500).toLocaleString()} UZS`;
  return `${price} ${currency}`;
};

export const generateBookingRef = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'TKT-';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../stores/useStore';
import { t } from '../i18n/translations';
import { destinations } from '../data/demoData';
import { 
  Plane, Train, Bus, Trophy, Film, Music, MapPin, Calendar, 
  Users, ArrowRight, Sparkles, Shield, Clock, Star, TrendingUp,
  Globe, ChevronRight, Search
} from 'lucide-react';

export default function Home() {
  const { language } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'flights' | 'trains' | 'buses' | 'football' | 'cinema' | 'concerts'>('flights');
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [passengers, setPassengers] = useState(1);

  const categories = [
    { id: 'flights' as const, label: t('flights', language), icon: Plane, color: 'bg-blue-500', path: '/flights' },
    { id: 'trains' as const, label: t('trains', language), icon: Train, color: 'bg-green-500', path: '/trains' },
    { id: 'buses' as const, label: t('buses', language), icon: Bus, color: 'bg-orange-500', path: '/buses' },
    { id: 'football' as const, label: t('football', language), icon: Trophy, color: 'bg-emerald-500', path: '/football' },
    { id: 'cinema' as const, label: t('cinema', language), icon: Film, color: 'bg-purple-500', path: '/cinema' },
    { id: 'concerts' as const, label: t('concerts', language), icon: Music, color: 'bg-pink-500', path: '/concerts' },
  ];

  const handleSearch = () => {
    const params = new URLSearchParams({
      category: activeTab,
      from: searchFrom,
      to: searchTo,
      date: searchDate,
      passengers: passengers.toString(),
    });
    navigate(`/search?${params}`);
  };

  const popularDestinations = destinations.slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-royal opacity-95" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=1600&q=80')] bg-cover bg-center mix-blend-overlay opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-white/90 text-sm font-medium">Your World. One Ticket.</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              {t('heroTitle', language)}
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              {t('heroSubtitle', language)}
            </p>
          </div>

          {/* Search Card */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-card-dark rounded-2xl shadow-2xl p-4 sm:p-6">
              {/* Category Tabs */}
              <div className="flex overflow-x-auto gap-1 mb-6 pb-1 -mx-1 px-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                      activeTab === cat.id
                        ? 'bg-royal text-white shadow-lg shadow-royal/30'
                        : 'text-text-muted hover:bg-surface dark:hover:bg-navy-light'
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="text"
                    value={searchFrom}
                    onChange={(e) => setSearchFrom(e.target.value)}
                    placeholder={t('from', language)}
                    className="input-field pl-10"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-royal" />
                  <input
                    type="text"
                    value={searchTo}
                    onChange={(e) => setSearchTo(e.target.value)}
                    placeholder={t('to', language)}
                    className="input-field pl-10"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="date"
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
                <button onClick={handleSearch} className="btn-primary flex items-center justify-center gap-2">
                  <Search className="w-4 h-4" />
                  {t('search', language)}
                </button>
              </div>

              {/* Extra Options */}
              <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-border dark:border-border-dark">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-text-muted" />
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className="bg-transparent text-sm text-text dark:text-white border-none focus:outline-none cursor-pointer"
                  >
                    {[1,2,3,4,5,6].map(n => (
                      <option key={n} value={n}>{n} {t('passengers', language)}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  {activeTab === 'flights' && (
                    <>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="trip" defaultChecked className="accent-royal" />
                        <span className="text-text-muted">{t('oneWay', language)}</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="trip" className="accent-royal" />
                        <span className="text-text-muted">{t('roundTrip', language)}</span>
                      </label>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Shield, title: 'Secure Booking', desc: 'Your data is encrypted and protected' },
            { icon: Clock, title: 'Instant Confirmation', desc: 'Get your e-ticket immediately' },
            { icon: Star, title: 'Best Prices', desc: 'Compare and find the best deals' },
          ].map((feature, i) => (
            <div key={i} className="flex items-start gap-4 p-6 card">
              <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center shrink-0">
                <feature.icon className="w-6 h-6 text-royal" />
              </div>
              <div>
                <h3 className="font-semibold text-navy dark:text-white mb-1">{feature.title}</h3>
                <p className="text-sm text-text-muted">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy dark:text-white">Popular Destinations</h2>
            <p className="text-text-muted mt-1">Explore trending locations worldwide</p>
          </div>
          <Link to="/explore" className="flex items-center gap-1 text-royal font-medium text-sm hover:underline">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {popularDestinations.map((dest) => (
            <Link key={dest.id} to={`/search?to=${dest.name}`} className="card-hover group overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold text-lg">{dest.name}</h3>
                  <p className="text-sm text-white/80">{dest.country}</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-text-muted">{dest.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  <TrendingUp className="w-4 h-4 text-success" />
                  <span className="text-sm font-medium text-success">Popular</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="font-display text-2xl font-bold text-navy dark:text-white mb-8 text-center">
          Everything You Need in One Place
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={cat.path}
              className="card-hover p-6 text-center group"
            >
              <div className={`w-14 h-14 ${cat.color} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-medium text-navy dark:text-white text-sm">{cat.label}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy dark:bg-navy-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '50+', label: 'Destinations' },
              { value: '100K+', label: 'Happy Travelers' },
              { value: '500+', label: 'Events Listed' },
              { value: '24/7', label: 'Support' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="card p-8 md:p-12 text-center gradient-royal rounded-3xl">
          <Globe className="w-12 h-12 text-white/80 mx-auto mb-4" />
          <h2 className="font-display text-3xl font-bold text-white mb-3">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/80 mb-6 max-w-lg mx-auto">
            Join millions of travelers who trust TICKETON for their bookings.
          </p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-white text-royal px-8 py-3 rounded-xl font-semibold hover:bg-white/90 transition-all">
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

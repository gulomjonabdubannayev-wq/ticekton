import { Link } from 'react-router-dom';
import { useStore } from '../stores/useStore';
import { destinations } from '../data/demoData';
import { MapPin, TrendingUp, Star } from 'lucide-react';

export default function Explore() {
  const { language } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-navy dark:text-white mb-2">Explore Destinations</h1>
        <p className="text-text-muted">Discover amazing places around the world</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
        {destinations.map((dest) => (
          <Link key={dest.id} to={`/search?to=${dest.name}`} className="card-hover group overflow-hidden">
            <div className="relative h-56 overflow-hidden">
              <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold text-xl">{dest.name}</h3>
                <p className="text-sm text-white/80 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {dest.country}
                </p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-text-muted mb-3">{dest.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-medium">4.8</span>
                </div>
                <div className="flex items-center gap-1 text-success">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">Popular</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

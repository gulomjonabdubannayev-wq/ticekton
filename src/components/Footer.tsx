import { Link } from 'react-router-dom';
import { useStore } from '../stores/useStore';
import { t } from '../i18n/translations';
import { Ticket, Plane, Train, Bus, Trophy, Film, Music, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const { language } = useStore();

  return (
    <footer className="bg-navy dark:bg-navy-light text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 gradient-royal rounded-xl flex items-center justify-center">
                <Ticket className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">TICKETON</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">{t('tagline', language)}</p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@ticketon.com</div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +998 71 200 00 00</div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Tashkent, Uzbekistan</div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/flights" className="flex items-center gap-2 hover:text-white transition-colors"><Plane className="w-3.5 h-3.5" /> {t('flights', language)}</Link></li>
              <li><Link to="/trains" className="flex items-center gap-2 hover:text-white transition-colors"><Train className="w-3.5 h-3.5" /> {t('trains', language)}</Link></li>
              <li><Link to="/buses" className="flex items-center gap-2 hover:text-white transition-colors"><Bus className="w-3.5 h-3.5" /> {t('buses', language)}</Link></li>
              <li><Link to="/football" className="flex items-center gap-2 hover:text-white transition-colors"><Trophy className="w-3.5 h-3.5" /> {t('football', language)}</Link></li>
              <li><Link to="/cinema" className="flex items-center gap-2 hover:text-white transition-colors"><Film className="w-3.5 h-3.5" /> {t('cinema', language)}</Link></li>
              <li><Link to="/concerts" className="flex items-center gap-2 hover:text-white transition-colors"><Music className="w-3.5 h-3.5" /> {t('concerts', language)}</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">{t('aboutUs', language)}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t('contact', language)}</Link></li>
              <li><Link to="/support" className="hover:text-white transition-colors">{t('support', language)}</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">{t('terms', language)}</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">{t('privacy', language)}</Link></li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/map" className="hover:text-white transition-colors">{t('map', language)}</Link></li>
              <li><Link to="/weather" className="hover:text-white transition-colors">{t('weather', language)}</Link></li>
              <li><Link to="/explore" className="hover:text-white transition-colors">{t('explore', language)}</Link></li>
              <li><Link to="/my-tickets" className="hover:text-white transition-colors">{t('myTickets', language)}</Link></li>
              <li><Link to="/favorites" className="hover:text-white transition-colors">{t('favorites', language)}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2026 TICKETON. All rights reserved.</p>
          <p className="text-xs text-gray-600">Demo Platform — Not a real ticketing service</p>
        </div>
      </div>
    </footer>
  );
}

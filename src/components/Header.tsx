import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../stores/useStore';
import { t } from '../i18n/translations';
import { 
  Plane, Train, Bus, Trophy, Film, Music, Map, Cloud, 
  Sun, Moon, Globe, Menu, X, User, Bell, Heart, 
  ChevronDown, Search, Ticket, LogOut
} from 'lucide-react';

export default function Header() {
  const { theme, toggleTheme, language, setLanguage, currency, setCurrency, user, logout, notifications, sidebarOpen, setSidebarOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const navigate = useNavigate();

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { path: '/flights', label: t('flights', language), icon: Plane },
    { path: '/trains', label: t('trains', language), icon: Train },
    { path: '/buses', label: t('buses', language), icon: Bus },
    { path: '/football', label: t('football', language), icon: Trophy },
    { path: '/cinema', label: t('cinema', language), icon: Film },
    { path: '/concerts', label: t('concerts', language), icon: Music },
    { path: '/map', label: t('map', language), icon: Map },
    { path: '/weather', label: t('weather', language), icon: Cloud },
  ];

  return (
    <header className="sticky top-0 z-50 glass border-b border-border dark:border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 gradient-royal rounded-xl flex items-center justify-center">
              <Ticket className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-navy dark:text-white hidden sm:block">
              TICKETON
            </span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder', language)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface dark:bg-navy-light border border-border dark:border-border-dark text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all"
              />
            </div>
          </form>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 6).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-text-muted hover:text-royal hover:bg-royal/5 transition-all"
              >
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-surface dark:hover:bg-navy-light transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5 text-text-muted" /> : <Sun className="w-5 h-5 text-yellow-400" />}
            </button>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(dropdownOpen === 'lang' ? null : 'lang')}
                className="flex items-center gap-1 p-2 rounded-lg hover:bg-surface dark:hover:bg-navy-light transition-colors"
              >
                <Globe className="w-5 h-5 text-text-muted" />
                <span className="text-xs font-medium text-text-muted hidden sm:block">{language.toUpperCase()}</span>
              </button>
              {dropdownOpen === 'lang' && (
                <div className="absolute right-0 top-full mt-1 w-32 bg-card dark:bg-card-dark rounded-xl shadow-lg border border-border dark:border-border-dark py-1 z-50">
                  {(['en', 'ru', 'uz'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => { setLanguage(lang); setDropdownOpen(null); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-surface dark:hover:bg-navy-light transition-colors ${language === lang ? 'text-royal font-semibold' : 'text-text'}`}
                    >
                      {lang === 'en' ? 'English' : lang === 'ru' ? 'Русский' : "O'zbek"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(dropdownOpen === 'currency' ? null : 'currency')}
                className="flex items-center gap-1 p-2 rounded-lg hover:bg-surface dark:hover:bg-navy-light transition-colors"
              >
                <span className="text-xs font-bold text-text-muted">{currency}</span>
                <ChevronDown className="w-3 h-3 text-text-muted" />
              </button>
              {dropdownOpen === 'currency' && (
                <div className="absolute right-0 top-full mt-1 w-28 bg-card dark:bg-card-dark rounded-xl shadow-lg border border-border dark:border-border-dark py-1 z-50">
                  {(['USD', 'EUR', 'UZS'] as const).map((cur) => (
                    <button
                      key={cur}
                      onClick={() => { setCurrency(cur); setDropdownOpen(null); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-surface dark:hover:bg-navy-light transition-colors ${currency === cur ? 'text-royal font-semibold' : 'text-text'}`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Actions */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(dropdownOpen === 'user' ? null : 'user')}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-surface dark:hover:bg-navy-light transition-colors"
                >
                  <div className="w-8 h-8 rounded-full gradient-royal flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{user.name[0]}</span>
                  </div>
                </button>
                {dropdownOpen === 'user' && (
                  <div className="absolute right-0 top-full mt-1 w-48 bg-card dark:bg-card-dark rounded-xl shadow-lg border border-border dark:border-border-dark py-1 z-50">
                    <Link to="/profile" onClick={() => setDropdownOpen(null)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-surface dark:hover:bg-navy-light transition-colors">
                      <User className="w-4 h-4" /> {t('profile', language)}
                    </Link>
                    <Link to="/my-tickets" onClick={() => setDropdownOpen(null)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-surface dark:hover:bg-navy-light transition-colors">
                      <Ticket className="w-4 h-4" /> {t('myTickets', language)}
                    </Link>
                    <Link to="/favorites" onClick={() => setDropdownOpen(null)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-surface dark:hover:bg-navy-light transition-colors">
                      <Heart className="w-4 h-4" /> {t('favorites', language)}
                    </Link>
                    <hr className="my-1 border-border dark:border-border-dark" />
                    <button onClick={() => { logout(); setDropdownOpen(null); }} className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-danger hover:bg-surface dark:hover:bg-navy-light transition-colors">
                      <LogOut className="w-4 h-4" /> {t('logout', language)}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm py-2 px-4">
                {t('login', language)}
              </Link>
            )}

            {/* Notifications */}
            <Link to="/notifications" className="relative p-2 rounded-lg hover:bg-surface dark:hover:bg-navy-light transition-colors">
              <Bell className="w-5 h-5 text-text-muted" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-surface dark:hover:bg-navy-light transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border dark:border-border-dark bg-card dark:bg-card-dark">
          <div className="px-4 py-3">
            <form onSubmit={handleSearch} className="mb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder', language)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface dark:bg-navy-light border border-border dark:border-border-dark text-sm focus:outline-none focus:ring-2 focus:ring-royal/30"
                />
              </div>
            </form>
            <nav className="grid grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-text-muted hover:text-royal hover:bg-royal/5 transition-all"
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

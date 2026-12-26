import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useStore } from './stores/useStore';
import Layout from './components/Layout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Flights from './pages/Flights';
import Trains from './pages/Trains';
import Buses from './pages/Buses';
import Football from './pages/Football';
import Cinema from './pages/Cinema';
import Concerts from './pages/Concerts';
import MapPage from './pages/MapPage';
import WeatherCalendar from './pages/WeatherCalendar';
import SearchResults from './pages/SearchResults';
import TicketDetails from './pages/TicketDetails';
import SeatSelection from './pages/SeatSelection';
import PassengerInfo from './pages/PassengerInfo';
import BookingConfirmation from './pages/BookingConfirmation';
import DemoPayment from './pages/DemoPayment';
import ETicket from './pages/ETicket';
import MyTickets from './pages/MyTickets';
import Favorites from './pages/Favorites';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Support from './pages/Support';
import About from './pages/About';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import AIAssistant from './components/AIAssistant';

function App() {
  const { theme } = useStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/trains" element={<Trains />} />
          <Route path="/buses" element={<Buses />} />
          <Route path="/football" element={<Football />} />
          <Route path="/cinema" element={<Cinema />} />
          <Route path="/concerts" element={<Concerts />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/weather" element={<WeatherCalendar />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/ticket/:id" element={<TicketDetails />} />
          <Route path="/seats/:id" element={<SeatSelection />} />
          <Route path="/passenger/:id" element={<PassengerInfo />} />
          <Route path="/booking/:id" element={<BookingConfirmation />} />
          <Route path="/payment/:id" element={<DemoPayment />} />
          <Route path="/eticket/:id" element={<ETicket />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/support" element={<Support />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
        </Route>
      </Routes>
      <AIAssistant />
    </BrowserRouter>
  );
}

export default App;

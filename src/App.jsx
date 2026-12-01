
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { HelmetProvider } from "react-helmet-async";

import Preloader from "./components/Preloader";
import Navbar from "./components/layout/Navbar";

import Home from "./pages/Home/Home";
import CreateEvent from "./pages/Organizer/CreateEvent";
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyEvents from "./pages/MyEvents";
import Dashboard from "./pages/Dashboard";
import MyTickets from "./pages/MyTickets";
import EventDetails from "./pages/events/EventDetails";
import TicketDetails from "./pages/TicketDetails";
import EditEvent from "./pages/EditEvent";
import TicketScanner from "./pages/Organizer/TicketScanner";
import Categories from "./pages/Categories";
import About from "./pages/About";
import Wallet from "./pages/Organizer/Wallet";
import PaymentVerify from "./pages/PaymentVerify";
import Events from "./pages/Events";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Settings from "./pages/Settings";

function App() {
  const [showPreloader, setShowPreloader] = useState(
    () => !sessionStorage.getItem("tikora_intro_seen")
  );

  const handlePreloaderDone = () => {
    sessionStorage.setItem("tikora_intro_seen", "true");
    setShowPreloader(false);
  };

  return (
    <HelmetProvider>
      <BrowserRouter>
        {showPreloader && (
          <Preloader onComplete={handlePreloaderDone} />
        )}

        <Navbar />

        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/about" element={<About />} />

          {/* Authentication */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* Organizer */}
          <Route path="/organizer/scanner" element={<TicketScanner />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/my-events" element={<MyEvents />} />
          <Route path="/edit-event/:id" element={<EditEvent />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/wallet" element={<Wallet />} />

          {/* Tickets and payments */}
          <Route path="/tickets/:id" element={<TicketDetails />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/payment/verify" element={<PaymentVerify />} />

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Other pages */}
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/settings" element={<Settings />} />

        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;

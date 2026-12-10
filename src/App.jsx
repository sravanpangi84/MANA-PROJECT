import React, { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import starryRideBg from './assets/starry-ride-bg.jpg';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SOSModal } from './components/SOSModal';
import { SiteAnimations } from './components/SiteAnimations';

import { HomePage } from './pages/HomePage';
import { CustomerLoginPage } from './pages/CustomerLoginPage';
import { CustomerRegisterPage } from './pages/CustomerRegisterPage';
import { BookRidePage } from './pages/BookRidePage';
import { SelectRideTypePage } from './pages/SelectRideTypePage';
import { BookingConfirmationPage } from './pages/BookingConfirmationPage';
import { TrackRidePage } from './pages/TrackRidePage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { DriverLoginPage } from './pages/DriverLoginPage';
import { DriverRegisterPage } from './pages/DriverRegisterPage';
import { DriverDashboardPage } from './pages/DriverDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AboutPage } from './pages/AboutPage';
import { SafetyCentrePage } from './pages/SafetyCentrePage';
import { SupportPage } from './pages/SupportPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__manaLenis) {
      window.__manaLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname]);
  return null;
}

function AppShell() {
  const { uiTheme } = useApp();

  const bgClasses = {
    'starry-ride': 'bg-[#081024]',
    'forest-ride': 'bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#DBEAFE]',
    'light-blue': 'bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#DBEAFE]',
    'deep-navy': 'bg-gradient-to-b from-[#F1F5F9] via-[#E2E8F0] to-[#DBEAFE]',
  };

  return (
    <div className={`relative min-h-screen flex flex-col text-[#0F172A] transition-colors duration-300 ${bgClasses[uiTheme] || bgClasses['starry-ride']}`}>
      {uiTheme === 'starry-ride' && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <img
            src={starryRideBg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-40 animate-ride-cruise"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#DBEAFE]/65 via-[#E0F2FE]/72 to-[#EFF6FF]/78 backdrop-blur-[1px]" />
        </div>
      )}
      <div className="relative z-10 min-h-screen flex flex-col">
      <SiteAnimations />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/customer/login" element={<CustomerLoginPage />} />
          <Route path="/customer/register" element={<CustomerRegisterPage />} />
          <Route path="/book" element={<BookRidePage />} />
          <Route path="/book/ride-type" element={<SelectRideTypePage />} />
          <Route path="/booking/confirmation" element={<BookingConfirmationPage />} />
          <Route path="/track" element={<TrackRidePage />} />
          <Route path="/customer/dashboard" element={<CustomerDashboardPage />} />
          <Route path="/driver/login" element={<DriverLoginPage />} />
          <Route path="/driver/register" element={<DriverRegisterPage />} />
          <Route path="/driver/dashboard" element={<DriverDashboardPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/safety" element={<SafetyCentrePage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <SOSModal />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <AppShell />
      </HashRouter>
    </AppProvider>
  );
}

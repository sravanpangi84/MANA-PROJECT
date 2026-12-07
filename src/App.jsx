import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SOSModal } from './components/SOSModal';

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { uiTheme } = useApp();

  const bgClasses = {
    'light-blue': 'bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#DBEAFE]',
    'soft-sky': 'bg-[#EFF6FF]',
    'deep-navy': 'bg-gradient-to-b from-[#F1F5F9] via-[#E2E8F0] to-[#DBEAFE]',
  };

  return (
    <div className={`min-h-screen flex flex-col text-[#0F172A] transition-colors duration-300 ${bgClasses[uiTheme] || bgClasses['light-blue']}`}>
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
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  );
}

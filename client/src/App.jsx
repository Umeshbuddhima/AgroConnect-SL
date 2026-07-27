import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import './index.css'

// Core Components
import Navbar from './components/Navbar'
import LanguageSwitcher from './components/LanguageSwitcher'
import { useAuth } from './context/AuthContext'
import { useLanguage } from './context/LanguageContext'
import { commonTranslations } from './translations'

// Pages
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import FarmerDashboard from './pages/FarmerDashboard'
import Marketplace from './pages/Marketplace'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import AdminDashboard from './pages/AdminDashboard'
import BuyerDashboard from './pages/BuyerDashboard'
import Home from './pages/Home'
import ProfilePage from './pages/ProfilePage'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import Services from './pages/Services'
import NewsBlog from './pages/NewsBlog'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions'
import FAQ from './pages/FAQ'
import UserGuides from './pages/UserGuides'

// Placeholder for yet-to-be-built pages
const PagePlaceholder = ({ title }) => (
  <div className="flex flex-col items-center justify-center min-h-[70vh] p-8 text-center bg-white rounded-3xl m-8">
    <h1 className="text-4xl font-extrabold text-primary-green mb-4">{title}</h1>
    <p className="text-lg text-gray-600 mb-8 max-w-lg font-semibold">
      Connecting Sri Lankan agriculture to the digital future.
    </p>
    <div className="bg-primary-leaf text-white px-8 py-4 rounded-full text-xl font-black shadow-lg">
      COMING SOON
    </div>
  </div>
);

function AppContent() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const isDashboardView = ['/admin-dashboard', '/farmer-dashboard', '/buyer-dashboard'].includes(location.pathname);
  const isFullWidthPage = location.pathname === '/' || isDashboardView;

  return (
    <div className="min-h-screen bg-bg-light font-sans text-text-main flex flex-col transition-all">
      {!isDashboardView && <LanguageSwitcher />}
      {!isDashboardView && <Navbar />}
      
      <main className={`${isFullWidthPage ? 'flex-grow w-full overflow-x-hidden' : 'flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10'} transition-all`}>
        <Suspense fallback={<div className="text-center font-black p-20 text-4xl text-primary-green italic animate-pulse">Growing...</div>}>
          <Routes>

            {/* General Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/news" element={<NewsBlog />} />

            {/* Legal Pages */}
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsConditions />} />

            {/* Marketplace */}
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />

            {/* Auth Pages */}
            <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/" />} />
            <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/login" />} />
            <Route path="/verify-otp" element={<PagePlaceholder title="Secure Verification" />} />

            {/* Support Pages */}
            <Route path="/faq" element={<FAQ />} />
            <Route path="/guides" element={<UserGuides />} />

            {/* Dashboards (Role Protected) */}
            <Route path="/farmer-dashboard" element={
              user && user.role === 'Farmer' ? <FarmerDashboard /> : <Navigate to="/login" />
            } />
            
            <Route path="/buyer-dashboard" element={
              user && user.role === 'Buyer' ? <BuyerDashboard /> : <Navigate to="/login" />
            } />
            
            <Route path="/admin-dashboard" element={
              user && user.role === 'Admin' ? <AdminDashboard /> : <Navigate to="/login" />
            } />
            
            {/* Backwards Compatibility */}
            <Route path="/farmer" element={<Navigate to="/farmer-dashboard" />} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Suspense>
      </main>

      {!isDashboardView && (
        <footer className="bg-earth-brown text-white py-16 mt-20 font-semibold border-t-8 border-sun-yellow">
            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12 text-center md:text-left">
                <div className="space-y-4">
                    <h2 className="text-3xl font-black tracking-tight text-sun-yellow">🌱 AgroConnect SL</h2>
                    <p className="opacity-80 leading-relaxed italic">{t(commonTranslations.footerTagline)}</p>
                </div>
                <div className="space-y-4">
                    <h3 className="text-xl font-bold uppercase tracking-widest text-primary-leaf">{t(commonTranslations.footerMarketLinkages)}</h3>
                    <ul className="space-y-3 opacity-90">
                        <li><a href="/shop" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerDirectMarket)}</a></li>
                        <li><a href="/" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerBiddingWall)}</a></li>
                        <li><a href="/services" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerPriceAdvisory)}</a></li>
                        <li><a href="/news" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerWeather)}</a></li>
                    </ul>
                </div>
                <div className="space-y-4">
                    <h3 className="text-xl font-bold uppercase tracking-widest text-primary-leaf">{t(commonTranslations.footerUserSupport)}</h3>
                    <ul className="space-y-3 opacity-90">
                        <li><a href="/faq" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerHelpCenter)}</a></li>
                        <li><a href="/guides" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerHowToUse)}</a></li>
                        <li><a href="/privacy" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerPrivacy)}</a></li>
                        <li><a href="/terms" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerTerms)}</a></li>
                        <li><a href="/contact" className="hover:text-sun-yellow transition-colors">{t(commonTranslations.footerReportFraud)}</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto text-center mt-12 border-t border-white border-opacity-10 pt-8 text-sm opacity-50 uppercase tracking-widest px-4">
                {t(commonTranslations.footerCopyright)}
            </div>
        </footer>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App;

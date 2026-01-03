
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ListingPage from './pages/ListingPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import SinglePropertyPage from './pages/SinglePropertyPage';
import SingleBlogPage from './pages/SingleBlogPage';
import AdminPage from './pages/AdminPage';
import TestimonialSection from './components/TestimonialSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ChatBot from './components/ChatBot';
import { propertyApi } from './bchekn/routes/propertyRoutes';
import { contentApi } from './bchekn/routes/contentRoutes';
import { ListingProperty, UserRole } from './types';
import { SiteContentModel, defaultContent } from './bchekn/models/SiteContent';

type PageType = 'home' | 'properties' | 'blog' | 'contact' | 'gallery' | 'about' | 'property' | 'single-blog' | 'admin';

interface SearchFilters {
  city?: string;
  type?: string;
  maxPrice?: number;
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [userRole, setUserRole] = useState<UserRole>('guest');
  const [selectedPropertyId, setSelectedPropertyId] = useState<number | null>(null);
  const [dynamicProperties, setDynamicProperties] = useState<ListingProperty[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContentModel>(defaultContent);
  const [activeSearchFilters, setActiveSearchFilters] = useState<SearchFilters | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);

  // Initialize data
  useEffect(() => {
    setDynamicProperties(propertyApi.fetchProperties() as any);
    setSiteContent(contentApi.fetchContent() || defaultContent);

    window.history.replaceState({ page: 'home', propertyId: null }, '', '');

    const handlePopState = (event: PopStateEvent) => {
      if (event.state) {
        setCurrentPage(event.state.page);
        setSelectedPropertyId(event.state.propertyId);
      } else {
        setCurrentPage('home');
        setSelectedPropertyId(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page: PageType, propertyId?: number, filters?: SearchFilters) => {
    if (currentPage === page && selectedPropertyId === propertyId && !filters) return;

    // Trigger navigation progress bar
    setIsNavigating(true);
    
    // Minimal delay to ensure progress bar is visible and transition feels substantial
    setTimeout(() => {
      if (currentPage !== page || selectedPropertyId !== propertyId) {
        window.history.pushState({ page, propertyId: propertyId || null }, '', '');
      }
      
      if (filters) {
        setActiveSearchFilters(filters);
      } else if (page !== 'property') {
        setActiveSearchFilters(null);
      }

      if (propertyId) setSelectedPropertyId(propertyId);
      setCurrentPage(page);
      window.scrollTo(0, 0);
      setIsNavigating(false);
    }, 400); 
  };

  const refreshAll = () => {
    setDynamicProperties(propertyApi.fetchProperties() as any);
    setSiteContent(contentApi.fetchContent() || defaultContent);
  };

  const selectedProperty = dynamicProperties.find(p => p.id === selectedPropertyId) || dynamicProperties[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 overflow-x-hidden">
      {/* Top Progress Bar */}
      <div className={`nav-progress-bar ${isNavigating ? 'loading' : ''}`} />

      {currentPage !== 'admin' && (
        <Header 
          onNavigate={(p) => navigate(p as PageType)} 
          currentPage={currentPage} 
          onAdminLogin={() => { setUserRole('admin'); navigate('admin'); }} 
          content={siteContent}
        />
      )}
      
      {/* Key ensures animation restarts on navigation */}
      <main key={currentPage} className="flex-grow animate-page-entrance">
        {currentPage === 'home' && <HomePage onNavigate={navigate} properties={dynamicProperties} content={siteContent} />}
        {currentPage === 'properties' && (
          <div className="pt-20">
            <ListingPage 
              onNavigate={navigate} 
              properties={dynamicProperties} 
              initialFilters={activeSearchFilters || undefined} 
            />
          </div>
        )}
        {currentPage === 'blog' && <div className="pt-20"><BlogPage onNavigate={navigate} /></div>}
        {currentPage === 'contact' && <div className="pt-20"><ContactPage content={siteContent} /></div>}
        {currentPage === 'gallery' && <div className="pt-20"><GalleryPage /></div>}
        {currentPage === 'about' && <div className="pt-20"><AboutPage content={siteContent} /></div>}
        {currentPage === 'property' && <SinglePropertyPage property={selectedProperty} />}
        {currentPage === 'single-blog' && <div className="pt-20"><SingleBlogPage /></div>}
        {currentPage === 'admin' && (
          <AdminPage 
            role={userRole} 
            onLogout={() => { setUserRole('guest'); navigate('home'); }} 
            properties={dynamicProperties}
            siteContent={siteContent}
            onDataChange={refreshAll}
          />
        )}
      </main>

      {currentPage === 'home' && (
        <div className="animate-reveal-up stagger-4">
          <TestimonialSection />
          <FAQSection />
        </div>
      )}

      {currentPage !== 'admin' && <Footer content={siteContent} onNavigate={(p) => navigate(p as PageType)} />}
      {currentPage !== 'admin' && (
        <>
          <WhatsAppButton number={siteContent.whatsappNumber} />
          <ChatBot />
        </>
      )}
    </div>
  );
};

export default App;

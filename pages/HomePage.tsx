
import React from 'react';
import Hero from '../components/Hero';
import PropertyQuickLinks from '../components/PropertyQuickLinks';
import PropertyGallery from '../components/PropertyGallery';
import ListingTabs from '../components/ListingTabs';
import TalukGrid from '../components/TalukGrid';
import InterestSlider from '../components/InterestSlider';
import VideoReview from '../components/VideoReview';
import BlogSection from '../components/BlogSection';
import { ListingProperty } from '../types';
import { SiteContentModel } from '../bchekn/models/SiteContent';

interface HomePageProps {
  onNavigate: (page: any, id?: number, filters?: any) => void;
  properties: ListingProperty[];
  content: SiteContentModel;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate, properties, content }) => {
  return (
    <div className="overflow-x-hidden">
      <Hero content={content} onNavigate={onNavigate} />
      
      <div className="animate-reveal-up stagger-1">
        <PropertyQuickLinks />
      </div>

      <div className="animate-reveal-up stagger-2">
        <PropertyGallery />
      </div>

      <div className="animate-reveal-up stagger-3">
        <ListingTabs onNavigate={onNavigate} dynamicProperties={properties} />
      </div>

      <div className="animate-reveal-up stagger-4">
        <TalukGrid />
      </div>

      <div className="animate-reveal-up stagger-5">
        <InterestSlider />
      </div>

      <div className="animate-reveal-up">
        <VideoReview />
      </div>

      <div className="animate-reveal-up">
        <BlogSection onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default HomePage;

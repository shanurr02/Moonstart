
export interface SiteContentModel {
  // Home Page Hero
  heroTitle: string;
  heroSubtitle: string;
  
  // Stats (About/Home)
  statsDeveloped: string;
  statsEmployees: string;
  statsMarketShare: string;
  
  // Company Info
  contactPhone: string;
  contactEmail: string;
  footerAddress: string;
  whatsappNumber: string;
  
  // Social Links
  socialFacebook: string;
  socialInstagram: string;
  socialLinkedIn: string;
}

export const defaultContent: SiteContentModel = {
  heroTitle: "Believe in finding it",
  heroSubtitle: "Discover premium residential layouts and commercial spaces across the most promising hubs of India.",
  statsDeveloped: "8Mn",
  statsEmployees: "3000",
  statsMarketShare: "10%",
  contactPhone: "+91 99168 52260",
  contactEmail: "info@moonstar.com",
  footerAddress: "KR Extension, Chintamani, Karnataka 563125",
  whatsappNumber: "919916852260",
  socialFacebook: "#",
  socialInstagram: "#",
  socialLinkedIn: "#"
};


import { ListingProperty, CommunityFAQ, Testimonial } from './types';

export const PROPERTIES: ListingProperty[] = [
  {
    id: 1,
    title: "Luxury 3BHK Apartment",
    city: "Mumbai",
    locationLabel: "Bandra West, Mumbai",
    priceLac: 120,
    priceLabel: "₹1.2 Cr",
    sqft: 1200,
    beds: 3,
    baths: 2,
    type: "Apartment",
    furnishing: "Semi Furnished",
    amenities: ["Parking", "Gym", "Security"],
    isNew: true,
    createdAt: 8,
    image: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "Modern Villa with Garden",
    city: "Pune",
    locationLabel: "Koregaon Park, Pune",
    priceLac: 280,
    priceLabel: "₹2.8 Cr",
    sqft: 2500,
    beds: 4,
    baths: 3,
    type: "Villa",
    furnishing: "Furnished",
    amenities: ["Parking", "Garden", "Swimming Pool", "Security"],
    isNew: true,
    createdAt: 7,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "Commercial Office Space",
    city: "Hyderabad",
    locationLabel: "Hitech City, Hyderabad",
    priceLac: 85,
    priceLabel: "₹85 Lac",
    sqft: 800,
    beds: 0,
    baths: 1,
    type: "Commercial",
    furnishing: "Furnished",
    amenities: ["Parking", "Lift", "Security"],
    isNew: true,
    createdAt: 6,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    title: "Spacious 2BHK Flat",
    city: "Bangalore",
    locationLabel: "Whitefield, Bangalore",
    priceLac: 75,
    priceLabel: "₹75 Lac",
    sqft: 950,
    beds: 2,
    baths: 2,
    type: "Apartment",
    furnishing: "Unfurnished",
    amenities: ["Parking", "Lift"],
    isNew: true,
    createdAt: 5,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    title: "Premium Penthouse",
    city: "Mumbai",
    locationLabel: "Lower Parel, Mumbai",
    priceLac: 450,
    priceLabel: "₹4.5 Cr",
    sqft: 3200,
    beds: 4,
    baths: 4,
    type: "Apartment",
    furnishing: "Furnished",
    amenities: ["Parking", "Gym", "Swimming Pool", "Security"],
    isNew: true,
    createdAt: 4,
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    title: "Independent House",
    city: "Hyderabad",
    locationLabel: "Jubilee Hills, Hyderabad",
    priceLac: 180,
    priceLabel: "₹1.8 Cr",
    sqft: 2100,
    beds: 3,
    baths: 3,
    type: "House",
    furnishing: "Semi Furnished",
    amenities: ["Parking", "Garden", "Security"],
    isNew: true,
    createdAt: 3,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 7,
    title: "Lakeview 2BHK Apartment",
    city: "Pune",
    locationLabel: "Kalyani Nagar, Pune",
    priceLac: 95,
    priceLabel: "₹95 Lac",
    sqft: 980,
    beds: 2,
    baths: 2,
    type: "Apartment",
    furnishing: "Furnished",
    amenities: ["Parking", "Lift", "Gym"],
    isNew: false,
    createdAt: 2,
    image: "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 8,
    title: "Budget Studio Apartment",
    city: "Bangalore",
    locationLabel: "BTM Layout, Bangalore",
    priceLac: 45,
    priceLabel: "₹45 Lac",
    sqft: 550,
    beds: 1,
    baths: 1,
    type: "Apartment",
    furnishing: "Semi Furnished",
    amenities: ["Parking", "Security"],
    isNew: false,
    createdAt: 1,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80"
  }
];

export const COMMUNITY_FAQS: CommunityFAQ[] = [
  { question: "How do prices of residential properties vary in Al Naseem Community?", answer: "The asking prices of real estate in Al Naseem Community varies from AED 6,700,000 to AED 12,000,000." },
  { question: "How many properties can currently be found for sale in Al Naseem Community?", answer: "You can buy from the 451 residential properties currently listed." },
  { question: "What is the average asking sale price for properties in Al Naseem Community?", answer: "The average asking sale price depends on the property type, size, and exact location within the community." }
];

export const FAQS = [
  { question: "What is a Payment Gateway?", answer: "A payment gateway is a service that authorizes credit card or direct payments for online businesses." },
  { question: "Do I need to pay when there are no transactions?", answer: "No. You are only billed when your business processes actual payments." },
  { question: "What platforms does Moon Star support?", answer: "We support major web and mobile platforms for property management and transactions." }
];

export const TESTIMONIALS: Testimonial[] = [
  { img: "https://randomuser.me/api/portraits/women/44.jpg", name: "Cameron Williamson", role: "Designer", text: "Searches for multiplexes, property comparisons, and the loan estimator. Works great and saves a lot of time." },
  { img: "https://randomuser.me/api/portraits/men/32.jpg", name: "Robert Fox", role: "Product Manager", text: "Very intuitive experience. Everything is clear and well structured. Highly recommended platform." },
  { img: "https://randomuser.me/api/portraits/women/68.jpg", name: "Jenny Wilson", role: "Entrepreneur", text: "Reliable, fast and simple. I use it daily for all my property-related decisions." }
];

export const PROPERTY_SLIDES = [
  {
    mainImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    title: "The Overlook at St. Gabriel's",
    address: "160 Washington St, Brighton, MA 02135",
    price: "₹1.5 Cr",
    beds: "3",
    baths: "2",
    area: "1,200 sq.ft",
    rightTopImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80",
    rightBottomImage: "https://images.unsplash.com/photo-1600607687940-c52fb0729a5c?auto=format&fit=crop&w=600&q=80",
    bhkTitle: "Luxury Living",
    bhkDesc: "Experience the pinnacle of urban sophistication in our premium residences."
  },
  {
    mainImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    title: "Skyline Terrace Apartments",
    address: "450 Ocean View Dr, Mumbai, MH",
    price: "₹2.2 Cr",
    beds: "4",
    baths: "3",
    area: "2,100 sq.ft",
    rightTopImage: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=600&q=80",
    rightBottomImage: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=600&q=80",
    bhkTitle: "Modern Comfort",
    bhkDesc: "A blend of traditional values and modern lifestyle in the heart of the city."
  }
];

export const CATEGORY_DATA: Record<string, any[]> = {
  'buy_commercial': [
    { id: 101, title: 'Office Space', location: 'Cyber City, Hyderabad', price: '₹95 Lac', rating: 4.8, beds: 0, baths: 1, area: '850 sqft', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80', tagNew: true, tagHot: false },
    { id: 102, title: 'Retail Shop', location: 'MG Road, Pune', price: '₹1.2 Cr', rating: 4.5, beds: 0, baths: 0, area: '450 sqft', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80', tagNew: false, tagHot: true },
    { id: 103, title: 'Warehouse Space', location: 'Bhiwandi, Mumbai', price: '₹4.5 Cr', rating: 4.2, beds: 0, baths: 2, area: '10,000 sqft', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80', tagNew: false, tagHot: false },
  ],
  'buy_residential': [
    { id: 201, title: 'Premium Flat', location: 'Indiranagar, Bangalore', price: '₹1.8 Cr', rating: 4.9, beds: 3, baths: 3, area: '1850 sqft', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80', tagNew: true, tagHot: true },
    { id: 202, title: 'Modern Villa', location: 'Jubilee Hills, Hyderabad', price: '₹5.5 Cr', rating: 4.7, beds: 5, baths: 6, area: '4500 sqft', image: 'https://images.unsplash.com/photo-1613977257363-70e25813eb80?auto=format&fit=crop&w=600&q=80', tagNew: false, tagHot: false },
  ],
  'rent_commercial': [],
  'rent_residential': [],
  'farm_house': [],
  'agri_land': [],
};

export const BLOGS = [
  { title: 'The Future of Real Estate', text: 'Discover how technology is transforming the way we buy and sell properties in 2025.', image: 'https://images.unsplash.com/photo-1460472178825-e5240623abe5?auto=format&fit=crop&w=600&q=80' },
  { title: 'Interior Design Tips', text: 'Make your small apartment feel like a luxury mansion with these simple design hacks.', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80' },
  { title: 'Investment Guide', text: 'Why commercial property might be the best investment for your portfolio right now.', image: 'https://images.unsplash.com/photo-1454165833767-027ffea70250?auto=format&fit=crop&w=600&q=80' },
  { title: 'Home Buying Checklist', text: 'Don\'t sign that contract until you\'ve checked off these essential items for new owners.', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80' },
];

export const GALLERY_PROJECTS = {
  a: {
    title: "Moonstar Heights",
    type: "Residential",
    mainImg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80"
    ]
  },
  b: {
    title: "Business Plaza",
    type: "Commercial",
    mainImg: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80"
    ]
  },
  c: {
    title: "Luxury Resort",
    type: "Hospitality",
    mainImg: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?q=80"
    ]
  }
};

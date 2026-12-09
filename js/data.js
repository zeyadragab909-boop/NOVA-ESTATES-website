/* ==========================================================================
   NOVA ESTATES — Mock data layer
   ========================================================================== */

const LOCATIONS = [
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    image: "assets/locations/dubai.jpg",
    description: "A skyline written in glass and light, where waterfront living meets uncompromising design.",
    lifestyle: [
      { title: "Waterfront", text: "Private marinas and beachfront promenades define daily life along the coast." },
      { title: "Connectivity", text: "Minutes from two international airports and the region's financial core." },
      { title: "Architecture", text: "Home to some of the world's most ambitious contemporary towers and villas." }
    ]
  },
  {
    id: "new-cairo",
    name: "New Cairo",
    country: "Egypt",
    image: "assets/locations/new-cairo.jpg",
    description: "Gated calm and modern planning on the edge of a city with five thousand years of history.",
    lifestyle: [
      { title: "Gated Living", text: "Master-planned compounds with landscaped grounds and quiet, tree-lined streets." },
      { title: "Education", text: "Home to the American University in Cairo and a cluster of international schools." },
      { title: "Retail & Leisure", text: "Anchored by open-air retail districts and golf-course communities." }
    ]
  },
  {
    id: "sheikh-zayed",
    name: "Sheikh Zayed",
    country: "Egypt",
    image: "assets/locations/sheikh-zayed.jpg",
    description: "Wide boulevards and established greenery, favoured for its balance of privacy and access.",
    lifestyle: [
      { title: "Greenery", text: "Mature landscaping and low-density planning across its residential districts." },
      { title: "Access", text: "Direct reach to central Cairo via the Cairo–Alexandria Desert Road." },
      { title: "Community", text: "A long-established address for spacious villas and family compounds." }
    ]
  },
  {
    id: "north-coast",
    name: "North Coast",
    country: "Egypt",
    image: "assets/locations/north-coast.jpg",
    description: "Turquoise water and white sand along the Mediterranean, reserved for summer's quiet luxury.",
    lifestyle: [
      { title: "Coastline", text: "Uninterrupted stretches of Mediterranean shoreline and private beach clubs." },
      { title: "Seasonal Living", text: "A summer address built around chalets, beach villas and resort amenities." },
      { title: "Leisure", text: "Marinas, beach lounges and a growing calendar of coastal events." }
    ]
  },
  {
    id: "riyadh",
    name: "Riyadh",
    country: "Saudi Arabia",
    image: "assets/locations/riyadh.jpg",
    description: "A capital in transformation, pairing desert modernism with rapid architectural ambition.",
    lifestyle: [
      { title: "Growth", text: "One of the fastest-growing capitals in the region, driven by long-term vision." },
      { title: "Design", text: "New districts blending desert modernism with international design standards." },
      { title: "Culture", text: "An expanding scene of galleries, dining and public architecture." }
    ]
  }
];

const PROPERTIES = [
  {
    id: "azure-villa-dubai",
    name: "Azure Villa",
    type: "Villa",
    locationId: "dubai",
    price: 3200000,
    bedrooms: 5,
    bathrooms: 6,
    area: 620,
    image: "assets/properties/modern-villa.jpg",
    description: "A composition of glass and poured concrete set along a private canal, Azure Villa opens fully to the water on its southern face. Interior volumes are left deliberately quiet, allowing light and material to carry the architecture.",
    features: ["Private pool", "Waterfront terrace", "Home cinema", "Smart climate control", "Double-height living room", "Private gym"],
    priorities: ["Privacy", "View", "Space"]
  },
  {
    id: "seren-apartment-dubai",
    name: "Seren Residence",
    type: "Apartment",
    locationId: "dubai",
    price: 980000,
    bedrooms: 2,
    bathrooms: 2,
    area: 145,
    image: "assets/properties/luxury-apartment.jpg",
    description: "Positioned on a high floor with uninterrupted skyline views, Seren Residence favours restraint — wide-plank oak, unlacquered brass, and full-height glazing framing the city beyond.",
    features: ["Floor-to-ceiling glazing", "Skyline views", "Concierge service", "Private balcony", "Underground parking"],
    priorities: ["View", "Lifestyle", "Location"]
  },
  {
    id: "meridian-penthouse-dubai",
    name: "Meridian Penthouse",
    type: "Penthouse",
    locationId: "dubai",
    price: 5400000,
    bedrooms: 4,
    bathrooms: 5,
    area: 480,
    image: "assets/properties/penthouse.jpg",
    description: "Occupying the top two floors of its tower, Meridian Penthouse wraps a private roof terrace around the entire residence, delivering a 360-degree relationship with the skyline.",
    features: ["Private roof terrace", "Plunge pool", "Panoramic views", "Private elevator", "Staff quarters"],
    priorities: ["View", "Space", "Privacy"]
  },
  {
    id: "dune-mansion-riyadh",
    name: "Dune Mansion",
    type: "Mansion",
    locationId: "riyadh",
    price: 7800000,
    bedrooms: 7,
    bathrooms: 8,
    area: 980,
    image: "assets/properties/ultra-luxury-mansion.jpg",
    description: "Set behind gated grounds on the capital's northern edge, Dune Mansion is organised around a series of internal courtyards that bring desert light deep into the plan.",
    features: ["Internal courtyards", "Private majlis", "Guest wing", "Landscaped grounds", "Private pool", "Six-car garage"],
    priorities: ["Privacy", "Space", "Lifestyle"]
  },
  {
    id: "horizon-villa-riyadh",
    name: "Horizon Villa",
    type: "Villa",
    locationId: "riyadh",
    price: 2400000,
    bedrooms: 4,
    bathrooms: 5,
    area: 540,
    image: "assets/properties/mountain-villa.jpg",
    description: "Terraced against a rise at the edge of the city, Horizon Villa is built in warm stone and timber, its principal rooms oriented to hold the changing desert light.",
    features: ["Terraced garden", "Panoramic terrace", "Private pool", "Home office", "Guest suite"],
    priorities: ["View", "Privacy", "Space"]
  },
  {
    id: "sail-city-apartment-riyadh",
    name: "Sail City Residence",
    type: "Apartment",
    locationId: "riyadh",
    price: 720000,
    bedrooms: 2,
    bathrooms: 2,
    area: 132,
    image: "assets/properties/city-apartment.jpg",
    description: "A quietly detailed residence within walking distance of the new financial district, designed for a life led between work, design, and the city below.",
    features: ["City views", "Concierge", "Private balcony", "Gym access", "Covered parking"],
    priorities: ["Location", "Lifestyle", "View"]
  },
  {
    id: "palm-beach-villa-north-coast",
    name: "Palm Beach Villa",
    type: "Villa",
    locationId: "north-coast",
    price: 1650000,
    bedrooms: 4,
    bathrooms: 4,
    area: 410,
    image: "assets/properties/beach-villa.jpg",
    description: "Steps from the shoreline, Palm Beach Villa is built for the season — open living spaces, deep shaded terraces, and a private pool facing the Mediterranean.",
    features: ["Beachfront access", "Private pool", "Outdoor kitchen", "Shaded terrace", "Direct beach path"],
    priorities: ["View", "Lifestyle", "Privacy"]
  },
  {
    id: "form-house-new-cairo",
    name: "Form House",
    type: "Villa",
    locationId: "new-cairo",
    price: 1450000,
    bedrooms: 3,
    bathrooms: 4,
    area: 320,
    image: "assets/properties/minimalist-house.jpg",
    description: "A study in restraint set within a gated community, Form House pairs an unadorned concrete envelope with warm interior joinery and a private garden court.",
    features: ["Private garden", "Double-height living room", "Home office", "Smart lighting", "Covered parking"],
    priorities: ["Space", "Privacy", "Lifestyle"]
  },
  {
    id: "willow-court-sheikh-zayed",
    name: "Willow Court Villa",
    type: "Villa",
    locationId: "sheikh-zayed",
    price: 1980000,
    bedrooms: 5,
    bathrooms: 5,
    area: 560,
    image: "assets/properties/modern-villa.jpg",
    description: "Set on one of the district's established, tree-lined streets, Willow Court Villa offers generous family living around a private garden and covered terrace.",
    features: ["Mature garden", "Covered terrace", "Private pool", "Maid's room", "Two-car garage"],
    priorities: ["Space", "Lifestyle", "Privacy"]
  },
  {
    id: "atrium-penthouse-new-cairo",
    name: "Atrium Penthouse",
    type: "Penthouse",
    locationId: "new-cairo",
    price: 1320000,
    bedrooms: 3,
    bathrooms: 3,
    area: 260,
    image: "assets/properties/penthouse.jpg",
    description: "Crowning a low-rise residential block, Atrium Penthouse opens onto a wraparound terrace overlooking the district's central park.",
    features: ["Wraparound terrace", "Park views", "Private elevator access", "Storage room", "Two parking spaces"],
    priorities: ["View", "Lifestyle", "Location"]
  },
  {
    id: "still-water-mansion-north-coast",
    name: "Still Water Mansion",
    type: "Mansion",
    locationId: "north-coast",
    price: 4600000,
    bedrooms: 6,
    bathrooms: 7,
    area: 720,
    image: "assets/properties/ultra-luxury-mansion.jpg",
    description: "A private compound facing open sea, Still Water Mansion is arranged around a central reflecting pool that mirrors the sky through every principal room.",
    features: ["Reflecting pool", "Private beach", "Guest villa", "Home cinema", "Wine cellar", "Staff quarters"],
    priorities: ["Privacy", "View", "Space"]
  },
  {
    id: "quarry-apartment-sheikh-zayed",
    name: "Quarry Apartment",
    type: "Apartment",
    locationId: "sheikh-zayed",
    price: 460000,
    bedrooms: 1,
    bathrooms: 2,
    area: 98,
    image: "assets/properties/city-apartment.jpg",
    description: "A compact, precisely detailed residence for a single occupant or couple, arranged around a sunken living space and private study nook.",
    features: ["Private study nook", "Covered balcony", "Gym access", "Covered parking"],
    priorities: ["Lifestyle", "Location", "Privacy"]
  }
];

const INTERIORS = [
  { id: "living-room", name: "Living Room", image: "assets/interiors/living-room.jpg" },
  { id: "bedroom", name: "Bedroom", image: "assets/interiors/bedroom.jpg" },
  { id: "kitchen", name: "Kitchen", image: "assets/interiors/kitchen.jpg" },
  { id: "bathroom", name: "Bathroom", image: "assets/interiors/bathroom.jpg" },
  { id: "pool", name: "Pool", image: "assets/interiors/pool.jpg" },
  { id: "terrace", name: "Terrace", image: "assets/interiors/terrace.jpg" }
];

function locationById(id){
  return LOCATIONS.find(l => l.id === id);
}
function propertyById(id){
  return PROPERTIES.find(p => p.id === id);
}
function propertiesByLocation(id){
  return PROPERTIES.filter(p => p.locationId === id);
}
function locationPropertyCount(id){
  return PROPERTIES.filter(p => p.locationId === id).length;
}
function formatPrice(n){
  if(n >= 1000000){
    return "$" + (n/1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + "M";
  }
  return "$" + Math.round(n/1000) + "K";
}

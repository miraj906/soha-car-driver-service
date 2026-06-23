import { PricingDetail, OutOfCityPricing, DriverProfile, Review } from './types';

export const localPricing: PricingDetail[] = [
  {
    title: "All Types Of Hatchback Car",
    minHours: "5 Hours",
    minCharge: "Rs-500/-",
    extraHour: "Rs-70/-",
    after8Hrs: "Will Be Double Charge Rs-1000/-",
    after10PM: "Rs-150/- under 3 km office address",
    note: "Inter City Charges Applicable."
  },
  {
    title: "All Types Of Sedan Car",
    minHours: "5 Hours",
    minCharge: "Rs-500/-",
    extraHour: "Rs-70/-",
    after8Hrs: "Will Be Double Charges Rs-1000/-",
    after10PM: "Rs-150/-",
    note: "Inter City Charges Applicable."
  },
  {
    title: "All Types Of SUV Car",
    minHours: "5 Hours",
    minCharge: "Rs-550/-",
    extraHour: "Rs-80/-",
    after8Hrs: "Will Be Double Charges Rs-1100/-",
    after10PM: "Rs-150/-",
    note: "Inter City Charges Applicable."
  },
  {
    title: "Automatic Gear All Types of Car",
    minHours: "5 Hours",
    minCharge: "Rs-550/-",
    extraHour: "Rs-80/-",
    after8Hrs: "Will Be Double Charges Rs-1100/-",
    after10PM: "Rs-150/-",
    note: "Inter City Charges Applicable."
  }
];

export const outOfCityPricing: OutOfCityPricing = {
  title: "Out Of City Charges",
  minHours: "7 Hours",
  minCharge: "Rs-900/-",
  extraHour: "Rs-100/-",
  foodCharge: "Rs-100/-",
  nightCharge: "Rs-200/-"
};

export const interCityLocations = [
  "BALLY BRIDGE", "UTTARPARA POLICE STATION", "BARRACKPORE COURT", "PALTA", "WIRELESS MORE",
  "HELABATTALA (BARASAT)", "CHHAMPADALLY MORE (BARASAT)", "BADU BAZAR", "NANGOLPOTA (RAJARHAT)",
  "VEDIC VILLAGE", "SHIKHARPUR", "PAKAPOL", "SANHITA SIMOCO APARTMENT", "SATULI BRIDGE",
  "BHOJERHAT", "KARAIDANGA", "BANTALA MORE", "CHOWBAGA", "GARIA KAMALGAZI MORE", "GARIA STATION",
  "NAKTALA", "MALANCHA CINEMA HALL", "JOKA METRO", "THAKURPUKUR BAZAR", "BEHALA CHOWRASTA",
  "ZINZIRA BAZAR", "KHIDIRPUR DOCK", "NARAYANA HOSPITAL HOWRAH", "SHALIMAR STATION",
  "SANTRAGACHI STATION", "BAKSARA MAIN ROAD BUS STOP", "BELEPOLE", "BETORE", "TIKIAPARA",
  "RAMRAJATALA", "LILUAH STATION"
];

export const drivers: DriverProfile[] = [
  {
    id: "d1",
    name: "Rajesh Kumar",
    experience: "8 Years",
    rating: 4.9,
    tripsCompleted: 1240,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300",
    specializations: ["Airport Transfers", "Local Sightseeing", "Corporate Rentals"],
    languages: ["Bengali", "Hindi", "English"],
    reviewsCount: 184,
    status: "available"
  },
  {
    id: "d2",
    name: "Amit Singh",
    experience: "5 Years",
    rating: 4.7,
    tripsCompleted: 850,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300&h=300",
    specializations: ["Outstation Trips", "Night Driving", "Sedan Specialist"],
    languages: ["Hindi", "English"],
    reviewsCount: 92,
    status: "available"
  },
  {
    id: "d3",
    name: "Manoj Das",
    experience: "12 Years",
    rating: 5.0,
    tripsCompleted: 2100,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300&h=300",
    specializations: ["Airport Transfers", "Highway Pro", "Automatic Gear"],
    languages: ["Bengali", "Hindi", "English"],
    reviewsCount: 312,
    status: "available"
  },
  {
    id: "d4",
    name: "Sanjay Dutta",
    experience: "10 Years",
    rating: 4.8,
    tripsCompleted: 1540,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300",
    specializations: ["Wedding Rentals", "SUV Specialist", "Corporate Rentals"],
    languages: ["Bengali", "Hindi"],
    reviewsCount: 220,
    status: "available"
  },
  {
    id: "d5",
    name: "Vikram Sen",
    experience: "7 Years",
    rating: 4.9,
    tripsCompleted: 1110,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=300",
    specializations: ["Local Sightseeing", "Outstation Trips", "Night Driving"],
    languages: ["Bengali", "Hindi", "English"],
    reviewsCount: 145,
    status: "available"
  }
];

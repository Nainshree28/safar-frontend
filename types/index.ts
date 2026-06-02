export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface TripPlan {
  destination: string;
  days: number;
  budget: number;
  currency: string;
  itinerary: DayPlan[];
  flights?: FlightOption[];
  hotels?: HotelOption[];
  totalCost: number;
}

export interface DayPlan {
  day: number;
  date?: string;
  activities: Activity[];
  meals: Meal[];
  transport?: string;
  estimatedCost: number;
}

export interface Activity {
  time: string;
  name: string;
  description: string;
  cost: number;
  type: "sightseeing" | "adventure" | "culture" | "food" | "relaxation";
}

export interface Meal {
  type: "breakfast" | "lunch" | "dinner";
  place: string;
  cuisine: string;
  cost: number;
}

export interface FlightOption {
  airline: string;
  from: string;
  to: string;
  duration: string;
  price: number;
  type: "flight" | "train" | "bus";
  departure: string;
}

export interface HotelOption {
  name: string;
  type: string;
  pricePerNight: number;
  rating: number;
  location: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  emoji: string;
  tagline: string;
  avgBudget: number;
  currency: string;
  bestDays: string;
  tags: string[];
  gradient: string;
}


export type EventCategory =
  | "Music"
  | "Festival"
  | "Culture"
  | "Nightlife";

export type Event = {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  location: string;
  venue: string;
  price: number;
  image: string;
  featured?: boolean;
  status: "Selling fast" | "On sale" | "Coming soon";
};

export const events: Event[] = [
  {
    id: "nibiru-summer",
    title: "Nibiru Summer Festival",
    category: "Festival",
    date: "JUL 10–12, 2027",
    location: "Costinești, Romania",
    venue: "The Black Sea Coast",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    status: "Selling fast",
  },
  {
    id: "electric-nights",
    title: "Electric Nights",
    category: "Music",
    date: "AUG 21, 2027",
    location: "Bucharest, Romania",
    venue: "Arenele Romane",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85",
    status: "On sale",
  },
  {
    id: "sunset-sessions",
    title: "Sunset Sessions",
    category: "Nightlife",
    date: "JUN 18, 2027",
    location: "Constanța, Romania",
    venue: "Beach Club",
    price: 29,
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=85",
    status: "On sale",
  },
  {
    id: "urban-culture",
    title: "Urban Culture Week",
    category: "Culture",
    date: "SEP 05, 2027",
    location: "Cluj-Napoca, Romania",
    venue: "Central Park",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    status: "Coming soon",
  },
  {
    id: "soundwave",
    title: "Soundwave Experience",
    category: "Music",
    date: "JUL 24, 2027",
    location: "Bucharest, Romania",
    venue: "Romexpo",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85",
    status: "Selling fast",
  },
  {
    id: "coastal-vibes",
    title: "Coastal Vibes",
    category: "Festival",
    date: "AUG 14, 2027",
    location: "Mamaia, Romania",
    venue: "North Beach",
    price: 39,
    image:
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1200&q=85",
    status: "On sale",
  },
];

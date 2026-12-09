export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "journey", label: "Our Journey" },
  { id: "fleet", label: "Fleet" },
  { id: "business", label: "Business Model" },
  { id: "technology", label: "Technology" },
  { id: "operations", label: "Operations" },
  { id: "odyssey", label: "Odyssey Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type City = "Hyderabad" | "Bangalore";

export interface FleetItem {
  brand: string;
  city: City;
  count: number;
  category: "Passenger EV" | "Commercial / Fleet EV";
  image: string;
  alt: string;
}

export const FLEET: FleetItem[] = [
  {
    brand: "Citroën ë-C3",
    city: "Hyderabad",
    count: 13,
    category: "Passenger EV",
    image: "/media/fleet_citroen_c3.jpg",
    alt: "Citroën ë-C3 electric hatchback in urban fleet hub",
  },
  {
    brand: "Tata Xpres-T EV",
    city: "Hyderabad",
    count: 5,
    category: "Passenger EV",
    image: "/media/fleet_tata_xprest.jpg",
    alt: "Tata Xpres-T electric sedan in Hyderabad fleet",
  },
  {
    brand: "BYD e6",
    city: "Hyderabad",
    count: 3,
    category: "Passenger EV",
    image: "/media/fleet_byd_e6.jpg",
    alt: "BYD e6 electric MPV outside corporate hub",
  },
  {
    brand: "MG ZS EV",
    city: "Hyderabad",
    count: 3,
    category: "Passenger EV",
    image: "/media/fleet_mg_zs_ev.jpg",
    alt: "MG ZS EV electric SUV in minimalist depot",
  },
  {
    brand: "Tata Xpres-T EV",
    city: "Bangalore",
    count: 26,
    category: "Commercial / Fleet EV",
    image: "/media/fleet_tata_xprest.jpg",
    alt: "Tata Xpres-T commercial electric sedan at charging hub",
  },
];

export const RATES = [
  { city: "Hyderabad", vehicle: "Citroën ë-C3", rate: 1600, note: "250 km package" },
  { city: "Hyderabad", vehicle: "Citroën ë-C3", rate: 1800, note: "300 km package" },
  { city: "Hyderabad", vehicle: "BYD e6", rate: 2600, note: "Per day" },
  { city: "Bangalore", vehicle: "Tata Xpres-T EV", rate: 1250, note: "Per day" },
];

export const CALC = [
  { label: "Citroën ë-C3", qty: 13, rate: 1600 },
  { label: "BYD e6", qty: 3, rate: 2600 },
  { label: "Tata Xpres-T EV", qty: 26, rate: 1250 },
];

const SEASONAL_WAVES = [
  { month: "Jan", wave: -0.35 },
  { month: "Feb", wave: -0.15 },
  { month: "Mar", wave: 0.2 },
  { month: "Apr", wave: 0.45 },
  { month: "May", wave: 0.65 },
  { month: "Jun", wave: 0.1 },
  { month: "Jul", wave: -0.85 },
  { month: "Aug", wave: -0.65 },
  { month: "Sep", wave: -0.1 },
  { month: "Oct", wave: 0.55 },
  { month: "Nov", wave: 0.85 },
  { month: "Dec", wave: 1.0 },
] as const;

export interface MonthlyProjection {
  month: string;
  variancePct: number;
  gross: number;
  collections: number;
  expenses: number;
  net: number;
}

export function buildFluctuationSeries(params: {
  monthlyGross: number;
  opsPct: number;
  maintPct: number;
  collectionPct: number;
  fluctuationPct: number;
}): MonthlyProjection[] {
  const { monthlyGross, opsPct, maintPct, collectionPct, fluctuationPct } = params;
  const baseOps = monthlyGross * (opsPct / 100);
  const baseMaint = monthlyGross * (maintPct / 100);

  return SEASONAL_WAVES.map(({ month, wave }) => {
    const variancePct = Math.round(wave * fluctuationPct * 10) / 10;
    const factor = 1 + variancePct / 100;
    const gross = Math.round(monthlyGross * factor);
    const collections = Math.round(gross * (collectionPct / 100));
    // 40% fixed hub/staff overhead + 60% activity-linked ops; 50% scheduled + 50% usage maintenance
    const ops = Math.round(baseOps * (0.4 + 0.6 * factor));
    const maint = Math.round(baseMaint * (0.5 + 0.5 * factor));
    const expenses = ops + maint;
    const net = collections - expenses;
    return { month, variancePct, gross, collections, expenses, net };
  });
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

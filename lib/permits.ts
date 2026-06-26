// Permit guidance for installing a Level 2 (240V) EV charger dedicated circuit.
// In virtually every US jurisdiction an electrical permit is required for a new
// 240V branch circuit. Costs, timelines and inspection stages vary by AHJ — the
// figures below are TYPICAL planning ranges and must be confirmed on the official
// authority-having-jurisdiction (AHJ) site linked from each page.

export interface PermitCity {
  state: string; // full name
  stateAbbr: string;
  city: string;
  citySlug: string;
  stateSlug: string;
  permitRequired: boolean;
  typicalCost: string;
  typicalTimeline: string;
  inspections: string[];
  onlinePermitting: boolean;
  ahjName: string;
  ahjUrl: string;
}

export const PERMIT_CITIES: PermitCity[] = [
  {
    state: "California", stateAbbr: "CA", city: "Los Angeles", citySlug: "los-angeles", stateSlug: "california",
    permitRequired: true, typicalCost: "$100–$350 (electrical permit, valuation-based)", typicalTimeline: "Same-day to 1 week (express EV permitting available)",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Los Angeles Dept. of Building & Safety (LADBS)", ahjUrl: "https://www.ladbs.org",
  },
  {
    state: "California", stateAbbr: "CA", city: "San Francisco", citySlug: "san-francisco", stateSlug: "california",
    permitRequired: true, typicalCost: "$150–$400", typicalTimeline: "Same-day over-the-counter for a single circuit",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "SF Dept. of Building Inspection (DBI)", ahjUrl: "https://www.sf.gov/departments/department-building-inspection",
  },
  {
    state: "California", stateAbbr: "CA", city: "San Diego", citySlug: "san-diego", stateSlug: "california",
    permitRequired: true, typicalCost: "$100–$300", typicalTimeline: "Same-day to 3 days (online EV charger permit)",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "San Diego Development Services Dept.", ahjUrl: "https://www.sandiego.gov/development-services",
  },
  {
    state: "Arizona", stateAbbr: "AZ", city: "Phoenix", citySlug: "phoenix", stateSlug: "arizona",
    permitRequired: true, typicalCost: "$80–$250", typicalTimeline: "1–5 business days",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Phoenix Planning & Development Dept.", ahjUrl: "https://www.phoenix.gov/pdd",
  },
  {
    state: "Texas", stateAbbr: "TX", city: "Austin", citySlug: "austin", stateSlug: "texas",
    permitRequired: true, typicalCost: "$80–$220 (electrical permit)", typicalTimeline: "Same-day to 1 week",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Austin Development Services Dept.", ahjUrl: "https://www.austintexas.gov/department/development-services",
  },
  {
    state: "Texas", stateAbbr: "TX", city: "Houston", citySlug: "houston", stateSlug: "texas",
    permitRequired: true, typicalCost: "$75–$200", typicalTimeline: "1–7 business days",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Houston Permitting Center", ahjUrl: "https://www.houstonpermittingcenter.org",
  },
  {
    state: "Washington", stateAbbr: "WA", city: "Seattle", citySlug: "seattle", stateSlug: "washington",
    permitRequired: true, typicalCost: "$120–$350 (WA electrical permit via L&I or city)", typicalTimeline: "Same-day online to 1 week",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Seattle Dept. of Construction & Inspections (SDCI)", ahjUrl: "https://www.seattle.gov/sdci",
  },
  {
    state: "Colorado", stateAbbr: "CO", city: "Denver", citySlug: "denver", stateSlug: "colorado",
    permitRequired: true, typicalCost: "$100–$300", typicalTimeline: "1–5 business days",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Denver Community Planning & Development", ahjUrl: "https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Community-Planning-and-Development",
  },
  {
    state: "Illinois", stateAbbr: "IL", city: "Chicago", citySlug: "chicago", stateSlug: "illinois",
    permitRequired: true, typicalCost: "$100–$300 (licensed electrician usually required)", typicalTimeline: "1–10 business days",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Chicago Dept. of Buildings", ahjUrl: "https://www.chicago.gov/city/en/depts/bldgs.html",
  },
  {
    state: "Oregon", stateAbbr: "OR", city: "Portland", citySlug: "portland", stateSlug: "oregon",
    permitRequired: true, typicalCost: "$100–$280 (minor label / electrical permit)", typicalTimeline: "Same-day to 5 days",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Portland Bureau of Development Services", ahjUrl: "https://www.portland.gov/bds",
  },
  {
    state: "Massachusetts", stateAbbr: "MA", city: "Boston", citySlug: "boston", stateSlug: "massachusetts",
    permitRequired: true, typicalCost: "$100–$300", typicalTimeline: "1–7 business days",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Boston Inspectional Services Dept.", ahjUrl: "https://www.boston.gov/departments/inspectional-services",
  },
  {
    state: "New York", stateAbbr: "NY", city: "New York City", citySlug: "new-york-city", stateSlug: "new-york",
    permitRequired: true, typicalCost: "$150–$450 (licensed electrician + filing)", typicalTimeline: "1–3 weeks",
    inspections: ["Electrical (DOB) inspection / sign-off"], onlinePermitting: true,
    ahjName: "NYC Dept. of Buildings", ahjUrl: "https://www.nyc.gov/site/buildings/index.page",
  },
  {
    state: "Florida", stateAbbr: "FL", city: "Miami", citySlug: "miami", stateSlug: "florida",
    permitRequired: true, typicalCost: "$100–$300", typicalTimeline: "1–10 business days",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "City of Miami Building Dept.", ahjUrl: "https://www.miami.gov/Government/Departments-Organizations/Building",
  },
  {
    state: "Georgia", stateAbbr: "GA", city: "Atlanta", citySlug: "atlanta", stateSlug: "georgia",
    permitRequired: true, typicalCost: "$80–$250", typicalTimeline: "1–10 business days",
    inspections: ["Final electrical inspection"], onlinePermitting: true,
    ahjName: "Atlanta Office of Buildings", ahjUrl: "https://www.atlantaga.gov/government/departments/city-planning",
  },
];

export function getCity(stateSlug: string, citySlug: string) {
  return PERMIT_CITIES.find((c) => c.stateSlug === stateSlug && c.citySlug === citySlug);
}

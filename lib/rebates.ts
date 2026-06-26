// Utility EV-charger rebate guidance. Program terms, amounts and eligibility
// change frequently — every figure here is a TYPICAL/historical range and must be
// confirmed on the official program page linked from each row. We never guarantee
// an amount; the lookup exists to point installers and homeowners to the right
// program quickly.

export interface RebateProgram {
  state: string;
  stateAbbr: string;
  stateSlug: string;
  utility: string;
  utilitySlug: string;
  programName: string;
  typicalIncentive: string;
  appliesTo: string;
  officialUrl: string;
}

export const REBATE_PROGRAMS: RebateProgram[] = [
  {
    state: "California", stateAbbr: "CA", stateSlug: "california", utility: "Pacific Gas & Electric", utilitySlug: "pge",
    programName: "PG&E Electric Vehicle programs", typicalIncentive: "Varies — EV rate plans + periodic charger/wiring rebates (verify current offer)",
    appliesTo: "Residential L2 charger / make-ready wiring", officialUrl: "https://www.pge.com/en/clean-energy/electric-vehicles.html",
  },
  {
    state: "California", stateAbbr: "CA", stateSlug: "california", utility: "Southern California Edison", utilitySlug: "sce",
    programName: "SCE Charge Ready Home", typicalIncentive: "Historically up to ~$1,500 toward panel/wiring make-ready (verify)",
    appliesTo: "Residential make-ready for L2 charging", officialUrl: "https://www.sce.com/residential/electric-vehicles",
  },
  {
    state: "California", stateAbbr: "CA", stateSlug: "california", utility: "San Diego Gas & Electric", utilitySlug: "sdge",
    programName: "SDG&E EV programs", typicalIncentive: "Varies — EV-TOU rate credits + periodic charger incentives (verify)",
    appliesTo: "Residential EV charging", officialUrl: "https://www.sdge.com/residential/electric-vehicles",
  },
  {
    state: "New York", stateAbbr: "NY", stateSlug: "new-york", utility: "Con Edison", utilitySlug: "coned",
    programName: "Con Edison PowerReady / SmartCharge", typicalIncentive: "Make-ready incentives + monthly off-peak charging rewards (verify)",
    appliesTo: "Residential & multifamily L2 charging", officialUrl: "https://www.coned.com/en/our-energy-future/electric-vehicles",
  },
  {
    state: "Colorado", stateAbbr: "CO", stateSlug: "colorado", utility: "Xcel Energy", utilitySlug: "xcel-energy",
    programName: "Xcel Energy EV Accelerate At Home / wiring rebate", typicalIncentive: "Historically up to ~$500 wiring rebate; managed-charging credits (verify)",
    appliesTo: "Residential L2 charger install", officialUrl: "https://www.xcelenergy.com/ev",
  },
  {
    state: "Texas", stateAbbr: "TX", stateSlug: "texas", utility: "Austin Energy", utilitySlug: "austin-energy",
    programName: "Austin Energy Home Charging rebate", typicalIncentive: "Historically up to ~$1,200 (50% of cost) for a qualifying L2 charger (verify)",
    appliesTo: "Residential L2 charger + circuit", officialUrl: "https://austinenergy.com/green-power/plug-in-austin",
  },
  {
    state: "Washington", stateAbbr: "WA", stateSlug: "washington", utility: "Seattle City Light", utilitySlug: "seattle-city-light",
    programName: "Seattle City Light Transportation Electrification", typicalIncentive: "Varies — rebates and pilots for L2 charging (verify)",
    appliesTo: "Residential & commercial charging", officialUrl: "https://www.seattle.gov/city-light",
  },
  {
    state: "Massachusetts", stateAbbr: "MA", stateSlug: "massachusetts", utility: "National Grid", utilitySlug: "national-grid",
    programName: "National Grid / Mass EV charging programs", typicalIncentive: "Make-ready + off-peak charging incentives (verify)",
    appliesTo: "Residential L2 charging", officialUrl: "https://www.nationalgridus.com",
  },
  {
    state: "North Carolina", stateAbbr: "NC", stateSlug: "north-carolina", utility: "Duke Energy", utilitySlug: "duke-energy",
    programName: "Duke Energy EV programs", typicalIncentive: "Varies — managed charging credits and pilots (verify)",
    appliesTo: "Residential EV charging", officialUrl: "https://www.duke-energy.com",
  },
  {
    state: "Virginia", stateAbbr: "VA", stateSlug: "virginia", utility: "Dominion Energy", utilitySlug: "dominion-energy",
    programName: "Dominion Energy Smart Charging", typicalIncentive: "Off-peak charging incentives + pilots (verify)",
    appliesTo: "Residential L2 charging", officialUrl: "https://www.dominionenergy.com",
  },
];

export function getRebate(stateSlug: string, utilitySlug: string) {
  return REBATE_PROGRAMS.find((r) => r.stateSlug === stateSlug && r.utilitySlug === utilitySlug);
}

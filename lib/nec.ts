// NEC Article 625 (Electric Vehicle Power Transfer System) + Article 220 helpers.
// EVSE is a CONTINUOUS load, so per NEC 625.41 / 210.20(A) the branch circuit and
// overcurrent device must be sized at 125% of the rated charging current.
//
// All ampacities below use the 75 deg-C column of NEC Table 310.16 for copper,
// with the small-conductor limits of NEC 240.4(D) applied (14/12/10 AWG capped).
// These are standard residential assumptions. Always confirm with a licensed
// electrician and the inspecting authority — this tool is for planning estimates.

export const STANDARD_BREAKERS = [15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100];

// Common Level 2 EVSE rated charging currents (amps) at 240V.
export const COMMON_EVSE_AMPS = [16, 24, 32, 40, 48, 50, 60, 80];

type WireRow = { breaker: number; copper: string; aluminum: string };

// Copper / aluminum sizing for a given breaker, 75 deg-C terminations.
const WIRE_TABLE: WireRow[] = [
  { breaker: 15, copper: "14 AWG", aluminum: "12 AWG" },
  { breaker: 20, copper: "12 AWG", aluminum: "10 AWG" },
  { breaker: 25, copper: "10 AWG", aluminum: "10 AWG" },
  { breaker: 30, copper: "10 AWG", aluminum: "8 AWG" },
  { breaker: 35, copper: "8 AWG", aluminum: "8 AWG" },
  { breaker: 40, copper: "8 AWG", aluminum: "6 AWG" },
  { breaker: 45, copper: "8 AWG", aluminum: "6 AWG" },
  { breaker: 50, copper: "8 AWG", aluminum: "6 AWG" },
  { breaker: 60, copper: "6 AWG", aluminum: "4 AWG" },
  { breaker: 70, copper: "4 AWG", aluminum: "3 AWG" },
  { breaker: 80, copper: "4 AWG", aluminum: "2 AWG" },
  { breaker: 90, copper: "3 AWG", aluminum: "1 AWG" },
  { breaker: 100, copper: "3 AWG", aluminum: "1/0 AWG" },
];

export function nextStandardBreaker(amps: number): number {
  for (const b of STANDARD_BREAKERS) {
    if (b >= amps) return b;
  }
  return STANDARD_BREAKERS[STANDARD_BREAKERS.length - 1];
}

export function wireForBreaker(breaker: number): WireRow {
  for (const row of WIRE_TABLE) {
    if (row.breaker >= breaker) return row;
  }
  return WIRE_TABLE[WIRE_TABLE.length - 1];
}

export interface CalcInput {
  panelAmps: number; // main service / panel rating
  serviceVoltage: number; // typically 240
  existingLoadAmps: number; // calculated existing demand load in amps
  chargingAmps: number; // EVSE rated output current
  conductorMaterial: "copper" | "aluminum";
  oneWayDistanceFt: number; // run length from panel to EVSE
}

export interface CalcResult {
  continuousLoadAmps: number;
  requiredAmpacity: number; // 125% of charging amps
  recommendedBreaker: number;
  wireCopper: string;
  wireAluminum: string;
  recommendedWire: string;
  spareAmps: number;
  spareAfterEvse: number;
  panelPass: boolean;
  maxFitChargerAmps: number;
  estCircuitCostLow: number;
  estCircuitCostHigh: number;
  needsPanelUpgrade: boolean;
  loadManagementOption: boolean;
  notes: string[];
}

export function calculate(input: CalcInput): CalcResult {
  const {
    panelAmps,
    existingLoadAmps,
    chargingAmps,
    conductorMaterial,
    oneWayDistanceFt,
  } = input;

  const continuousLoadAmps = chargingAmps;
  const requiredAmpacity = Math.ceil(chargingAmps * 1.25);
  const recommendedBreaker = nextStandardBreaker(requiredAmpacity);
  const wire = wireForBreaker(recommendedBreaker);
  const recommendedWire =
    conductorMaterial === "aluminum" ? wire.aluminum : wire.copper;

  const spareAmps = Math.max(0, panelAmps - existingLoadAmps);
  const spareAfterEvse = spareAmps - requiredAmpacity;
  const panelPass = spareAfterEvse >= 0;

  // Largest EVSE charging current that fits the remaining capacity (continuous, x1.25).
  const maxFitRaw = Math.floor(spareAmps / 1.25);
  const maxFitChargerAmps = [...COMMON_EVSE_AMPS]
    .filter((a) => a <= maxFitRaw)
    .pop() ?? Math.max(0, maxFitRaw);

  // Rough installed cost of a dedicated 240V circuit. Scales with breaker size
  // (heavier wire) and run length. Planning estimate only.
  const base = 450;
  const perFoot = recommendedBreaker >= 60 ? 9 : recommendedBreaker >= 40 ? 6 : 4;
  const ampFactor = recommendedBreaker * 4;
  const estCircuitCostLow = Math.round((base + perFoot * oneWayDistanceFt + ampFactor) / 10) * 10;
  const estCircuitCostHigh = Math.round((estCircuitCostLow * 1.9) / 10) * 10;

  const needsPanelUpgrade = !panelPass && maxFitChargerAmps < 16;
  const loadManagementOption = !panelPass && maxFitChargerAmps >= 16;

  const notes: string[] = [];
  notes.push(
    `EVSE is a continuous load, so NEC 625.41 requires the circuit at 125% of the ${chargingAmps}A rating = ${requiredAmpacity}A minimum ampacity.`
  );
  notes.push(
    `Next standard overcurrent device is a ${recommendedBreaker}A breaker, served by ${recommendedWire} ${conductorMaterial} (75°C terminations).`
  );
  if (panelPass) {
    notes.push(
      `Your ${panelAmps}A panel has about ${spareAmps}A of spare capacity, leaving ~${spareAfterEvse}A after this charger. The existing service can carry it.`
    );
  } else if (loadManagementOption) {
    notes.push(
      `Spare capacity (~${spareAmps}A) is below the ${requiredAmpacity}A this charger needs. Options: dial the EVSE down to ~${maxFitChargerAmps}A, or add a NEC 625.42 load-management (EMS) device so the charger sheds load when the home peaks.`
    );
  } else {
    notes.push(
      `Spare capacity (~${spareAmps}A) is too low even for a 16A charger. A service or panel upgrade is likely required before installing Level 2 charging.`
    );
  }
  notes.push(
    "Wire and breaker sizing assumes a single 240V branch circuit at 75°C terminations. Voltage drop on long runs (>100 ft) may push you up one wire size."
  );

  return {
    continuousLoadAmps,
    requiredAmpacity,
    recommendedBreaker,
    wireCopper: wire.copper,
    wireAluminum: wire.aluminum,
    recommendedWire,
    spareAmps,
    spareAfterEvse,
    panelPass,
    maxFitChargerAmps,
    estCircuitCostLow,
    estCircuitCostHigh,
    needsPanelUpgrade,
    loadManagementOption,
    notes,
  };
}

// Simplified NEC 220 standard-method estimator: turns home details into an
// approximate existing demand load (amps) when the user doesn't know it.
export interface EstimateInput {
  squareFeet: number;
  voltage: number;
  hasElectricRange: boolean;
  hasElectricDryer: boolean;
  hasElectricWaterHeater: boolean;
  hasCentralAc: boolean;
  acTons: number;
}

export function estimateExistingLoad(e: EstimateInput): number {
  // General lighting: 3 VA/sq ft + two 1500 VA small-appliance circuits + 1500 VA laundry.
  const general = 3 * e.squareFeet + 1500 * 2 + 1500;
  // Demand factor: first 3000 VA at 100%, remainder at 35%.
  const generalDemand = 3000 + Math.max(0, general - 3000) * 0.35;

  let appliances = 0;
  if (e.hasElectricRange) appliances += 8000; // single range demand (NEC 220.55 col C, 1 unit)
  if (e.hasElectricDryer) appliances += 5000; // NEC 220.54 min
  if (e.hasElectricWaterHeater) appliances += 4500;
  // HVAC: ~3500 VA per ton of cooling (compressor + air handler), at 100%.
  if (e.hasCentralAc) appliances += Math.max(0, e.acTons) * 3500;

  const totalVa = generalDemand + appliances;
  return Math.round(totalVa / e.voltage);
}

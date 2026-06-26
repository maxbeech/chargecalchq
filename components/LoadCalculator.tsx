"use client";

import { useMemo, useState } from "react";
import {
  calculate,
  estimateExistingLoad,
  COMMON_EVSE_AMPS,
  type CalcInput,
} from "@/lib/nec";

const PANELS = [100, 125, 150, 200, 225, 320, 400];

export function LoadCalculator() {
  const [panelAmps, setPanelAmps] = useState(200);
  const [chargingAmps, setChargingAmps] = useState(48);
  const [existingLoadAmps, setExistingLoadAmps] = useState(95);
  const [conductorMaterial, setConductorMaterial] = useState<"copper" | "aluminum">("copper");
  const [oneWayDistanceFt, setOneWayDistanceFt] = useState(40);
  const [showEstimator, setShowEstimator] = useState(false);

  // Estimator inputs
  const [squareFeet, setSquareFeet] = useState(2000);
  const [hasElectricRange, setHasElectricRange] = useState(true);
  const [hasElectricDryer, setHasElectricDryer] = useState(true);
  const [hasElectricWaterHeater, setHasElectricWaterHeater] = useState(false);
  const [hasCentralAc, setHasCentralAc] = useState(true);
  const [acTons, setAcTons] = useState(3);

  const input: CalcInput = {
    panelAmps,
    serviceVoltage: 240,
    existingLoadAmps,
    chargingAmps,
    conductorMaterial,
    oneWayDistanceFt,
  };

  const result = useMemo(() => calculate(input), [
    panelAmps,
    chargingAmps,
    existingLoadAmps,
    conductorMaterial,
    oneWayDistanceFt,
  ]);

  function applyEstimate() {
    const amps = estimateExistingLoad({
      squareFeet,
      voltage: 240,
      hasElectricRange,
      hasElectricDryer,
      hasElectricWaterHeater,
      hasCentralAc,
      acTons,
    });
    setExistingLoadAmps(amps);
    setShowEstimator(false);
  }

  return (
    <div id="calculator" className="mx-auto max-w-5xl scroll-mt-20 px-4">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* Inputs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Your install</h2>
          <p className="mt-1 text-sm text-slate-500">
            NEC Article 625 sizing for a 240V Level 2 charger.
          </p>

          <div className="mt-5 space-y-5">
            <Field label="Main panel / service rating">
              <select
                className="input"
                value={panelAmps}
                onChange={(e) => setPanelAmps(Number(e.target.value))}
              >
                {PANELS.map((p) => (
                  <option key={p} value={p}>{p} A</option>
                ))}
              </select>
            </Field>

            <Field label="EVSE charging current (rated output)">
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={16}
                  max={80}
                  step={1}
                  value={chargingAmps}
                  onChange={(e) => setChargingAmps(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
                <span className="w-16 shrink-0 text-right font-mono font-semibold text-slate-900">{chargingAmps} A</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {COMMON_EVSE_AMPS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setChargingAmps(a)}
                    className={`rounded-md px-2 py-1 text-xs font-medium transition ${
                      chargingAmps === a
                        ? "bg-brand-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {a}A
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Existing calculated load on the panel">
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  className="input"
                  value={existingLoadAmps}
                  min={0}
                  onChange={(e) => setExistingLoadAmps(Number(e.target.value))}
                />
                <span className="shrink-0 text-sm text-slate-500">amps</span>
              </div>
              <button
                type="button"
                onClick={() => setShowEstimator((s) => !s)}
                className="mt-2 text-sm font-medium text-brand-700 hover:underline"
              >
                {showEstimator ? "Hide estimator" : "Don't know it? Estimate from home details →"}
              </button>
            </Field>

            {showEstimator && (
              <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-4">
                <p className="text-sm font-semibold text-slate-900">NEC 220 standard-method estimate</p>
                <div className="mt-3 space-y-3">
                  <Field label="Home size (sq ft)">
                    <input
                      type="number"
                      className="input"
                      value={squareFeet}
                      onChange={(e) => setSquareFeet(Number(e.target.value))}
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <Check label="Electric range" checked={hasElectricRange} onChange={setHasElectricRange} />
                    <Check label="Electric dryer" checked={hasElectricDryer} onChange={setHasElectricDryer} />
                    <Check label="Electric water heater" checked={hasElectricWaterHeater} onChange={setHasElectricWaterHeater} />
                    <Check label="Central A/C" checked={hasCentralAc} onChange={setHasCentralAc} />
                  </div>
                  {hasCentralAc && (
                    <Field label="A/C size (tons)">
                      <input
                        type="number"
                        className="input"
                        value={acTons}
                        step={0.5}
                        onChange={(e) => setAcTons(Number(e.target.value))}
                      />
                    </Field>
                  )}
                  <button
                    type="button"
                    onClick={applyEstimate}
                    className="w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    Use this estimate
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <Field label="Conductor material">
                <select
                  className="input"
                  value={conductorMaterial}
                  onChange={(e) => setConductorMaterial(e.target.value as "copper" | "aluminum")}
                >
                  <option value="copper">Copper</option>
                  <option value="aluminum">Aluminum</option>
                </select>
              </Field>
              <Field label="Run length (ft)">
                <input
                  type="number"
                  className="input"
                  value={oneWayDistanceFt}
                  min={0}
                  onChange={(e) => setOneWayDistanceFt(Number(e.target.value))}
                />
              </Field>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Results</h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                result.panelPass
                  ? "bg-brand-100 text-brand-800"
                  : result.needsPanelUpgrade
                  ? "bg-rose-100 text-rose-700"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {result.panelPass ? "PANEL OK" : result.needsPanelUpgrade ? "UPGRADE LIKELY" : "TIGHT — MANAGE LOAD"}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Stat label="Required circuit ampacity" value={`${result.requiredAmpacity} A`} hint="125% of charging current" />
            <Stat label="Recommended breaker" value={`${result.recommendedBreaker} A`} hint="Next standard size" />
            <Stat label={`${conductorMaterial === "copper" ? "Copper" : "Aluminum"} wire`} value={result.recommendedWire} hint="75°C terminations" />
            <Stat label="Panel spare capacity" value={`~${result.spareAmps} A`} hint={`After charger: ${result.spareAfterEvse >= 0 ? "+" : ""}${result.spareAfterEvse} A`} />
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-slate-600">Estimated dedicated circuit cost</span>
              <span className="text-xl font-bold text-slate-900">
                ${result.estCircuitCostLow.toLocaleString()}–${result.estCircuitCostHigh.toLocaleString()}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Installed, parts + labor. Panel upgrades and trenching are extra.</p>
          </div>

          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {result.notes.map((n, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-0.5 text-brand-600">●</span>
                <span>{n}</span>
              </li>
            ))}
          </ul>

          {!result.panelPass && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>Largest charger that fits today: ~{result.maxFitChargerAmps} A.</strong>{" "}
              A NEC 625.42 energy-management system (EMS) often lets you keep a higher-amp charger by
              automatically shedding charging when the home peaks — usually cheaper than a service upgrade.
            </div>
          )}
        </div>
      </div>

      <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-slate-500">
        Planning estimate only. Final breaker, wire, and panel decisions must be made by a licensed
        electrician per the adopted NEC edition and verified by your local inspector.
      </p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded accent-brand-600"
      />
      <span className="text-slate-700">{label}</span>
    </label>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-0.5 text-lg font-bold text-slate-900">{value}</div>
      {hint && <div className="text-[11px] text-slate-400">{hint}</div>}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";

type Unit = "km" | "mi";

const unitLabels: Record<Unit, string> = {
  km: "kilometer",
  mi: "mile",
};

function formatNumber(value: number, digits = 2) {
  return Number(value.toFixed(digits)).toString();
}

function formatPace(minutesPerUnit: number) {
  if (!Number.isFinite(minutesPerUnit) || minutesPerUnit <= 0) return "—";
  const totalSeconds = Math.round(minutesPerUnit * 60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function formatDuration(totalMinutes: number) {
  const totalSeconds = Math.round(totalMinutes * 60);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}

export function PaceCalculatorTool() {
  const [distance, setDistance] = useState("5");
  const [unit, setUnit] = useState<Unit>("km");
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("30");
  const [seconds, setSeconds] = useState("0");

  const result = useMemo(() => {
    const distanceValue = Number(distance);
    const totalMinutes = Number(hours) * 60 + Number(minutes) + Number(seconds) / 60;

    if (!distanceValue || distanceValue <= 0 || !Number.isFinite(totalMinutes) || totalMinutes <= 0) {
      return null;
    }

    const miles = unit === "km" ? distanceValue * 0.621371 : distanceValue;
    const kilometers = unit === "mi" ? distanceValue * 1.60934 : distanceValue;
    const pacePerKm = totalMinutes / kilometers;
    const pacePerMile = totalMinutes / miles;
    const speedKph = kilometers / (totalMinutes / 60);
    const speedMph = miles / (totalMinutes / 60);

    const splitTargets = [1, 3, 5, 10, 13.1, 21.1, 26.2, 42.2]
      .filter((target) => target <= Math.max(kilometers, miles * 1.60934) + 0.01)
      .map((target) => ({
        label: `${target} km`,
        duration: formatDuration(pacePerKm * target),
      }));

    return {
      pacePerKm: formatPace(pacePerKm),
      pacePerMile: formatPace(pacePerMile),
      speedKph: formatNumber(speedKph),
      speedMph: formatNumber(speedMph),
      totalTime: formatDuration(totalMinutes),
      splitTargets,
    };
  }, [distance, unit, hours, minutes, seconds]);

  return (
    <section className="panel section" aria-labelledby="pace-tool-heading">
      <div className="tool-grid">
        <div className="panel-stack">
          <div>
            <h2 id="pace-tool-heading" className="section-title">Running pace calculator</h2>
            <p className="note">Enter your distance and finish time to calculate pace per mile, pace per kilometer, and average speed.</p>
          </div>
          <div className="form-grid">
            <label className="field">
              <span>Distance</span>
              <input className="input" inputMode="decimal" value={distance} onChange={(event) => setDistance(event.target.value)} />
            </label>
            <label className="field">
              <span>Unit</span>
              <select className="select" value={unit} onChange={(event) => setUnit(event.target.value as Unit)}>
                <option value="km">Kilometers</option>
                <option value="mi">Miles</option>
              </select>
            </label>
            <label className="field">
              <span>Hours</span>
              <input className="input" inputMode="numeric" value={hours} onChange={(event) => setHours(event.target.value)} />
            </label>
            <label className="field">
              <span>Minutes</span>
              <input className="input" inputMode="numeric" value={minutes} onChange={(event) => setMinutes(event.target.value)} />
            </label>
            <label className="field">
              <span>Seconds</span>
              <input className="input" inputMode="numeric" value={seconds} onChange={(event) => setSeconds(event.target.value)} />
            </label>
          </div>
          <div className="card">
            <h3>How to use</h3>
            <ol className="inline-list">
              <li>Enter the race or workout distance.</li>
              <li>Add your total time in hours, minutes, and seconds.</li>
              <li>Read your pace, speed, and estimated split times instantly.</li>
            </ol>
          </div>
        </div>

        <aside className="panel-stack" aria-live="polite">
          <div className="result-hero">
            <p className="note">Average pace</p>
            <h3>{result ? `${result.pacePerKm}/km` : "—"}</h3>
            <p>{result ? `${result.pacePerMile} per mile • Total time ${result.totalTime}` : `Add a valid distance and time to calculate your ${unitLabels[unit]} pace.`}</p>
          </div>

          <div className="kpi-grid">
            <article className="kpi-card">
              <span className="split-label">Pace per km</span>
              <strong>{result?.pacePerKm || "—"}</strong>
            </article>
            <article className="kpi-card">
              <span className="split-label">Pace per mile</span>
              <strong>{result?.pacePerMile || "—"}</strong>
            </article>
            <article className="kpi-card">
              <span className="split-label">Avg speed</span>
              <strong>{result ? `${result.speedKph} km/h` : "—"}</strong>
            </article>
          </div>

          <div className="card">
            <h3>Common race splits</h3>
            <div className="split-grid">
              {result?.splitTargets.length ? (
                result.splitTargets.map((split) => (
                  <div key={split.label} className="split-row">
                    <span>{split.label}</span>
                    <strong>{split.duration}</strong>
                  </div>
                ))
              ) : (
                <p className="note">Split estimates will appear once you enter a valid run or walk time.</p>
              )}
            </div>
          </div>

          <div className="card">
            <h3>Quick benchmarks</h3>
            <ul className="inline-list">
              <li>5K in 30:00 = 6:00/km pace</li>
              <li>10K in 50:00 = 5:00/km pace</li>
              <li>Half marathon in 2:00:00 = 5:41/km pace</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

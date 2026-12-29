"use client";

import React, { useMemo, useState } from "react";

export default function VCE100V2EvaluationDashboard({ data, simulationData }) {
  const [thresholdHz, setThresholdHz] = useState("0.0000001");

  const results = data?.results || {};
  const names = data?.virus_names || {};
  const masses = data?.virus_masses_fg || {};
  const simulation = simulationData || {};

  // Preserve every individual virus ID and its original probability.
  const entries = useMemo(
    () =>
      Object.entries(results)
        .map(([id, probability]) => ({
          id: Number(id),
          probability: Number(probability),
          name: names[id] || `Virus ${id}`,
          mass: masses[id] ?? null,
        }))
        .filter(
          (item) =>
            Number.isInteger(item.id) &&
            item.id >= 1 &&
            item.id <= 100 &&
            Number.isFinite(item.probability)
        )
        .sort((a, b) => a.id - b.id),
    [results, names, masses]
  );

  // Sensor frequency evaluation.
  const measuredFrequency = Number(simulation.measured_frequency_hz);
  const baseFrequency = Number(simulation.base_frequency_hz);
  const threshold = Number(thresholdHz);

  const frequencyDataAvailable =
    simulation.measured_frequency_hz !== null &&
    simulation.measured_frequency_hz !== undefined &&
    simulation.base_frequency_hz !== null &&
    simulation.base_frequency_hz !== undefined &&
    Number.isFinite(measuredFrequency) &&
    Number.isFinite(baseFrequency);

  const measuredShift = frequencyDataAvailable
    ? Math.abs(measuredFrequency - baseFrequency)
    : null;

  const thresholdValid = Number.isFinite(threshold) && threshold >= 0;

  const thresholdPassed =
    measuredShift !== null &&
    thresholdValid &&
    measuredShift >= threshold;

  // Group repeated masses without merging individual virus identities.
  // No probability comparison or YES/NO evaluation is performed.
  const massGroups = useMemo(() => {
    const groups = new Map();

    entries.forEach((item) => {
      if (item.mass === null || item.mass === undefined) return;

      const key = String(item.mass);

      if (!groups.has(key)) {
        groups.set(key, []);
      }

      groups.get(key).push(item);
    });

    return Array.from(groups.entries())
      .filter(([, group]) => group.length > 1)
      .map(([mass, group]) => ({
        mass,
        group,
      }));
  }, [entries]);

  const completeProbabilitySet =
    entries.length === 100 &&
    new Set(entries.map((item) => item.id)).size === 100;

  const card = {
    background: "#fff",
    border: "1px solid #dbe2ea",
    borderRadius: 10,
    padding: 18,
    marginBottom: 20,
    color: "#172033",
  };

  const input = {
    padding: 8,
    border: "1px solid #cbd5e1",
    borderRadius: 6,
    width: 180,
    maxWidth: "100%",
  };

  const table = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 13,
  };

  const cell = {
    borderBottom: "1px solid #e2e8f0",
    padding: 9,
    textAlign: "left",
  };

  const badge = (passed) => ({
    display: "inline-block",
    padding: "4px 9px",
    borderRadius: 5,
    fontWeight: 600,
    background: passed ? "#dcfce7" : "#fee2e2",
    color: passed ? "#166534" : "#991b1b",
  });

  if (!data) {
    return (
      <div style={card}>
        <h2>VCE-100 V2 Evaluation</h2>
        <p>
          No V2 classification results are available yet.
          Run the V2 classifier first.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, color: "#172033" }}>
      <h1 style={{ fontSize: 26, fontWeight: 700 }}>
        VCE-100 V2 Evaluation Dashboard
      </h1>

      <p style={{ color: "#64748b" }}>
        Evaluation of simulated sensor-frequency values and
        repeated-mass probability outputs. Individual virus
        identities and their original probability values are
        preserved without assigning YES/NO evaluation results.
      </p>

      <div
        style={{
          ...card,
          background: "#fff7ed",
          borderColor: "#fed7aa",
        }}
      >
        <strong>Scientific data qualification</strong>

        <p>
          The frequency values supplied by the current simulation
          response are synthetic values. They are not physical
          sensor measurements or experimental validation.
        </p>

        <p>
          Model version: {data.model_version || "V2"}
        </p>
      </div>

      {/* SECTION A */}
      <section style={card}>
        <h2>Section A — Sensor Detection Threshold</h2>

        <p>The measured frequency shift is calculated as:</p>

        <p style={{ fontWeight: 700 }}>
          |Measured frequency − Baseline frequency|
        </p>

        <label>
          Minimum detectable frequency change (Hz):{" "}
          <input
            type="number"
            min="0"
            step="any"
            value={thresholdHz}
            onChange={(event) =>
              setThresholdHz(event.target.value)
            }
            style={input}
          />
        </label>

        {frequencyDataAvailable && thresholdValid ? (
          <div style={{ marginTop: 15 }}>
            <p>
              Baseline frequency:{" "}
              {baseFrequency.toExponential(8)} Hz
            </p>

            <p>
              Measured frequency:{" "}
              {measuredFrequency.toExponential(8)} Hz
            </p>

            <p>
              Absolute measured shift:{" "}
              <strong>
                {measuredShift.toExponential(8)} Hz
              </strong>
            </p>

            <p>
              Detection threshold:{" "}
              {threshold.toExponential(8)} Hz
            </p>

            <span style={badge(thresholdPassed)}>
              {thresholdPassed
                ? "ABOVE DETECTION THRESHOLD"
                : "BELOW DETECTION THRESHOLD"}
            </span>

            <p style={{ marginTop: 12 }}>
              {thresholdPassed
                ? "The simulated frequency shift meets or exceeds the selected threshold."
                : "The simulated frequency shift is below the selected threshold. The measurement is retained and flagged."}
            </p>
          </div>
        ) : (
          <p style={{ color: "#b91c1c" }}>
            Frequency data is unavailable or the threshold is invalid.
          </p>
        )}

        <p style={{ fontSize: 12, color: "#64748b" }}>
          This section reports frequency shifts in Hz. It does not
          treat classifier probabilities as frequency measurements.
          The displayed simulation values must not be interpreted
          as physical sensor validation.
        </p>
      </section>

      {/* SECTION B */}
      <section style={card}>
        <h2>Section B — Repeated-Mass Probability Analysis</h2>

        <p>
          Viruses with identical mass values remain separate
          classification identities. Their virus IDs are never
          collapsed into a single class.
        </p>

        <p style={{ fontSize: 13, color: "#475569" }}>
          This section displays the original probability values
          supplied by V2 Testing. It does not calculate probability
          differences, dominant probability references, or
          YES/NO evaluation outcomes.
        </p>

        <p>
          <strong>Probability entries available:</strong>{" "}
          {entries.length} / 100
        </p>

        <div
          style={{
            padding: 10,
            background: completeProbabilitySet
              ? "#dcfce7"
              : "#fff7ed",
            borderRadius: 6,
          }}
        >
          {completeProbabilitySet
            ? "All 100 distinct virus IDs have probability entries."
            : "Incomplete probability set: analysis covers only returned classes. Missing classes are not assumed to have zero probability."}
        </div>

        <h3 style={{ marginTop: 20 }}>
          Repeated-Mass Groups
        </h3>

        {massGroups.length === 0 ? (
          <p>
            No repeated-mass groups are available in the current
            results. Check whether valid mass metadata was supplied.
          </p>
        ) : (
          massGroups.map((group) => (
            <div
              key={group.mass}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: 8,
                padding: 12,
                marginBottom: 15,
              }}
            >
              <h4>
                Mass: {group.mass} fg — {group.group.length} viruses
              </h4>

              <div style={{ overflowX: "auto" }}>
                <table style={table}>
                  <thead>
                    <tr>
                      {[
                        "Virus ID",
                        "Virus Name",
                        "Mass (fg)",
                        "Probability",
                      ].map((heading) => (
                        <th key={heading} style={cell}>
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {group.group.map((item) => (
                      <tr key={item.id}>
                        <td style={cell}>{item.id}</td>

                        <td style={cell}>
                          {item.name}
                        </td>

                        <td style={cell}>
                          {item.mass}
                        </td>

                        <td style={cell}>
                          {item.probability.toExponential(12)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}

        <p style={{ fontSize: 12, color: "#64748b" }}>
          Repeated-mass grouping is used only to organize and
          display the probability outputs. No virus is classified
          as successful or unsuccessful based on probability
          similarity. All individual virus IDs and their original
          probability values are retained.
        </p>
      </section>
    </div>
  );
}
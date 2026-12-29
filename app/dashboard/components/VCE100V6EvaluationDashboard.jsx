"use client";

import React, { useMemo, useState } from "react";

const PROBABILITY_EPSILON = 1e-12;

export default function VCE100V6EvaluationDashboard({ data }) {
  const [thresholdHz, setThresholdHz] = useState("0.000000000001");

  const results = data?.results || {};
  const names = data?.virus_names || {};
  const masses = data?.virus_masses_fg || {};
  const simulation = data?.simulation_data || {};

  // Keep each returned virus ID as a separate classification identity.
  const entries = useMemo(() => {
    return Object.entries(results)
      .map(([rawId, rawProbability]) => {
        const id = Number(rawId);
        const probability = Number(rawProbability);
        const rawMass = masses[rawId];

        return {
          id,
          probability,
          name: names[rawId] || names[id] || `Virus ${rawId}`,
          mass:
            rawMass === null || rawMass === undefined || rawMass === ""
              ? null
              : Number(rawMass),
        };
      })
      .filter(
        (item) =>
          Number.isInteger(item.id) &&
          item.id >= 1 &&
          item.id <= 100 &&
          Number.isFinite(item.probability)
      )
      .sort((a, b) => a.id - b.id);
  }, [results, names, masses]);

  const uniqueIds = new Set(entries.map((item) => item.id));
  const completeProbabilitySet =
    entries.length === 100 && uniqueIds.size === 100;

  // A missing/null value must not be converted into a valid zero measurement.
  const measuredFrequencyRaw = simulation.measured_frequency_hz;
  const baseFrequencyRaw = simulation.base_frequency_hz;

  const measuredFrequency = Number(measuredFrequencyRaw);
  const baseFrequency = Number(baseFrequencyRaw);
  const threshold = Number(thresholdHz);

  const frequencyDataAvailable =
    measuredFrequencyRaw !== null &&
    measuredFrequencyRaw !== undefined &&
    measuredFrequencyRaw !== "" &&
    baseFrequencyRaw !== null &&
    baseFrequencyRaw !== undefined &&
    baseFrequencyRaw !== "" &&
    Number.isFinite(measuredFrequency) &&
    Number.isFinite(baseFrequency);

  const baseFrequencyAvailable =
    baseFrequencyRaw !== null &&
    baseFrequencyRaw !== undefined &&
    baseFrequencyRaw !== "" &&
    Number.isFinite(baseFrequency);

  const measuredShift = frequencyDataAvailable
    ? Math.abs(measuredFrequency - baseFrequency)
    : null;

  const thresholdValid = Number.isFinite(threshold) && threshold >= 0;
  const thresholdPassed =
    measuredShift !== null && thresholdValid && measuredShift >= threshold;

  // Group by exact mass value, without merging virus IDs.
  const massGroups = useMemo(() => {
    const groups = new Map();

    entries.forEach((item) => {
      if (item.mass === null || !Number.isFinite(item.mass)) return;

      const key = String(item.mass);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    return Array.from(groups.entries())
      .filter(([, group]) => group.length > 1)
      .map(([mass, group]) => {
        const clusters = [];

        group.forEach((item) => {
          const cluster = clusters.find(
            (candidate) =>
              Math.abs(candidate.reference - item.probability) <=
              PROBABILITY_EPSILON
          );

          if (cluster) {
            cluster.items.push(item);
          } else {
            clusters.push({
              reference: item.probability,
              items: [item],
            });
          }
        });

        // The reference is the most frequently occurring probability pattern.
        clusters.sort((a, b) => b.items.length - a.items.length);

        const dominantCluster = clusters[0];
        const tied =
          clusters.length > 1 &&
          clusters[1].items.length === dominantCluster.items.length;

        return {
          mass,
          group,
          reference: dominantCluster.reference,
          referenceCount: dominantCluster.items.length,
          tied,
          clusters,
        };
      });
  }, [entries]);

  const massEvaluation = useMemo(() => {
    const evaluation = new Map();

    massGroups.forEach((group) => {
      const dominantIds = new Set(
        group.clusters[0].items.map((item) => item.id)
      );

      group.group.forEach((item) => {
        evaluation.set(item.id, {
          matches: !group.tied && dominantIds.has(item.id),
          tied: group.tied,
          reference: group.reference,
        });
      });
    });

    return evaluation;
  }, [massGroups]);

  const yesCount = Array.from(massEvaluation.values()).filter(
    (status) => status.matches
  ).length;
  const noCount = massEvaluation.size - yesCount;

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #dbe2ea",
    borderRadius: "10px",
    padding: "18px",
    marginBottom: "20px",
    color: "#172033",
  };

  const inputStyle = {
    padding: "8px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    width: "190px",
    maxWidth: "100%",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
  };

  const cellStyle = {
    borderBottom: "1px solid #e2e8f0",
    padding: "9px",
    textAlign: "left",
  };

  const badgeStyle = (passed) => ({
    display: "inline-block",
    padding: "4px 9px",
    borderRadius: "5px",
    fontWeight: 600,
    background: passed ? "#dcfce7" : "#fee2e2",
    color: passed ? "#166534" : "#991b1b",
  });

  if (!data) {
    return (
      <div style={cardStyle}>
        <h2>VCE-100 V6 Testing Evaluation</h2>
        <p>
          No V6 Testing results are available yet. Run the V6 Testing Dashboard
          first, then open this evaluation dashboard.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", color: "#172033" }}>
      <h1 style={{ fontSize: "26px", fontWeight: 700 }}>
        VCE-100 V6 Testing Evaluation Dashboard
      </h1>

      <p style={{ color: "#64748b" }}>
        Evaluation of results supplied by the separate V6 Testing Dashboard.
        This component does not modify the existing V6 production dashboard,
        backend, or trained model.
      </p>

      {/* SECTION A */}
      <section style={cardStyle}>
        <h2>Section A — Sensor Frequency Evaluation</h2>

        <p>
          Frequency evaluation is displayed only when the V6 Testing
          simulation response supplies both a measured frequency and a base
          frequency. Missing values are not treated as zero.
        </p>

        <div style={{ margin: "14px 0" }}>
          <label htmlFor="v6-threshold">
            <strong>Detection Threshold (Hz): </strong>
          </label>
          <input
            id="v6-threshold"
            type="number"
            min="0"
            step="any"
            value={thresholdHz}
            onChange={(event) => setThresholdHz(event.target.value)}
            style={inputStyle}
          />
        </div>

        <table style={tableStyle}>
          <tbody>
            <tr>
              <td style={cellStyle}>Base frequency (Hz)</td>
              <td style={cellStyle}>
                {baseFrequencyAvailable
                  ? baseFrequency.toExponential(12)
                  : "Not supplied"}
              </td>
            </tr>
            <tr>
              <td style={cellStyle}>Measured frequency (Hz)</td>
              <td style={cellStyle}>
                {frequencyDataAvailable
                  ? measuredFrequency.toExponential(12)
                  : "Not supplied"}
              </td>
            </tr>
            <tr>
              <td style={cellStyle}>Absolute frequency shift (Hz)</td>
              <td style={cellStyle}>
                {measuredShift !== null
                  ? measuredShift.toExponential(12)
                  : "N/A"}
              </td>
            </tr>
            <tr>
              <td style={cellStyle}>Threshold result</td>
              <td style={cellStyle}>
                {thresholdValid
                  ? measuredShift === null
                    ? "Not evaluated — measured frequency unavailable"
                    : thresholdPassed
                      ? "Threshold reached"
                      : "Below threshold"
                  : "Invalid threshold"}
              </td>
            </tr>
          </tbody>
        </table>

        <p style={{ fontSize: "12px", color: "#64748b", marginTop: "12px" }}>
          This section reports the values actually supplied by the testing
          simulation. A synthetic simulation is not a physical sensor
          measurement or experimental validation.
        </p>
      </section>

      {/* SECTION B */}
      <section style={cardStyle}>
        <h2>Section B — Repeated-Mass Probability Analysis</h2>

        <p>
          Viruses with identical mass values remain separate classification
          identities. Their virus IDs are never collapsed into one class.
        </p>

        <p style={{ fontSize: "13px", color: "#475569" }}>
          Reference rule: the most frequently occurring probability pattern
          within each identical-mass group. Numerical comparison epsilon: 1 ×
          10⁻¹².
        </p>

        <div style={{ marginTop: "12px" }}>
          <strong>Valid probability entries:</strong> {entries.length} / 100
        </div>

        <div
          style={{
            marginTop: "12px",
            padding: "10px",
            background: completeProbabilitySet ? "#dcfce7" : "#fff7ed",
            borderRadius: "6px",
          }}
        >
          {completeProbabilitySet
            ? "All 100 distinct virus IDs have probability entries."
            : "The probability set is incomplete or contains invalid entries. Missing classes are not assumed to have zero probability."}
        </div>

        <h3 style={{ marginTop: "20px" }}>Repeated-mass groups</h3>

        {massGroups.length === 0 ? (
          <p>
            No repeated-mass groups can currently be evaluated. Check whether
            valid mass metadata is available for the returned classes.
          </p>
        ) : (
          massGroups.map((group) => (
            <div
              key={group.mass}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                padding: "12px",
                marginBottom: "15px",
              }}
            >
              <h4>
                Mass: {group.mass} fg — {group.group.length} viruses
              </h4>

              {group.tied ? (
                <p style={{ color: "#b45309" }}>
                  Ambiguous group: the leading probability patterns are tied.
                  No unique dominant reference exists; all members receive NO.
                </p>
              ) : (
                <p style={{ color: "#166534" }}>
                  Dominant reference: {group.reference.toExponential(12)} (
                  {group.referenceCount} of {group.group.length} viruses).
                </p>
              )}

              <div style={{ overflowX: "auto" }}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={cellStyle}>Virus ID</th>
                      <th style={cellStyle}>Virus Name</th>
                      <th style={cellStyle}>Mass (fg)</th>
                      <th style={cellStyle}>Probability</th>
                      <th style={cellStyle}>Group Reference</th>
                      <th style={cellStyle}>Evaluation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.group.map((item) => {
                      const status = massEvaluation.get(item.id);
                      return (
                        <tr key={item.id}>
                          <td style={cellStyle}>{item.id}</td>
                          <td style={cellStyle}>{item.name}</td>
                          <td style={cellStyle}>{item.mass}</td>
                          <td style={cellStyle}>
                            {item.probability.toExponential(12)}
                          </td>
                          <td style={cellStyle}>
                            {group.reference.toExponential(12)}
                          </td>
                          <td style={cellStyle}>
                            <span style={badgeStyle(status?.matches)}>
                              {status?.matches ? "YES" : "NO"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}

        <p style={{ fontSize: "12px", color: "#64748b" }}>
          YES means the virus belongs to the most frequently occurring
          probability pattern among viruses sharing its mass. NO means it does
          not. This is a custom probability-pattern comparison, not
          conventional classification accuracy.
        </p>
      </section>

      {/* SECTION C */}
      <section style={cardStyle}>
        <h2>Section C — YES/NO Probability Consistency Matrix</h2>
        <p>Summary of the repeated-mass results calculated in Section B.</p>

        <div style={{ overflowX: "auto", marginTop: "15px" }}>
          <table style={tableStyle}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={cellStyle}>Evaluation result</th>
                <th style={cellStyle}>Number of viruses</th>
                <th style={cellStyle}>Percentage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={cellStyle}>YES — Matches dominant probability</td>
                <td style={cellStyle}>{yesCount}</td>
                <td style={cellStyle}>
                  {massEvaluation.size
                    ? `${((yesCount / massEvaluation.size) * 100).toFixed(2)}%`
                    : "N/A"}
                </td>
              </tr>
              <tr>
                <td style={cellStyle}>NO — Differs from dominant probability</td>
                <td style={cellStyle}>{noCount}</td>
                <td style={cellStyle}>
                  {massEvaluation.size
                    ? `${((noCount / massEvaluation.size) * 100).toFixed(2)}%`
                    : "N/A"}
                </td>
              </tr>
              <tr style={{ background: "#f1f5f9", fontWeight: "bold" }}>
                <td style={cellStyle}>TOTAL EVALUATED</td>
                <td style={cellStyle}>{massEvaluation.size}</td>
                <td style={cellStyle}>
                  {massEvaluation.size ? "100.00%" : "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          style={{
            marginTop: "15px",
            padding: "12px",
            background: "#eff6ff",
            borderRadius: "6px",
          }}
        >
          <strong>Scientific interpretation</strong>
          <p>
            These YES/NO results describe probability consistency within
            repeated-mass groups. They are not accuracy, precision, recall,
            specificity, or F1-score.
          </p>
        </div>
      </section>

    </div>
  );
}

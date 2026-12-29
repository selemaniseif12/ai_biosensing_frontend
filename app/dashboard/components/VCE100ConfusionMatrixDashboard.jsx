"use client";

import { useMemo } from "react";

const EPSILON = 1e-12;

function buildMatrix(data) {
  const results = data?.results || {};
  const names = data?.virus_names || {};
  const masses = data?.virus_masses_fg || {};

  const entries = Object.entries(results)
    .map(([id, probability]) => ({
      id: Number(id),
      name: names[id] || `Virus ${id}`,
      probability: Number(probability),
      mass: masses[id] ?? null
    }))
    .filter(x =>
      Number.isFinite(x.id) &&
      Number.isFinite(x.probability) &&
      x.mass !== null
    );

  const groups = new Map();

  entries.forEach(item => {
    const key = String(item.mass);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });

  const rows = [];

  for (const [mass, group] of groups) {
    if (group.length <= 1) continue;

    const clusters = [];

    group.forEach(item => {
      let cluster = clusters.find(c =>
        Math.abs(c.reference - item.probability) <= EPSILON
      );

      if (!cluster) {
        cluster = { reference: item.probability, items: [] };
        clusters.push(cluster);
      }

      cluster.items.push(item);
    });

    clusters.sort((a, b) =>
      b.items.length - a.items.length
    );

    const dominant = clusters[0];

    const tied =
      clusters.length > 1 &&
      clusters[1].items.length === dominant.items.length;

    const dominantIds = new Set(
      dominant.items.map(item => item.id)
    );

    group.forEach(item => {
      const matches = dominantIds.has(item.id);

      rows.push({
        ...item,
        mass,
        reference: dominant.reference,
        matches: matches && !tied
      });
    });
  }

  const yes = rows.filter(x => x.matches).length;
  const no = rows.length - yes;

  return {
    rows,
    yes,
    no,
    total: rows.length,
    groups: [...groups.values()].filter(g => g.length > 1).length,
    entries: entries.length
  };
}

export default function VCE100ConfusionMatrixDashboard({ data }) {
  const result = useMemo(() => buildMatrix(data), [data]);

  const cell = {
    border: "1px solid #d7dee8",
    padding: "12px",
    textAlign: "left"
  };

  const header = {
    ...cell,
    background: "#f1f5f9",
    fontWeight: "bold"
  };

  const percent = n =>
    result.total ? (n / result.total * 100).toFixed(2) + "%" : "N/A";

  return (
    <main style={{
      maxWidth: "1250px",
      margin: "0 auto",
      padding: "24px",
      color: "#172033",
      fontFamily: "Arial, sans-serif"
    }}>
      <h1>VCE-100 V6 In-House Probability Grouping Matrix</h1>

      <p>
        This matrix summarizes the existing V6 probability results
        using repeated-mass probability grouping.
      </p>

      {!data ? (
        <p>V6 results are not available. Load the V6 results first.</p>
      ) : result.total === 0 ? (
        <p>No repeated-mass probability results are available.</p>
      ) : (
        <>
          <h2>V6 Probability Grouping Summary</h2>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={header}>Grouping outcome</th>
                <th style={header}>Number of viruses</th>
                <th style={header}>Percentage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={cell}>YES — Matches dominant probability</td>
                <td style={cell}>{result.yes}</td>
                <td style={cell}>{percent(result.yes)}</td>
              </tr>
              <tr>
                <td style={cell}>NO — Does not match dominant probability</td>
                <td style={cell}>{result.no}</td>
                <td style={cell}>{percent(result.no)}</td>
              </tr>
              <tr>
                <td style={cell}>TOTAL EVALUATED</td>
                <td style={cell}>{result.total}</td>
                <td style={cell}>100.00%</td>
              </tr>
            </tbody>
          </table>

          <h2>V6 Evaluation Details</h2>

          <p>Probability entries available: {result.entries} / 100</p>
          <p>Repeated-mass groups evaluated: {result.groups}</p>
          <p>Virus identities evaluated: {result.total}</p>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Virus ID", "Virus Name", "Mass (fg)",
                    "Probability", "Dominant Reference", "V6 Result"].map(label =>
                    <th key={label} style={header}>{label}</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {result.rows.map(row => (
                  <tr key={row.id}>
                    <td style={cell}>{row.id}</td>
                    <td style={cell}>{row.name}</td>
                    <td style={cell}>{row.mass}</td>
                    <td style={cell}>{row.probability.toExponential(12)}</td>
                    <td style={cell}>{row.reference.toExponential(12)}</td>
                    <td style={{
                      ...cell,
                      fontWeight: "bold",
                      color: row.matches ? "green" : "red"
                    }}>
                      {row.matches ? "YES" : "NO"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Evaluation rule: YES indicates membership in the unique
            dominant probability cluster for the repeated-mass group.
            Tied dominant clusters receive NO.
          </p>
        </>
      )}
    </main>
  );
}
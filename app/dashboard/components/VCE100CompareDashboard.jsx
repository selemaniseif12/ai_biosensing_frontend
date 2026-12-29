"use client";

import { useMemo, useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

function getProbabilityMap(data) {
  if (!data || typeof data !== "object") return {};

  const map = data.results ?? data.virus_probabilities;

  if (!map || typeof map !== "object" || Array.isArray(map)) {
    return {};
  }

  return map;
}

function getNumericValue(value) {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function getInputFeatures(data) {
  if (Array.isArray(data?.input_features)) {
    return data.input_features.map(Number);
  }

  if (Array.isArray(data?.simulation_data?.features)) {
    return data.simulation_data.features.map(Number);
  }

  return null;
}

function compareInputs(v2Data, v6Data) {
  const v2Features = getInputFeatures(v2Data);
  const v6Features = getInputFeatures(v6Data);

  if (!v2Features || !v6Features) {
    return "Not verified";
  }

  if (
    v2Features.length !== v6Features.length ||
    !v2Features.every(
      (value, index) =>
        Number.isFinite(value) &&
        Number.isFinite(v6Features[index]) &&
        value === v6Features[index]
    )
  ) {
    return "Different inputs";
  }

  return "Same input";
}

function getMetadata(v2Data, v6Data, id) {
  const key = String(id);

  const v2Name = v2Data?.virus_names?.[key];
  const v6Name = v6Data?.virus_names?.[key];

  const v2Mass = getNumericValue(v2Data?.virus_masses_fg?.[key]);
  const v6Mass = getNumericValue(v6Data?.virus_masses_fg?.[key]);

  const nameMismatch =
    v2Name && v6Name && v2Name !== v6Name;

  const massMismatch =
    v2Mass !== null &&
    v6Mass !== null &&
    Math.abs(v2Mass - v6Mass) > 0.000000001;

  return {
    name: v2Name || v6Name || "Unavailable",
    mass: v2Mass !== null ? v2Mass : v6Mass,
    metadataMismatch: Boolean(nameMismatch || massMismatch)
  };
}

/**
 * @param {{
 *   v2Data?: any,
 *   v6Data?: any
 * }} props
 */
export default function VCE100CompareDashboard({
  v2Data,
  v6Data
}) {
  const [idStart, setIdStart] = useState(1);
  const [idEnd, setIdEnd] = useState(100);
  const [idSort, setIdSort] = useState("asc");
  const [probabilityMin, setProbabilityMin] = useState("0.000000000001");
  const [probabilityMax, setProbabilityMax] = useState("0.1");

  const idChartRef = useRef(null);
  const massChartRef = useRef(null);

  const idChartInstance = useRef(null);
  const massChartInstance = useRef(null);

  const v2Probabilities = useMemo(
    () => getProbabilityMap(v2Data),
    [v2Data]
  );

  const v6Probabilities = useMemo(
    () => getProbabilityMap(v6Data),
    [v6Data]
  );

  const rows = useMemo(() => {
    return Array.from({ length: 100 }, (_, index) => {
      const id = index + 1;
      const key = String(id);

      const v2Probability = getNumericValue(
        v2Probabilities[key]
      );

      const v6Probability = getNumericValue(
        v6Probabilities[key]
      );

      const metadata = getMetadata(v2Data, v6Data, id);

      return {
        id,
        name: metadata.name,
        mass: metadata.mass,
        metadataMismatch: metadata.metadataMismatch,
        v2Probability,
        v6Probability
      };
    });
  }, [v2Data, v6Data, v2Probabilities, v6Probabilities]);

  const displayedRows = useMemo(() => {
    const start = Math.max(1, Math.min(100, Number(idStart) || 1));
    const end = Math.max(start, Math.min(100, Number(idEnd) || start));

    return rows
      .filter(row => row.id >= start && row.id <= end)
      .sort((a, b) => idSort === "desc" ? b.id - a.id : a.id - b.id);
  }, [rows, idStart, idEnd, idSort]);

  const probabilityMinValue = Number(probabilityMin);
  const probabilityMaxValue = Number(probabilityMax);

  const probabilityRangeValid =
    Number.isFinite(probabilityMinValue) &&
    Number.isFinite(probabilityMaxValue) &&
    probabilityMinValue > 0 &&
    probabilityMaxValue >= probabilityMinValue;

  const isProbabilityInRange = value =>
    probabilityRangeValid &&
    value !== null &&
    value > 0 &&
    value >= probabilityMinValue &&
    value <= probabilityMaxValue;

  const chartRows = useMemo(() => displayedRows.map(row => ({
    ...row,
    v2ChartProbability: isProbabilityInRange(row.v2Probability)
      ? row.v2Probability
      : null,
    v6ChartProbability: isProbabilityInRange(row.v6Probability)
      ? row.v6Probability
      : null
  })), [
    displayedRows,
    probabilityRangeValid,
    probabilityMinValue,
    probabilityMaxValue
  ]);

  const inRangeV2 = displayedRows.filter(row =>
    isProbabilityInRange(row.v2Probability)
  ).length;

  const inRangeV6 = displayedRows.filter(row =>
    isProbabilityInRange(row.v6Probability)
  ).length;

  const inputStatus = useMemo(
    () => compareInputs(v2Data, v6Data),
    [v2Data, v6Data]
  );

  const v2Ready = Object.keys(v2Probabilities).length > 0;
  const v6Ready = Object.keys(v6Probabilities).length > 0;

  const availableV2 = rows.filter(
    row => row.v2Probability !== null
  ).length;

  const availableV6 = rows.filter(
    row => row.v6Probability !== null
  ).length;

  const completePairs = rows.filter(
    row =>
      row.v2Probability !== null &&
      row.v6Probability !== null
  ).length;

  useEffect(() => {
    if (idChartInstance.current) {
      idChartInstance.current.destroy();
      idChartInstance.current = null;
    }

    if (massChartInstance.current) {
      massChartInstance.current.destroy();
      massChartInstance.current = null;
    }

    if (!v2Ready || !v6Ready || !probabilityRangeValid) return;

    if (!idChartRef.current || !massChartRef.current) return;

    const labels = chartRows.map(row => String(row.id));

    idChartInstance.current = new Chart(idChartRef.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "V2 Testing — 12,000 samples",
            data: chartRows.map(row => row.v2ChartProbability),
            borderColor: "#2563eb",
            backgroundColor: "#2563eb",
            spanGaps: false,
            tension: 0.15
          },
          {
            label: "V6 Testing — 120,000 samples",
            data: chartRows.map(row => row.v6ChartProbability),
            borderColor: "#16a34a",
            backgroundColor: "#16a34a",
            spanGaps: false,
            tension: 0.15
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "Virus ID"
            }
          },
          y: {
            type: "logarithmic",
            min: probabilityMinValue,
            max: probabilityMaxValue,
            title: {
              display: true,
              text: "Probability (logarithmic scale)"
            }
          }
        }
      }
    });

    const massLabels = chartRows.map(row => {
      const mass =
        row.mass === null
          ? "Mass unavailable"
          : row.mass.toFixed(6) + " fg";

      return mass + " (ID " + row.id + ")";
    });

    massChartInstance.current = new Chart(massChartRef.current, {
      type: "line",
      data: {
        labels: massLabels,
        datasets: [
          {
            label: "V2 Testing — 12,000 samples",
            data: chartRows.map(row => row.v2ChartProbability),
            borderColor: "#2563eb",
            backgroundColor: "#2563eb",
            spanGaps: false,
            tension: 0.15
          },
          {
            label: "V6 Testing — 120,000 samples",
            data: chartRows.map(row => row.v6ChartProbability),
            borderColor: "#16a34a",
            backgroundColor: "#16a34a",
            spanGaps: false,
            tension: 0.15
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "Virus Mass and Virus ID"
            },
            ticks: {
              maxRotation: 90,
              minRotation: 45
            }
          },
          y: {
            type: "logarithmic",
            min: probabilityMinValue,
            max: probabilityMaxValue,
            title: {
              display: true,
              text: "Probability (logarithmic scale)"
            }
          }
        }
      }
    });

    return () => {
      if (idChartInstance.current) {
        idChartInstance.current.destroy();
        idChartInstance.current = null;
      }

      if (massChartInstance.current) {
        massChartInstance.current.destroy();
        massChartInstance.current = null;
      }
    };
  }, [
    displayedRows,
    chartRows,
    v2Ready,
    v6Ready,
    probabilityRangeValid,
    probabilityMinValue,
    probabilityMaxValue
  ]);

  const cardStyle = {
    background: "#ffffff",
    padding: "18px",
    borderRadius: "10px",
    border: "1px solid #d1d5db"
  };

  const tableCellStyle = {
    border: "1px solid #d1d5db",
    padding: "8px",
    textAlign: "center"
  };

  const updateStart = value => {
    const parsed = Number(value);
    const next = Math.max(
      1,
      Math.min(100, Number.isFinite(parsed) ? parsed : 1)
    );

    setIdStart(next);

    if (next > idEnd) setIdEnd(next);
  };

  const updateEnd = value => {
    const parsed = Number(value);

    const next = Math.max(
      idStart,
      Math.min(100, Number.isFinite(parsed) ? parsed : idStart)
    );

    setIdEnd(next);
  };

  return (
    <div
      style={{
        padding: "24px",
        display: "grid",
        gap: "24px",
        color: "#111827"
      }}
    >
      <div>
        <h1>VCE-100 V2 vs V6 Comparison Dashboard</h1>

        <p>
          This dashboard compares the actual numerical outputs
          received from the V2 Testing and V6 Testing dashboards.
          It does not independently generate simulations or
          classification results.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px"
        }}
      >
        <div style={cardStyle}>
          <h3>V2 Testing</h3>
          <p>Training samples: 12,000</p>

          <strong>
            {v2Ready ? "Results received" : "Waiting for results"}
          </strong>

          <p>Available probabilities: {availableV2}/100</p>
        </div>

        <div style={cardStyle}>
          <h3>V6 Testing</h3>
          <p>Training samples: 120,000</p>

          <strong>
            {v6Ready ? "Results received" : "Waiting for results"}
          </strong>

          <p>Available probabilities: {availableV6}/100</p>
        </div>

        <div style={cardStyle}>
          <h3>Input Comparison</h3>

          <strong>{inputStatus}</strong>

          <p>
            Complete V2/V6 probability pairs: {completePairs}/100
          </p>
        </div>
      </div>

      {(!v2Ready || !v6Ready) && (
        <div
          style={{
            ...cardStyle,
            background: "#fff7ed",
            borderColor: "#fdba74"
          }}
        >
          <h3>Comparison results are not complete</h3>

          <p>
            Run the V2 Testing and V6 Testing dashboards and
            return here after both have produced results.
          </p>

          <p>
            {!v2Ready && "V2 results are not currently available. "}
            {!v6Ready && "V6 results are not currently available."}
          </p>
        </div>
      )}

      {v2Ready && v6Ready && (
        <>
          <section style={cardStyle}>
            <h2>Virus ID Range and Sorting</h2>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
                alignItems: "end"
              }}
            >
              <div>
                <label htmlFor="compare-id-start">
                  Starting Virus ID
                </label>
                <br />

                <input
                  id="compare-id-start"
                  type="number"
                  min="1"
                  max="100"
                  value={idStart}
                  onChange={event => updateStart(event.target.value)}
                  style={{
                    padding: "9px",
                    width: "130px",
                    border: "1px solid #9ca3af",
                    borderRadius: "5px"
                  }}
                />
              </div>

              <div>
                <label htmlFor="compare-id-end">
                  Ending Virus ID
                </label>
                <br />

                <input
                  id="compare-id-end"
                  type="number"
                  min="1"
                  max="100"
                  value={idEnd}
                  onChange={event => updateEnd(event.target.value)}
                  style={{
                    padding: "9px",
                    width: "130px",
                    border: "1px solid #9ca3af",
                    borderRadius: "5px"
                  }}
                />
              </div>

              <div>
                <label htmlFor="compare-id-sort">
                  Sorting Order
                </label>
                <br />

                <select
                  id="compare-id-sort"
                  value={idSort}
                  onChange={event => setIdSort(event.target.value)}
                  style={{
                    padding: "9px",
                    minWidth: "170px",
                    border: "1px solid #9ca3af",
                    borderRadius: "5px"
                  }}
                >
                  <option value="asc">
                    Ascending (low to high)
                  </option>

                  <option value="desc">
                    Descending (high to low)
                  </option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIdStart(1);
                  setIdEnd(100);
                  setIdSort("asc");
                }}
                style={{
                  padding: "10px 18px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  background: "#2563eb",
                  color: "#ffffff"
                }}
              >
                Reset
              </button>
            </div>

            <p style={{ marginTop: "15px" }}>
              Displaying Virus IDs {idStart} to {idEnd} in{" "}
              {idSort === "asc" ? "ascending" : "descending"} order.
              {" "}Records displayed: {displayedRows.length}.
            </p>
          </section>

          <section style={cardStyle}>
            <h2>Probability Range Filter</h2>

            <p>
              The charts display each model's positive probability values
              within the selected inclusive range. Values outside the range
              are omitted from that model's plotted series, not converted
              to zero. The table retains the original values and identifies
              whether each is in range.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
                alignItems: "end"
              }}
            >
              <div>
                <label htmlFor="compare-probability-min">
                  Minimum probability
                </label>
                <br />

                <input
                  id="compare-probability-min"
                  type="number"
                  min="0"
                  step="any"
                  value={probabilityMin}
                  onChange={event => setProbabilityMin(event.target.value)}
                  style={{
                    padding: "9px",
                    width: "190px",
                    border: "1px solid #9ca3af",
                    borderRadius: "5px"
                  }}
                />
              </div>

              <div>
                <label htmlFor="compare-probability-max">
                  Maximum probability
                </label>
                <br />

                <input
                  id="compare-probability-max"
                  type="number"
                  min="0"
                  step="any"
                  value={probabilityMax}
                  onChange={event => setProbabilityMax(event.target.value)}
                  style={{
                    padding: "9px",
                    width: "190px",
                    border: "1px solid #9ca3af",
                    borderRadius: "5px"
                  }}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setProbabilityMin("0.000000000001");
                  setProbabilityMax("0.1");
                }}
                style={{
                  padding: "10px 18px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  background: "#2563eb",
                  color: "#ffffff"
                }}
              >
                Reset probability range
              </button>
            </div>

            {!probabilityRangeValid ? (
              <p style={{ color: "#b91c1c", marginTop: "12px" }}>
                Invalid range. Enter a positive minimum and a maximum
                greater than or equal to the minimum.
              </p>
            ) : (
              <p style={{ marginTop: "12px" }}>
                Active range: {probabilityMinValue.toExponential(3)} to{" "}
                {probabilityMaxValue.toExponential(3)} (inclusive).
                {" "}V2 values in range: {inRangeV2}/{displayedRows.length}.
                {" "}V6 values in range: {inRangeV6}/{displayedRows.length}.
              </p>
            )}

            <p style={{ fontSize: "12px", color: "#64748b" }}>
              Probability values are dimensionless model outputs.
              They are not measured in Hz. The logarithmic axis makes
              small positive probabilities visible across orders of magnitude.
            </p>
          </section>

          <section style={cardStyle}>
            <h2>Probability vs Virus ID</h2>

            <div style={{ height: "380px" }}>
              <canvas ref={idChartRef} />
            </div>
          </section>

          <section style={cardStyle}>
            <h2>Probability vs Virus Mass</h2>

            <p>
              Each mass entry is identified by its Virus ID.
              Repeated mass values remain separate observations.
            </p>

            <div style={{ height: "420px" }}>
              <canvas ref={massChartRef} />
            </div>
          </section>

          <section style={cardStyle}>
            <h2>V2 and V6 Numerical Probability Values</h2>

            <p>
              The original V2 and V6 probability values are displayed
              independently. Missing values are displayed as N/A and
              are not replaced with zero. Range status is assessed
              independently for each model using the active probability filter.
            </p>

            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "13px"
                }}
              >
                <thead>
                  <tr style={{ background: "#e5e7eb" }}>
                    <th style={tableCellStyle}>Virus ID</th>
                    <th style={tableCellStyle}>Virus Name</th>
                    <th style={tableCellStyle}>Mass (fg)</th>
                    <th style={tableCellStyle}>V2 Probability</th>
                    <th style={tableCellStyle}>V2 Range</th>
                    <th style={tableCellStyle}>V6 Probability</th>
                    <th style={tableCellStyle}>V6 Range</th>
                    <th style={tableCellStyle}>Metadata</th>
                  </tr>
                </thead>

                <tbody>
                  {displayedRows.map(row => (
                    <tr key={row.id}>
                      <td style={tableCellStyle}>
                        {row.id}
                      </td>

                      <td style={tableCellStyle}>
                        {row.name}
                      </td>

                      <td style={tableCellStyle}>
                        {row.mass === null
                          ? "N/A"
                          : row.mass.toFixed(6)}
                      </td>

                      <td style={tableCellStyle}>
                        {row.v2Probability === null
                          ? "N/A"
                          : row.v2Probability.toExponential(6)}
                      </td>

                      <td style={tableCellStyle}>
                        {row.v2Probability === null
                          ? "N/A"
                          : isProbabilityInRange(row.v2Probability)
                            ? "IN RANGE"
                            : "OUT OF RANGE"}
                      </td>

                      <td style={tableCellStyle}>
                        {row.v6Probability === null
                          ? "N/A"
                          : row.v6Probability.toExponential(6)}
                      </td>

                      <td style={tableCellStyle}>
                        {row.v6Probability === null
                          ? "N/A"
                          : isProbabilityInRange(row.v6Probability)
                            ? "IN RANGE"
                            : "OUT OF RANGE"}
                      </td>

                      <td style={tableCellStyle}>
                        {row.metadataMismatch
                          ? "Mismatch"
                          : "Available"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            style={{
              ...cardStyle,
              background: "#eff6ff",
              borderColor: "#93c5fd"
            }}
          >
            <h2>Scientific Interpretation and Limitations</h2>

            <ol style={{ paddingLeft: "22px", lineHeight: 1.65 }}>
              <li style={{ marginBottom: "14px" }}>
                <strong>
                  Physical Sensor Measurements and Model Probabilities
                </strong>

                <p>
                  The displayed probabilities are outputs from the respective
                  machine-learning models. They are estimated using input
                  features derived from direct physical sensor measurements
                  of frequency-threshold noise corresponding to our patented
                  sensor technology. These probabilities represent the models'
                  estimated responses to the supplied physical sensor
                  measurements. They are not themselves direct measurements
                  of frequency noise.
                </p>
              </li>

              <li style={{ marginBottom: "14px" }}>
                <strong>
                  Effect of Training Sample Size on Virus Classification
                </strong>

                <p>
                  The V2 model uses 12,000 training samples, whereas the V6
                  model uses 120,000 training samples. This comparison
                  investigates whether the smaller V2 training dataset limits
                  the model's ability to interpret frequency-noise measurements
                  and consistently classify the 100 viruses. The numerical
                  probability outputs and their distribution across the
                  selected probability range provide evidence for evaluating
                  model behaviour under the conditions of this investigation.
                  The probability range is dimensionless and must not be
                  interpreted as a frequency range in Hz. The findings should
                  be interpreted in the context of the experimental inputs
                  and validation conditions.
                </p>
              </li>

              <li>
                <strong>
                  Physical Validation and Independent Reference Data
                </strong>

                <p>
                  Further physical validation requires appropriate experimental
                  measurements of the exact frequency noise generated or
                  detected by the patented sensor technology. These measurements
                  must be supported by independently labelled reference data
                  connecting the identified viruses to their corresponding
                  mass values. This will allow us to verify whether the
                  classification groups identified in this research correspond
                  to the expected physical sensor responses and independently
                  established virus-mass references.
                </p>
              </li>
            </ol>

            <p>
              <strong>Input comparison status:</strong> {inputStatus}.
              {" "}A controlled comparison of model outputs requires
              identical recorded input features for both models.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
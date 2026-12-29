"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Chart from "chart.js/auto";

export default function VCE100V2Dashboard({ onResultsReady }) {
  const [token, setToken] = useState("");
  const [v2, setV2] = useState(null);

  const [baseFreq, setBaseFreq] = useState("");
  const [measuredFreq, setMeasuredFreq] = useState("");
  const [thresholdHz, setThresholdHz] = useState(0.000000000001);

  const [idStart, setIdStart] = useState(1);
  const [idEnd, setIdEnd] = useState(100);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const probChartRef = useRef(null);
  const massChartRef = useRef(null);
  const probChart = useRef(null);
  const massChart = useRef(null);

  // --------------------------------------------------
  // RUN V2 TESTING CLASSIFICATION
  // --------------------------------------------------
  const runV2 = async () => {
    setError(null);
    setV2(null);

    if (typeof onResultsReady === "function") {
      onResultsReady(null);
    }

    if (!token.trim()) {
      setError("Token required. Please enter your V2 service token.");
      return;
    }

    if (
      !Number.isInteger(idStart) ||
      !Number.isInteger(idEnd) ||
      idStart < 1 ||
      idEnd > 100 ||
      idStart > idEnd
    ) {
      setError("Please enter a valid Virus ID range between 1 and 100.");
      return;
    }

    setLoading(true);

    try {
      // STEP 1: GENERATE TRAINING-COMPATIBLE SIMULATION
      const sim = await axios.get(
        "http://127.0.0.1:8000/simulate",
        {
          params: { token }
        }
      );

      const base_frequency_hz = sim.data.base_frequency_hz;
      const measured_frequency_hz = sim.data.measured_frequency_hz;
      const features = sim.data.features;

      // Validate the original eight-feature input
      if (!Array.isArray(features) || features.length !== 8) {
        throw new Error("Simulation must return exactly 8 features.");
      }

      setBaseFreq(base_frequency_hz);
      setMeasuredFreq(measured_frequency_hz);

      // STEP 2: SEND ALL EIGHT FEATURES TO V2
      const res = await axios.post(
        "http://127.0.0.1:8000/classify/v2",
        {
          features: features,
          threshold_hz: thresholdHz
        },
        {
          params: { token }
        }
      );

      // STEP 3: VALIDATE CLASSIFICATION RESPONSE
      const probabilities = res.data.virus_probabilities;
      const names = res.data.virus_names;
      const masses = res.data.virus_masses_fg;

      if (
        !probabilities ||
        typeof probabilities !== "object" ||
        !names ||
        !masses
      ) {
        throw new Error(
          "V2 response is missing probability, name, or mass data."
        );
      }

      const virusIds = Object.keys(probabilities);

      if (virusIds.length !== 100) {
        throw new Error(
          `Expected 100 virus predictions, received ${virusIds.length}.`
        );
      }

      // Preserve each virus ID and its original probability.
      // Never combine viruses that share the same mass.
      const normalizedResults = {};

      for (let id = 1; id <= 100; id++) {
        const key = String(id);

        if (!Object.prototype.hasOwnProperty.call(probabilities, key)) {
          throw new Error(`Missing probability for Virus ID ${id}.`);
        }

        const probability = Number(probabilities[key]);
        const mass = Number(masses[key]);
        const name = names[key];

        if (!Number.isFinite(probability)) {
          throw new Error(
            `Invalid probability returned for Virus ID ${id}.`
          );
        }

        if (!Number.isFinite(mass)) {
          throw new Error(`Invalid or missing mass for Virus ID ${id}.`);
        }

        if (name === undefined || name === null || name === "") {
          throw new Error(`Missing virus name for Virus ID ${id}.`);
        }

        normalizedResults[key] = probability;
      }

      // Prepare complete V2 classification data.
      const classificationData = {
        ...res.data,
        results: normalizedResults,
        virus_probabilities: normalizedResults,
        virus_names: names,
        virus_masses_fg: masses,
        input_features: features.map(Number),
        simulation_data: sim.data
      };

      // Keep results visible in V2 Testing.
      setV2(classificationData);

      // Pass the same results to the separate V2 Evaluation Dashboard.
      if (typeof onResultsReady === "function") {
        onResultsReady(classificationData);
      }

    } catch (err) {
      console.error("V2 classification error:", err);

      const detail =
        err.response?.data?.detail ||
        err.message ||
        "Unknown server error";

      setError(`V2 classification failed: ${detail}`);

    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // GET FILTERED VIRUS DATA
  // --------------------------------------------------
  const getFilteredVirusIds = () => {
    if (!v2 || !v2.results) return [];

    return Object.keys(v2.results)
      .map(Number)
      .filter(
        id => id >= idStart && id <= idEnd
      )
      .sort((a, b) => a - b);
  };

  // --------------------------------------------------
  // CHART GENERATION
  // --------------------------------------------------
  useEffect(() => {
    if (!v2 || !v2.results) return;

    const ids = getFilteredVirusIds();

    const probs = ids.map(id => Number(v2.results[id]));
    const masses = ids.map(id => Number(v2.virus_masses_fg[String(id)]));

    // Destroy previous charts before creating new ones.
    if (probChart.current) {
      probChart.current.destroy();
      probChart.current = null;
    }

    if (massChart.current) {
      massChart.current.destroy();
      massChart.current = null;
    }

    // CHART 1: PROBABILITY VS VIRUS ID
    if (probChartRef.current) {
      probChart.current = new Chart(
        probChartRef.current,
        {
          type: "bar",
          data: {
            labels: ids,
            datasets: [
              {
                label: "Probability vs Virus ID",
                data: probs,
                backgroundColor: "#0078ff"
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                title: {
                  display: true,
                  text: "Virus ID"
                }
              },
              y: {
                title: {
                  display: true,
                  text: "Probability"
                },
                beginAtZero: true
              }
            }
          }
        }
      );
    }

    // CHART 2: PROBABILITY VS VIRUS MASS
    if (massChartRef.current) {
      massChart.current = new Chart(
        massChartRef.current,
        {
          type: "bar",
          data: {
            labels: masses,
            datasets: [
              {
                label: "Probability vs Virus Mass (fg)",
                data: probs,
                backgroundColor: "#ff8800"
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                title: {
                  display: true,
                  text: "Mass (fg)"
                }
              },
              y: {
                title: {
                  display: true,
                  text: "Probability"
                },
                beginAtZero: true
              }
            }
          }
        }
      );
    }

    // Cleanup charts when component updates or unmounts.
    return () => {
      if (probChart.current) {
        probChart.current.destroy();
        probChart.current = null;
      }

      if (massChart.current) {
        massChart.current.destroy();
        massChart.current = null;
      }
    };

  }, [v2, idStart, idEnd]);

  // --------------------------------------------------
  // DASHBOARD INTERFACE
  // --------------------------------------------------
  return (
    <div style={{ padding: "20px" }}>

      <h2>VCE-100 V2 Testing Dashboard</h2>

      {/* SERVICE TOKEN */}
      <div style={{ marginBottom: "20px" }}>
        <label>Service Token:</label>

        <input
          type="text"
          placeholder="Enter your V2 token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          style={{
            marginLeft: "10px",
            width: "320px"
          }}
        />
      </div>

      {/* BASE FREQUENCY */}
      <div style={{ marginBottom: "20px" }}>
        <label>Base Frequency (Hz):</label>

        <input
          type="number"
          value={baseFreq}
          readOnly
          style={{
            marginLeft: "10px",
            width: "200px",
            background: "#eef"
          }}
        />
      </div>

      {/* MEASURED FREQUENCY */}
      <div style={{ marginBottom: "20px" }}>
        <label>Measured Frequency (Hz):</label>

        <input
          type="number"
          value={measuredFreq}
          readOnly
          style={{
            marginLeft: "10px",
            width: "200px",
            background: "#eef"
          }}
        />
      </div>

      {/* THRESHOLD */}
      <div style={{ marginBottom: "20px" }}>
        <label>Threshold Frequency (Hz):</label>

        <input
          type="number"
          step="0.000000000001"
          value={thresholdHz}
          onChange={(e) => setThresholdHz(Number(e.target.value))}
          style={{
            width: "200px",
            marginLeft: "10px"
          }}
        />
      </div>

      {/* VIRUS ID FILTERS */}
      <div style={{ marginTop: "20px" }}>

        <label>Virus ID Start:</label>

        <input
          type="number"
          min="1"
          max="100"
          value={idStart}
          onChange={(e) => setIdStart(Number(e.target.value))}
          style={{
            width: "100px",
            marginLeft: "10px"
          }}
        />

        <label style={{ marginLeft: "20px" }}>
          Virus ID End:
        </label>

        <input
          type="number"
          min="1"
          max="100"
          value={idEnd}
          onChange={(e) => setIdEnd(Number(e.target.value))}
          style={{
            width: "100px",
            marginLeft: "10px"
          }}
        />

      </div>

      {/* RUN BUTTON */}
      <button
        onClick={runV2}
        disabled={loading}
        style={{
          padding: "10px 20px",
          backgroundColor: loading ? "#888" : "#0078ff",
          color: "white",
          borderRadius: "6px",
          marginTop: "20px",
          cursor: loading ? "not-allowed" : "pointer"
        }}
      >
        {loading ? "RUNNING V2..." : "RUN V2 TESTING"}
      </button>

      {/* ERROR MESSAGE */}
      {error && (
        <div
          style={{
            marginTop: "20px",
            color: "red"
          }}
        >
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* RESULTS */}
      {!v2 || !v2.results ? (

        <div
          style={{
            marginTop: "30px",
            color: "#555"
          }}
        >
          <h3>V2 Model Offline</h3>

          <p>
            Run the V2 classifier to display the 100-virus
            classification results.
          </p>
        </div>

      ) : (

        <>

          {/* CHART 1 */}
          <h3 style={{ marginTop: "30px" }}>
            Probability vs Virus ID
          </h3>

          <div
            style={{
              width: "100%",
              height: "300px"
            }}
          >
            <canvas ref={probChartRef} />
          </div>

          {/* CHART 2 */}
          <h3 style={{ marginTop: "30px" }}>
            Probability vs Virus Mass (fg)
          </h3>

          <div
            style={{
              width: "100%",
              height: "300px"
            }}
          >
            <canvas ref={massChartRef} />
          </div>

          {/* NUMERICAL PROBABILITY TABLE */}
          <h3 style={{ marginTop: "40px" }}>
            Virus ID vs Probability
          </h3>

          <table
            border="1"
            cellPadding="8"
            style={{
              marginTop: "20px",
              width: "100%",
              borderCollapse: "collapse"
            }}
          >

            <thead>
              <tr>
                <th>Virus ID</th>
                <th>Virus Name</th>
                <th>Mass (fg)</th>
                <th>Probability</th>
              </tr>
            </thead>

            <tbody>

              {getFilteredVirusIds().map(id => {

                const key = String(id);
                const mass = Number(v2.virus_masses_fg[key]);
                const name = v2.virus_names[key];
                const probability = Number(v2.results[key]);

                return (
                  <tr key={id}>

                    <td>{id}</td>

                    <td>{name}</td>

                    <td>
                      {mass.toFixed(6)}
                    </td>

                    <td>
                      {probability.toFixed(10)}
                    </td>

                  </tr>
                );

              })}

            </tbody>

          </table>

        </>

      )}

    </div>
  );
}

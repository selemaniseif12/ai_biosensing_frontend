"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Chart from "chart.js/auto";

export default function VCE100V6Dashboard({ onResultsReady }) {
  const [token, setToken] = useState("");
  const [v6, setV6] = useState(null);

  const [baseFreq, setBaseFreq] = useState("");
  const [thresholdHz, setThresholdHz] = useState(0.000000000001);

  const [idStart, setIdStart] = useState(1);
  const [idEnd, setIdEnd] = useState(100);

  // Mass sorting: original, ascending, descending
  const [massSortOrder, setMassSortOrder] = useState("original");

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const probChartRef = useRef(null);
  const massChartRef = useRef(null);

  const probChart = useRef(null);
  const massChart = useRef(null);

  const API_URL = "http://127.0.0.1:8000";

  // ---------------------------------------------------------
  // CREATE RESULT ROWS
  // Each virus keeps its original mass and probability together.
  // ---------------------------------------------------------
  const allRows = Object.keys(v6?.results || {})
    .map(Number)
    .filter((id) => id >= idStart && id <= idEnd)
    .map((id) => ({
      id,
      name: v6.virus_names?.[id] || "Unknown",
      mass: Number(v6.virus_masses_fg?.[id]),
      probability: Number(v6.results[id]),
    }));

  // Original Virus ID order.
  const idSortedRows = [...allRows].sort(
    (a, b) => a.id - b.id
  );

  // Mass sorting affects the complete rows, not individual values.
  const sortedRows = [...allRows].sort((a, b) => {
    const aMass = Number.isFinite(a.mass) ? a.mass : Infinity;
    const bMass = Number.isFinite(b.mass) ? b.mass : Infinity;

    if (massSortOrder === "ascending") {
      return aMass - bMass || a.id - b.id;
    }

    if (massSortOrder === "descending") {
      return bMass - aMass || a.id - b.id;
    }

    return a.id - b.id;
  });

  // ---------------------------------------------------------
  // RUN V6 TESTING CLASSIFIER
  // Uses the original eight training features.
  // ---------------------------------------------------------
  const runV6 = async () => {
    setError(null);
    setV6(null);

    if (!token.trim()) {
      setError("Please enter your V6 service token.");
      return;
    }

    setLoading(true);

    try {
      // STEP 1: GENERATE EIGHT-FEATURE SIMULATION
      const sim = await axios.get(`${API_URL}/simulate`, {
        params: { token: token.trim() },
      });

      const features = sim.data.features;

      if (!Array.isArray(features) || features.length !== 8) {
        throw new Error(
          "Simulation did not return exactly eight numerical features."
        );
      }

      if (
        !features.every((value) =>
          Number.isFinite(Number(value))
        )
      ) {
        throw new Error(
          "Simulation returned invalid numerical features."
        );
      }

      const base = sim.data.base_frequency_hz;
      setBaseFreq(base);

      // STEP 2: SEND EIGHT FEATURES TO RECOVERED V6 MODEL
      const v6res = await axios.post(
        `${API_URL}/classify/v6`,
        {
          features: features.map(Number),
          threshold_hz: Number(thresholdHz),
        },
        {
          params: { token: token.trim() },
        }
      );

      // STEP 3: VALIDATE MODEL RESPONSE
      const response = v6res.data;

      const probabilities =
        response.virus_probabilities || response.results;

      if (!probabilities || typeof probabilities !== "object") {
        throw new Error(
          "V6 returned no virus probability results."
        );
      }

      if (Object.keys(probabilities).length !== 100) {
        throw new Error(
          `Expected 100 virus predictions, received ${
            Object.keys(probabilities).length
          }.`
        );
      }

      // Preserve the original probability values.
      const normalizedResults = {};

      Object.entries(probabilities).forEach(([id, probability]) => {
        normalizedResults[id] = Number(probability);
      });

      // Prepare complete V6 classification data.
      const classificationData = {
        ...response,
        results: normalizedResults,
        virus_names: response.virus_names || {},
        virus_masses_fg: response.virus_masses_fg || {},
        input_features: features.map(Number),
        simulation_data: sim.data,
      };

      // Preserve the original V6 dashboard results.
      setV6(classificationData);

      // Send results to the main dashboard.
      if (typeof onResultsReady === "function") {
        onResultsReady(classificationData);
      }
} catch (err) {
      console.error("V6 classification error:", err);

      const status = err.response?.status;
      const backendMessage = err.response?.data?.detail;

      if (status === 401) {
        setError(
          "Authentication failed: the supplied token was rejected."
        );
      } else if (status === 403) {
        setError(
          "Access denied: a valid active V6 service token is required."
        );
      } else if (status === 422) {
        setError(
          backendMessage ||
          "Invalid request. The V6 model requires exactly eight numerical features."
        );
      } else if (status === 500) {
        setError(
          backendMessage ||
          "The backend encountered an internal error."
        );
      } else if (err.response) {
        setError(
          backendMessage ||
          `Backend request failed with HTTP status ${status}.`
        );
      } else {
        setError(
          err.message ||
          "Unable to connect to the backend server."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------
  // CHART RENDERING
  // ---------------------------------------------------------
  useEffect(() => {
    if (!v6 || !v6.results) return;

    // Chart 1: Always maintain original Virus ID order.
    const ids = idSortedRows.map((row) => row.id);

    const idProbabilities = idSortedRows.map(
      (row) => row.probability
    );

    // Chart 2: Use the selected mass sorting order.
    // Each probability remains paired with its original mass.
    const sortedMassRows = sortedRows.filter(
      (row) => Number.isFinite(row.mass)
    );

    const masses = sortedMassRows.map(
      (row) => row.mass
    );

    const massProbabilities = sortedMassRows.map(
      (row) => row.probability
    );

    // Destroy previous chart instances.
    if (probChart.current) {
      probChart.current.destroy();
      probChart.current = null;
    }

    if (massChart.current) {
      massChart.current.destroy();
      massChart.current = null;
    }

    // -------------------------------------------------------
    // CHART 1: PROBABILITY VERSUS VIRUS ID
    // Always remains in Virus ID order.
    // -------------------------------------------------------
    if (probChartRef.current) {
      probChart.current = new Chart(probChartRef.current, {
        type: "bar",

        data: {
          labels: ids,

          datasets: [
            {
              label: "Probability vs Virus ID",
              data: idProbabilities,
              backgroundColor: "#0078ff",
            },
          ],
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,

          scales: {
            y: {
              ticks: {
                callback: (value) =>
                  Number(value).toExponential(2),
              },
            },
          },
        },
      });
    }

    // -------------------------------------------------------
    // CHART 2: PROBABILITY VERSUS VIRUS MASS
    // Follows the selected mass sorting order.
    // -------------------------------------------------------
    if (massChartRef.current) {
      massChart.current = new Chart(massChartRef.current, {
        type: "bar",

        data: {
          labels: masses,

          datasets: [
            {
              label: "Probability vs Virus Mass (fg)",
              data: massProbabilities,
              backgroundColor: "#ff8800",
            },
          ],
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,

          scales: {
            x: {
              title: {
                display: true,
                text: "Virus Mass (fg)",
              },
            },

            y: {
              ticks: {
                callback: (value) =>
                  Number(value).toExponential(2),
              },
            },
          },
        },
      });
    }

    // Clean up charts when component updates or unmounts.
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

  }, [v6, idStart, idEnd, massSortOrder]);

  // ---------------------------------------------------------
  // FRONTEND USER INTERFACE
  // ---------------------------------------------------------
  return (
    <div style={{ padding: "20px" }}>

      <h2>VCE-100 V6 Testing Dashboard</h2>

      {/* SERVICE TOKEN */}
      <div style={{ marginBottom: "20px" }}>
        <label>V6 Service Token:</label>

        <input
          type="password"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Enter your V6 service token"
          autoComplete="off"
          style={{
            marginLeft: "10px",
            width: "320px",
            padding: "8px",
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
            width: "220px",
            background: "#eef",
            padding: "8px",
          }}
        />
      </div>

      {/* THRESHOLD */}
      <div style={{ marginBottom: "20px" }}>
        <label>Threshold Frequency (Hz):</label>

        <input
          type="number"
          step="0.0000001"
          value={thresholdHz}
          onChange={(e) => setThresholdHz(e.target.value)}
          style={{
            width: "200px",
            marginLeft: "10px",
            padding: "8px",
          }}
        />
      </div>

      {/* VIRUS ID RANGE */}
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
            marginLeft: "10px",
            padding: "8px",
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
            marginLeft: "10px",
            padding: "8px",
          }}
        />

      </div>

      {/* RUN BUTTON */}
      <button
        onClick={runV6}
        disabled={loading}
        style={{
          padding: "10px 20px",
          backgroundColor: loading ? "#888" : "#0078ff",
          color: "white",
          borderRadius: "6px",
          marginTop: "20px",
          border: "none",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "RUNNING V6..." : "RUN V6 TESTING"}
      </button>

      {/* ERROR MESSAGE */}
      {error && (
        <div
          style={{
            marginTop: "20px",
            padding: "12px",
            color: "#b00020",
            backgroundColor: "#ffecec",
            border: "1px solid #ffbaba",
            borderRadius: "6px",
          }}
        >
          <strong>V6 Error:</strong> {error}
        </div>
      )}

      {/* MODEL STATUS */}
      {!v6 && !error && (
        <div style={{ marginTop: "30px", color: "#555" }}>
          <h3>V6 Model Ready — Awaiting Classification</h3>
        </div>
      )}

      {/* CLASSIFICATION RESULTS */}
      {v6 && (
        <>

          <div style={{ marginTop: "25px" }}>
            <h3>V6 Testing Classification Results</h3>

            <p>
              <strong>Model:</strong>{" "}
              Recovered V6 100-virus classifier
            </p>

            <p>
              <strong>Predicted Virus:</strong>{" "}
              {v6.virus_names?.[v6.top_prediction] ||
                "Not specified"}
            </p>

            <p>
              <strong>Top Prediction ID:</strong>{" "}
              {v6.top_prediction ?? "Not specified"}
            </p>

            <p>
              <strong>Simulation:</strong> Synthetic test input
            </p>

            <p>
              <strong>Number of Virus Results:</strong>{" "}
              {Object.keys(v6.results).length}
            </p>
          </div>

          {/* PROBABILITY CHART */}
          <h3 style={{ marginTop: "30px" }}>
            Probability vs Virus ID
          </h3>

          <div style={{ width: "100%", height: "250px" }}>
            <canvas ref={probChartRef} />
          </div>

          {/* MASS CHART */}
          <h3 style={{ marginTop: "30px" }}>
            Probability vs Virus Mass (fg)
          </h3>

          <p style={{ color: "#555" }}>
            This chart follows the mass sorting selection below.
            The original model probabilities are not modified.
          </p>

          <div style={{ width: "100%", height: "250px" }}>
            <canvas ref={massChartRef} />
          </div>

          {/* PROBABILITY TABLE */}
          <h3 style={{ marginTop: "40px" }}>
            V6 Virus Probability Table
          </h3>

          {/* MASS SORTING CONTROL */}
          <div
            style={{
              marginTop: "20px",
              marginBottom: "15px",
              padding: "15px",
              backgroundColor: "#f3f6fa",
              borderRadius: "8px",
            }}
          >
            <label>
              <strong>Arrange Results by Mass: </strong>
            </label>

            <select
              value={massSortOrder}
              onChange={(e) =>
                setMassSortOrder(e.target.value)
              }
              style={{
                marginLeft: "10px",
                padding: "9px",
                borderRadius: "5px",
                border: "1px solid #aaa",
                minWidth: "230px",
              }}
            >
              <option value="original">
                Original Virus ID Order
              </option>

              <option value="ascending">
                Smallest Mass to Largest
              </option>

              <option value="descending">
                Largest Mass to Smallest
              </option>
            </select>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table
              border="1"
              cellPadding="8"
              style={{
                marginTop: "20px",
                borderCollapse: "collapse",
                width: "100%",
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
                {sortedRows.map((row) => (
                  <tr key={row.id}>

                    <td>{row.id}</td>

                    <td>{row.name}</td>

                    <td>
                      {Number.isFinite(row.mass)
                        ? row.mass
                        : "N/A"}
                    </td>

                    <td>
                      {row.probability.toExponential(3)}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </>
      )}

    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

type DocumentationItem = {
  id?: string;
  name: string;
  title: string;
  category?: string;
};

const BACKEND_URL =
  "https://ai-biosensing-backend-trial2.onrender.com";

export default function DocumentationDashboard() {
  const [documents, setDocuments] = useState<DocumentationItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDocs() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `${BACKEND_URL}/docs/list?t=${Date.now()}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        if (!res.ok) {
          throw new Error(`Server returned HTTP ${res.status}`);
        }

        const data = await res.json();

        // Support both array and object-based backend responses.
        const backendDocs = Array.isArray(data)
          ? data
          : Array.isArray(data.value)
            ? data.value
            : [];

        setDocuments(backendDocs);
      } catch (err) {
        console.error("Failed to load documents:", err);
        setError("Unable to load documentation. Please try again.");
        setDocuments([]);
      } finally {
        setLoading(false);
      }
    }

    loadDocs();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: "24px" }}>
        <h1>Documentation</h1>
        <p>Loading documents...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "24px" }}>
        <h1>Documentation</h1>
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div style={{ padding: "24px" }}>
        <h1>Documentation</h1>
        <p>No documents are currently available.</p>
      </div>
    );
  }

  const selectedDoc = documents[selectedIndex];

  const goPrev = () => {
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const goNext = () => {
    if (selectedIndex < documents.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  return (
    <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "20px" }}>Documentation</h1>

      {/* Company Introduction */}
      <section
        style={{
          marginBottom: "24px",
          padding: "16px",
          borderRadius: "10px",
          border: "1px solid #ddd",
          backgroundColor: "#fafafa",
        }}
      >
        <h2 className="text-2xl font-bold mb-4">
          Piezo Pico to Femtotechnology Sensors Inc
        </h2>

        <p className="mb-4">
          Piezo Pico to Femtotechnology Sensors Inc is a modern engineering
          company specializing in full-stack API development, advanced machine
          learning integrations, and biosensing technology platforms. Our work
          spans multiple domains — from ML model deployment to financial-grade
          authentication systems — and every document in this dashboard
          represents real, production-ready engineering completed by our team.
        </p>

        <p className="mb-4">
          This documentation collection demonstrates our capability to design
          and implement end-to-end API ecosystems, including backend
          architecture, frontend integration, ML model routing, biosensing
          pipelines, and secure authentication frameworks. Each document
          highlights a different part of our engineering stack:
        </p>

        <ul className="list-disc ml-6 mb-4">
          <li>
            Architecture documents show how backend and frontend systems
            communicate.
          </li>
          <li>
            Platform documents explain biosensing workflows and data pipelines.
          </li>
          <li>
            Machine Learning documents detail model structure, routing, and
            deployment.
          </li>
          <li>
            Course and training documents outline our full-stack API
            engineering curriculum.
          </li>
          <li>
            System architecture documents, including authentication and token
            systems, demonstrate our ability to build secure, scalable,
            enterprise-grade access control mechanisms.
          </li>
        </ul>

        <p className="mb-4">
          Together, these documents provide a transparent view of our
          engineering standards, coding practices, and architectural design
          philosophy. They show that Piezo Pico to Femtotechnology Sensors Inc
          can build any modern API system, from ML-powered research tools to
          financial-institution-level authentication systems, using
          sophisticated, reliable, and scalable technologies.
        </p>

        <p>
          Use the document list on the left to explore documents by category.
          You may open, download, or print any document directly from this
          dashboard.
        </p>
      </section>

      {/* Original Two-Column Documentation Layout */}
      <div style={{ display: "flex", gap: "20px" }}>

        {/* Document Catalogue */}
        <div
          style={{
            width: "300px",
            flexShrink: 0,
            backgroundColor: "#f5f5f5",
            padding: "16px",
            borderRadius: "10px",
            overflowY: "auto",
            maxHeight: "600px",
          }}
        >
          <h3>Documents</h3>

          {documents.map((doc, index) => (
            <div
              key={doc.id || doc.name || index}
              onClick={() => setSelectedIndex(index)}
              style={{
                padding: "10px",
                marginBottom: "8px",
                borderRadius: "6px",
                cursor: "pointer",
                backgroundColor:
                  index === selectedIndex ? "#0057b8" : "#e0e0e0",
                color: index === selectedIndex ? "#fff" : "#333",
              }}
            >
              {doc.title || doc.name}
            </div>
          ))}
        </div>

        {/* Original PDF Viewer */}
        <div style={{ flexGrow: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              marginBottom: "10px",
            }}
          >
            <button
              onClick={goPrev}
              disabled={selectedIndex === 0}
            >
              ← Previous
            </button>

            <h3 style={{ textAlign: "center" }}>
              {selectedDoc.title || selectedDoc.name}
            </h3>

            <button
              onClick={goNext}
              disabled={selectedIndex === documents.length - 1}
            >
              Next →
            </button>
          </div>

          <iframe
            key={selectedDoc.name}
            src={`${BACKEND_URL}/docs/${encodeURIComponent(
              selectedDoc.name
            )}`}
            title={selectedDoc.title || selectedDoc.name}
            style={{
              width: "100%",
              height: "600px",
              border: "1px solid #ccc",
              borderRadius: "10px",
            }}
          />
        </div>

      </div>
    </div>
  );
}
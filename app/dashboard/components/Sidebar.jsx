"use client";

import Link from "next/link";

export default function Sidebar() {
  const linkStyle = {
    color: "#e5e7eb",
    textDecoration: "none",
    fontSize: "15px",
    padding: "8px 10px",
    borderRadius: "5px",
    display: "block",
  };

  return (
    <aside
      style={{
        width: "260px",
        minHeight: "100vh",
        boxSizing: "border-box",
        padding: "24px 16px",
        backgroundColor: "#1f1f1f",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2
        style={{
          fontSize: "22px",
          fontWeight: "bold",
          marginBottom: "24px",
          paddingLeft: "10px",
          color: "#ffffff",
        }}
      >
        Dashboard
      </h2>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        {/* Main Navigation */}
        <Link href="/dashboard" style={linkStyle}>
          Home
        </Link>

        <Link href="/dashboard/government" style={linkStyle}>
          Government Portal
        </Link>

        <hr style={{ borderColor: "#444", margin: "12px 0" }} />

        {/* Commercial Dashboard */}
        <Link href="/dashboard/piezo-commercial" style={linkStyle}>
          Piezo Commercial
        </Link>

        {/* Documentation */}
        <Link href="/dashboard/docs" style={linkStyle}>
          Documentation
        </Link>
      </nav>
    </aside>
  );
}
import Sidebar from "./components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#fafafa",
      }}
    >
      {/* Existing Sidebar: includes Admin & System navigation */}
      <div
        style={{
          width: "260px",
          backgroundColor: "#fff",
          borderRight: "1px solid #e0e0e0",
          padding: "0",
        }}
      >
        <Sidebar />
      </div>

      {/* Main dashboard content */}
      <main
        style={{
          flex: 1,
          padding: "30px",
          overflowY: "auto",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {children}
        </div>
      </main>
    </div>
  );
}
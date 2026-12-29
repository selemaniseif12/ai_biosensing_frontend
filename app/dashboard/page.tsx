"use client";
export const dynamic = "force-dynamic";
export const runtime = "edge";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import VirusList from "./components/VirusList.jsx";
import MLTrainingV2 from "./components/MLTrainingV2.jsx";
import MLTrainingV6 from "./components/MLTrainingV6.jsx";
import HomePage from "./components/HomePage.jsx";
import Profile from "./components/profile";

import ConsultingPage from "./components/ConsultingPage.jsx";
import ConsultingPaymentHistory from "./components/ConsultingPaymentHistory.jsx";
import ConsultationCalendar from "./components/ConsultationCalendar.jsx";

import MeetingForm from "./components/MeetingForm.jsx";
import MeetingList from "./components/MeetingList.jsx";
import ScheduleCalendar from "./components/ScheduleCalendar.jsx";

import EnrollmentStatus from "./components/EnrollmentStatus.jsx";
import CourseDashboard from "./components/CourseDashboard.jsx";
import CourseModulesDashboard from "./components/CourseModulesDashboard.jsx";
import CourseContentDashboard from "./components/CourseContentDashboard.jsx";

import StudentDashboard from "./components/StudentDashboard.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import PublicDashboard from "./components/PublicDashboard.jsx";
import AdminGuard, {
  AdminSessionProvider,
} from "./components/AdminGuard";

import VCE100V2TestingDashboard from "./components/VCE100V2TestingDashboard.jsx";
import VCE100V2EvaluationDashboard from "./components/VCE100V2EvaluationDashboard.jsx";
import VCE100V6TestingDashboard from "./components/VCE100V6TestingDashboard.jsx";
import VCE100V6Dashboard from "./components/VCE100V6Dashboard.jsx";
import VCE100V6EvaluationDashboard from "./components/VCE100V6EvaluationDashboard.jsx";
import VCE100CompareDashboard from "./components/VCE100CompareDashboard.jsx";
import VCE100ConfusionMatrixDashboard from "./components/VCE100ConfusionMatrixDashboard.jsx";

import MlDrift from "./components/MlDrift.jsx";
import SensorDevices from "./components/SensorDevices";
import VirusProbabilityFlowChart from "./components/VirusProbabilityFlowChart.jsx";

import CourseAccessButton from "./components/CourseAccessButton.jsx";
import VirusAccessButton from "./components/VirusAccessButton.jsx";
import ConsultingAccessButton from "./components/ConsultingAccessButton.jsx";

import { getMeetings } from "./components/MeetingAPI.jsx";
import AdminTokenDashboard from "./components/AdminTokenDashboard.jsx";

import GovernmentHomePage from "./components/GovernmentHomePage.jsx";
import GovernmentDashboard from "./components/GovernmentDashboard.jsx";
import GovernmentAdminViewer from "./components/GovernmentAdminViewer.jsx";

type Meeting = {
  id: string;
  title: string;
  date: string;
  time: string;
  platform: string;
  link: string;
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("home");
  const [openSection, setOpenSection] = useState<string | null>("home");
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [token, setToken] = useState("");
  const [role, setRole] = useState("");
const [v6EvaluationData, setV6EvaluationData] = useState<any>(null);
const [v6EvaluationCycles, setV6EvaluationCycles] = useState<any[]>([]);
const [v2EvaluationData, setV2EvaluationData] = useState<any>(null);
const [v2CompareData, setV2CompareData] = useState<any>(null);
const [v6CompareData, setV6CompareData] = useState<any>(null);

useEffect(() => {
  try {
    const savedCycles = localStorage.getItem("vce100_v6_evaluation_cycles");

    if (savedCycles) {
      setV6EvaluationCycles(JSON.parse(savedCycles));
    }
  } catch (error) {
    console.error("Could not load V6 evaluation history:", error);
  }
}, []);

const handleV6ResultsReady = (result: any) => {
  const newCycle = {
    cycleId: crypto.randomUUID(),
    recordedAt: new Date().toISOString(),
    data: result,
  };

  setV6EvaluationData(result);

  setV6EvaluationCycles((previousCycles) => {
    const updatedCycles = [...previousCycles, newCycle];

    try {
      localStorage.setItem(
        "vce100_v6_evaluation_cycles",
        JSON.stringify(updatedCycles)
      );
    } catch (error) {
      console.error("Could not save V6 evaluation history:", error);
    }

    return updatedCycles;
  });
};

  const params = useSearchParams();
  const router = useRouter();
  useEffect(() => {
  if (params.get("section") === "admin") {
    setOpenSection("admin");
  }
}, [params]);

  useEffect(() => {
    localStorage.setItem("user_id", "1");
  }, []);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (storedRole) setRole(storedRole);
  }, []);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleCreate = (meeting: any) => {
    const normalized = {
      id: meeting.id || crypto.randomUUID(),
      title: meeting.title || "Consultation Meeting",
      date: meeting.date || "",
      time: meeting.time || "",
      platform: meeting.platform || "N/A",
      link: meeting.link || "",
    };
    setMeetings((current) => [...current, normalized]);
  };

  useEffect(() => {
    getMeetings().then(setMeetings).catch(console.error);
  }, []);

  useEffect(() => {
    const paymentStatus = params.get("payment");
    if (paymentStatus === "success") router.push("/dashboard/payment-success");
    if (paymentStatus === "cancel") router.push("/dashboard/payment-cancel");
  }, [params, router]);

  const pageStyle = {
    padding: "24px",
    maxWidth: "1300px",
    margin: "0 auto",
    minHeight: "100vh",
    lineHeight: "1.5",
  };

  const cardStyle = {
    backgroundColor: "#f9f9f9",
    padding: "18px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    minWidth: "260px",
  };

  const buttonStyle = (isActive: boolean) => ({
    padding: "10px 16px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: isActive ? "#0057b8" : "#e0e0e0",
    color: isActive ? "#fff" : "#333",
    cursor: "pointer",
  });

  const AccessDenied = () => (
    <div style={{ color: "red", padding: "20px" }}>
      Access Denied Ã¢â‚¬â€ You do not have permission to view this section.
    </div>
  );

return (
  <AdminSessionProvider>
    <AdminGuard>
      <div style={pageStyle}>
      <h1 style={{ marginBottom: "20px" }}>Dashboard</h1>

      {/* LOGIN CONTROLS Ã¢â‚¬â€ ADMIN ENTRY ONLY */}
      {params.get("section") === "admin" && (
        <>
          {/* LOGOUT BUTTON */}
          <div style={{ marginBottom: "20px" }}>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("role");
                window.location.href = "/auth/login";
              }}
              style={{
                padding: "10px 16px",
                backgroundColor: "#d9534f",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>

          {/* SERVICE TOKEN FIELD */}
          <div style={{ marginBottom: "20px" }}>
            <label htmlFor="service-token">Service Token:</label>
            <input
              id="service-token"
              type="password"
              placeholder="Enter your token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              autoComplete="off"
              style={{
                marginLeft: "10px",
                width: "300px",
              }}
            />
          </div>
        </>
      )}
            {/* NAVIGATION CARDS */}
      <div
        style={{
          marginBottom: "26px",
          display: "flex",
          flexDirection: "row",
          gap: "16px",
          overflowX: "auto",
          paddingBottom: "10px",
        }}
      >
        {/* HOME */}
        <div style={cardStyle}>
          <h3 onClick={() => toggleSection("home")} style={{ cursor: "pointer" }}>
            Home
          </h3>
          {openSection === "home" && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
              <button onClick={() => setActiveTab("home")} style={buttonStyle(activeTab === "home")}>
                Home
              </button>
              <button onClick={() => setActiveTab("profile")} style={buttonStyle(activeTab === "profile")}>
                Profile
              </button>
            </div>
          )}
        </div>

        {/* MACHINE LEARNING */}
        <div style={cardStyle}>
          <h3 onClick={() => toggleSection("ml")} style={{ cursor: "pointer" }}>
            Machine Learning
          </h3>
          {openSection === "ml" && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
              <button onClick={() => setActiveTab("ml_v2")} style={buttonStyle(activeTab === "ml_v2")}>
                ML Training V2
              </button>
              <button onClick={() => setActiveTab("ml_v6")} style={buttonStyle(activeTab === "ml_v6")}>
                ML Training V6
              </button>
              <button onClick={() => setActiveTab("ml_drift")} style={buttonStyle(activeTab === "ml_drift")}>
                ML Drift
              </button>
              <button onClick={() => setActiveTab("sensor_devices")} style={buttonStyle(activeTab === "sensor_devices")}>
                Sensor Devices
              </button>
            </div>
          )}
        </div>

        {/* VIRUS TOOLS */}
        <div style={cardStyle}>
          <h3 onClick={() => toggleSection("virus")} style={{ cursor: "pointer" }}>
            Virus Tools
          </h3>
          {openSection === "virus" && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
              <button onClick={() => setActiveTab("virus_list")} style={buttonStyle(activeTab === "virus_list")}>
                Virus List
              </button>
              <button onClick={() => setActiveTab("virus_access")} style={buttonStyle(activeTab === "virus_access")}>
                Virus Access
              </button>
            </div>
          )}
        </div>

          {/* COURSES Ã¢â‚¬â€ PUBLIC DASHBOARD */}
        <div style={cardStyle}>
          <h3
            onClick={() => toggleSection("courses")}
            style={{ cursor: "pointer" }}
          >
            Courses
          </h3>

          {openSection === "courses" && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "18px",
              }}
            >
              <button
                onClick={() => setActiveTab("enrollment")}
                style={buttonStyle(activeTab === "enrollment")}
              >
                Enrollment
              </button>

              <button
                onClick={() => setActiveTab("course_access")}
                style={buttonStyle(activeTab === "course_access")}
              >
                Course Access
              </button>
            </div>
          )}
        </div>

{/* CONSULTING Ã¢â‚¬â€ PUBLIC DASHBOARD */}
<div style={cardStyle}>
  <h3
    onClick={() => toggleSection("consulting")}
    style={{ cursor: "pointer" }}
  >
    Consulting
  </h3>

  {openSection === "consulting" && (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "18px",
      }}
    >
      <button
        onClick={() => setActiveTab("consulting")}
        style={buttonStyle(activeTab === "consulting")}
      >
        Consulting
      </button>
    </div>
  )}
</div>

{/* ML MODELS VCE-100 */}
<div style={cardStyle}>
  <h3
    onClick={() => toggleSection("vce")}
    style={{ cursor: "pointer" }}
  >
    ML Models VCE-100
  </h3>

  {openSection === "vce" && (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>

      {/* VCE-100 V6 */}
      <button
        onClick={() => setActiveTab("vce100_v6")}
        style={buttonStyle(activeTab === "vce100_v6")}
      >
        VCE-100 V6
      </button>

      {/* VCE-100 V2 Testing */}
      <button
        onClick={() => setActiveTab("vce100_v2_testing")}
        style={buttonStyle(activeTab === "vce100_v2_testing")}
      >
        VCE-100 V2 Testing
      </button>

      {/* VCE-100 V2 Evaluation */}
      <button
        onClick={() => setActiveTab("vce100_v2_evaluation")}
        style={buttonStyle(activeTab === "vce100_v2_evaluation")}
      >
        VCE-100 V2 Evaluation
      </button>

      {/* VCE-100 V6 Testing */}
      <button
        onClick={() => setActiveTab("vce100_v6_testing")}
        style={buttonStyle(activeTab === "vce100_v6_testing")}
      >
        VCE-100 V6 Testing
      </button>

      {/* VCE-100 V6 Evaluation */}
      <button
        onClick={() => setActiveTab("vce100_v6_evaluation")}
        style={buttonStyle(activeTab === "vce100_v6_evaluation")}
      >
        VCE-100 V6 Evaluation
      </button>

      {/* VCE-100 Comparison */}
      <button
        onClick={() => setActiveTab("vce100_compare")}
        style={buttonStyle(activeTab === "vce100_compare")}
      >
        VCE-100 Compare
      </button>

      {/* VCE-100 Confusion Matrix */}
      <button
        onClick={() => setActiveTab("vce100_confusion")}
        style={buttonStyle(activeTab === "vce100_confusion")}
      >
        VCE-100 Confusion Matrix
      </button>

    </div>
  )}
</div>

         {/* GOVERNMENT Ã¢â‚¬â€ PUBLIC DASHBOARD */}
        <div style={cardStyle}>
          <h3
            onClick={() => toggleSection("government")}
            style={{ cursor: "pointer" }}
          >
            Government
          </h3>

          {openSection === "government" && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "18px",
              }}
            >
              <button
                onClick={() => setActiveTab("government_home")}
                style={buttonStyle(activeTab === "government_home")}
              >
                Government Home
              </button>

              <button
                onClick={() => setActiveTab("government_dashboard")}
                style={buttonStyle(activeTab === "government_dashboard")}
              >
                Government Dashboard
              </button>
            </div>
          )}
        </div>

                            {/* ADMIN & SYSTEM Ã¢â‚¬â€ ONLY SHOWN THROUGH THE ADMIN ENTRY ROUTE */}
      {params.get("section") === "admin" && (
        <div style={cardStyle}>
          <h3
            onClick={() => toggleSection("admin")}
            style={{ cursor: "pointer" }}
          >
            Admin &amp; System
          </h3>

          {openSection === "admin" && (
            
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  padding: "12px 0",
                }}
              >
                {/* USER DASHBOARDS */}
                <section>
                  <h4>User Dashboards</h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() => setActiveTab("student")}
                      style={buttonStyle(activeTab === "student")}
                    >
                      Student Dashboard
                    </button>

                    <button
                      onClick={() => setActiveTab("admin")}
                      style={buttonStyle(activeTab === "admin")}
                    >
                      Admin Dashboard
                    </button>

                    <button
                      onClick={() => setActiveTab("public")}
                      style={buttonStyle(activeTab === "public")}
                    >
                      Public Dashboard
                    </button>
                  </div>
                </section>

                {/* ADMINISTRATION */}
                <section>
                  <h4>Administration</h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() => setActiveTab("admin_tokens")}
                      style={buttonStyle(activeTab === "admin_tokens")}
                    >
                      Admin Tokens
                    </button>

                    <button
                      onClick={() => setActiveTab("government_home")}
                      style={buttonStyle(activeTab === "government_home")}
                    >
                      Government Home
                    </button>

                    <button
                      onClick={() => setActiveTab("government_dashboard")}
                      style={buttonStyle(
                        activeTab === "government_dashboard"
                      )}
                    >
                      Government Dashboard
                    </button>

                    <button
                      onClick={() => setActiveTab("government_admin")}
                      style={buttonStyle(activeTab === "government_admin")}
                    >
                      Government Admin Viewer
                    </button>
                  </div>
                </section>

                {/* CONSULTING */}
                <section>
                  <h4>Consulting</h4>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() => setActiveTab("consulting")}
                      style={buttonStyle(activeTab === "consulting")}
                    >
                      Consulting Dashboard
                    </button>

                    <button
                      onClick={() => setActiveTab("consulting_history")}
                      style={buttonStyle(activeTab === "consulting_history")}
                    >
                      Consulting History
                    </button>

                    <button
                      onClick={() => setActiveTab("consulting_calendar")}
                      style={buttonStyle(activeTab === "consulting_calendar")}
                    >
                      Consultation Calendar
                    </button>

                    <button
                      onClick={() => setActiveTab("consulting_meetings")}
                      style={buttonStyle(activeTab === "consulting_meetings")}
                    >
                      Consulting Meetings
                    </button>

                    <button
                      onClick={() => setActiveTab("consulting_access")}
                      style={buttonStyle(activeTab === "consulting_access")}
                    >
                      Consulting Access
                    </button>
                  </div>
                </section>

                {/* MACHINE LEARNING MODELS */}
                <section>
                  <h4>Machine Learning Models Ã¢â‚¬â€ VCE-100</h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    
                    <button
                      onClick={() => setActiveTab("vce100_v6")}
                      style={buttonStyle(activeTab === "vce100_v6")}
                    >
                      VCE-100 V6
                    </button>

                    <button
                      onClick={() => setActiveTab("vce100_compare")}
                      style={buttonStyle(activeTab === "vce100_compare")}
                    >
                      VCE-100 Compare
                    </button>
                  </div>
                </section>

                {/* COURSES */}
                <section>
                  <h4>Course Management</h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() => setActiveTab("enrollment")}
                      style={buttonStyle(activeTab === "enrollment")}
                    >
                      Enrollment
                    </button>

                    <button
                      onClick={() => setActiveTab("course_dashboard")}
                      style={buttonStyle(activeTab === "course_dashboard")}
                    >
                      Course Dashboard
                    </button>

                    <button
                      onClick={() => setActiveTab("course_modules")}
                      style={buttonStyle(activeTab === "course_modules")}
                    >
                      Course Modules
                    </button>

                    <button
                      onClick={() => setActiveTab("course_content")}
                      style={buttonStyle(activeTab === "course_content")}
                    >
                      Course Content
                    </button>

                    <button
                      onClick={() => setActiveTab("course_access")}
                      style={buttonStyle(activeTab === "course_access")}
                    >
                      Course Access
                    </button>
                  </div>
                </section>

                {/* STORE AND MARKETPLACE */}
                <section>
                  <h4>Store &amp; Marketplace</h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() => setActiveTab("store")}
                      style={buttonStyle(activeTab === "store")}
                    >
                      Store
                    </button>

                    <button
                      onClick={() => setActiveTab("cart")}
                      style={buttonStyle(activeTab === "cart")}
                    >
                      Cart
                    </button>

                    <button
                      onClick={() => setActiveTab("checkout")}
                      style={buttonStyle(activeTab === "checkout")}
                    >
                      Checkout
                    </button>
                  </div>
                </section>

                {/* SETTINGS */}
                <section>
                  <h4>Settings</h4>
                  <button
                    onClick={() => setActiveTab("settings")}
                    style={buttonStyle(activeTab === "settings")}
                  >
                    System Settings
                  </button>
                </section>
              </div>
            
          )}
        </div>
      )}
       

        {/* MARKETPLACE */}
        <div style={cardStyle}>
          <h3 onClick={() => toggleSection("marketplace")} style={{ cursor: "pointer", color: "#b8860b" }}>
            Marketplace
          </h3>
          {openSection === "marketplace" && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
              <button onClick={() => router.push("/dashboard/admin/store")} style={buttonStyle(false)}>
                Store
              </button>
              <button onClick={() => router.push("/dashboard/admin/cart")} style={buttonStyle(false)}>
                Cart
              </button>
              <button onClick={() => router.push("/dashboard/admin/checkout")} style={buttonStyle(false)}>
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
           {/* TAB CONTENT */}
      <div style={{ marginTop: "18px" }}>
        {/* HOME AND PROFILE */}
        {activeTab === "home" && <HomePage />}
        {activeTab === "profile" && <Profile />}

        {/* VIRUS LIST Ã¢â‚¬â€ EXISTING SERVICE TOKEN REQUIREMENT */}
        {activeTab === "virus_list" &&
          (token ? (
            <VirusList />
          ) : (
            <div style={{ color: "red" }}>Token required</div>
          ))}

        {/* MACHINE LEARNING */}
        {activeTab === "ml_v2" && <MLTrainingV2 />}
        {activeTab === "ml_v6" && <MLTrainingV6 />}

        {/* ML DRIFT */}
        {activeTab === "ml_drift" && <MlDrift />}

        {/* SENSOR DEVICES */}
        {activeTab === "sensor_devices" && <SensorDevices />}

        {/* VIRUS PROBABILITY FLOW */}
        {activeTab === "prob_flow" && <VirusProbabilityFlowChart />}

        {/* CONSULTING Ã¢â‚¬â€ PUBLIC ACCESS */}
        {activeTab === "consulting" && <ConsultingPage />}

        {activeTab === "consulting_history" && (
          <ConsultingPaymentHistory />
        )}

        {activeTab === "consulting_calendar" && (
          <ConsultationCalendar />
        )}

        {activeTab === "consulting_meetings" && (
          <div style={{ display: "grid", gap: "24px" }}>
            <MeetingForm onCreate={handleCreate} />
            <ScheduleCalendar meetings={meetings} />
            <MeetingList meetings={meetings} />
          </div>
        )}

        {activeTab === "consulting_access" && (
          <ConsultingAccessButton
            consultingService={token}
            userId="1"
          />
        )}

{/* STUDENT DASHBOARD */}
{activeTab === "student" && <StudentDashboard />}

{/* ADMIN DASHBOARD */}
{activeTab === "admin" && <AdminDashboard />}

{/* PUBLIC DASHBOARD */}
{activeTab === "public" && <PublicDashboard />}

{/* ADMIN TOKENS */}
{activeTab === "admin_tokens" && <AdminTokenDashboard />}

        {/* VCE-100 Ã¢â‚¬â€ USE EACH COMPONENT'S EXISTING ACCESS CONTROLS */}
       
{activeTab === "vce100_v2_testing" && (
  <VCE100V2TestingDashboard
    onResultsReady={(result: any) => {
      setV2EvaluationData(result);
      setV2CompareData(result);
    }}
  />
)}

{activeTab === "vce100_v2_evaluation" && (
  <VCE100V2EvaluationDashboard
    data={v2EvaluationData}
    simulationData={v2EvaluationData?.simulation_data}
  />
)}

{activeTab === "vce100_v6_testing" && (
  <VCE100V6TestingDashboard
    onResultsReady={(result: any) => {
      setV6EvaluationData(result);
      setV6CompareData(result);
    }}
  />
)}

{activeTab === "vce100_v6" && (
  <VCE100V6Dashboard
    onResultsReady={handleV6ResultsReady}
  />
)}

{activeTab === "vce100_v6_evaluation" && (
  <VCE100V6EvaluationDashboard
    data={v6EvaluationData}
  />
)}

{activeTab === "vce100_compare" && (
  <VCE100CompareDashboard
    v2Data={v2CompareData}
    v6Data={v6CompareData}
  />
)}

{activeTab === "vce100_confusion" && (
  <VCE100ConfusionMatrixDashboard data={v6EvaluationData} />
)}

        {/* COURSES Ã¢â‚¬â€ PUBLIC ACCESS */}
        {activeTab === "enrollment" && <EnrollmentStatus />}

        {activeTab === "course_dashboard" && <CourseDashboard />}

        {activeTab === "course_modules" && (
          <CourseModulesDashboard />
        )}

        {activeTab === "course_content" && (
          <CourseContentDashboard />
        )}

        {activeTab === "course_access" && (
          <CourseAccessButton courseId="1" />
        )}

        {/* GOVERNMENT Ã¢â‚¬â€ PUBLIC ACCESS */}
        {activeTab === "government_home" && <GovernmentHomePage />}

        {activeTab === "government_dashboard" && (
          <GovernmentDashboard />
        )}

        {activeTab === "government_admin" && (
          <GovernmentAdminViewer />
        )}
      </div>
      </div>
    </AdminGuard>
  </AdminSessionProvider>
  );
}








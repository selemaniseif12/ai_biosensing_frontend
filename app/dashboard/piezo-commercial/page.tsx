"use client";

import React, { useMemo, useState } from "react";

type SignalType = "stable" | "increasing" | "decreasing" | "oscillating";
type TabType = "overview" | "models" | "integration";

const milestones = [
  {
    number: "01",
    title: "Technology Development",
    status: "Foundation",
    description:
      "Development of sensor technology and machine-learning approaches for biosensing research.",
  },
  {
    number: "02",
    title: "Academic Evaluation",
    status: "Research",
    description:
      "Evaluation of sensor outputs, signal characteristics, classification methods, and reproducibility.",
  },
  {
    number: "03",
    title: "Commercial Research API",
    status: "Development",
    description:
      "A proposed API platform for institutional access to biosensing research and machine-learning evaluation services.",
  },
  {
    number: "04",
    title: "Point-of-Care Research",
    status: "Future direction",
    description:
      "Exploration of potential integration into future portable biosensing and point-of-care research systems.",
  },
];

const signalDefinitions: Record<
  SignalType,
  { label: string; description: string }
> = {
  stable: {
    label: "Stable signal",
    description: "Demonstration of a relatively stable frequency pattern.",
  },
  increasing: {
    label: "Increasing signal",
    description: "Demonstration of an increasing frequency pattern.",
  },
  decreasing: {
    label: "Decreasing signal",
    description: "Demonstration of a decreasing frequency pattern.",
  },
  oscillating: {
    label: "Oscillating signal",
    description: "Demonstration of an oscillating frequency pattern.",
  },
};

function makeSignal(type: SignalType) {
  return Array.from({ length: 60 }, (_, i) => {
    const noise =
      Math.sin(i * 2.17) * 0.12 + Math.cos(i * 0.83) * 0.07;

    switch (type) {
      case "increasing":
        return 20 + i * 0.55 + noise;
      case "decreasing":
        return 50 - i * 0.45 + noise;
      case "oscillating":
        return 30 + Math.sin(i * 0.42) * 8 + noise;
      default:
        return 30 + noise;
    }
  });
}

function SignalChart({ values }: { values: number[] }) {
  const width = 700;
  const height = 230;
  const padding = 24;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values
    .map((value, index) => {
      const x =
        padding + (index / (values.length - 1)) * (width - padding * 2);
      const y =
        height -
        padding -
        ((value - min) / range) * (height - padding * 2);

      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Illustrative synthetic signal chart"
      className="w-full"
    >
      {[0, 1, 2, 3].map((line) => {
        const y = padding + (line / 3) * (height - padding * 2);

        return (
          <line
            key={line}
            x1={padding}
            x2={width - padding}
            y1={y}
            y2={y}
            stroke="#d7e3ef"
            strokeDasharray="4 5"
          />
        );
      })}

      <polyline
        points={points}
        fill="none"
        stroke="#22d3ee"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <text x={padding} y={height - 5} fill="#64748b" fontSize="11">
        Sample 1
      </text>

      <text
        x={width - padding}
        y={height - 5}
        fill="#64748b"
        fontSize="11"
        textAnchor="end"
      >
        Sample 60
      </text>
    </svg>
  );
}

export default function PiezoCommercialDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [selectedSignal, setSelectedSignal] =
    useState<SignalType>("stable");
  const [selectedMilestone, setSelectedMilestone] = useState(0);

  const signalValues = useMemo(
    () => makeSignal(selectedSignal),
    [selectedSignal]
  );

  const mean =
    signalValues.reduce((sum, value) => sum + value, 0) /
    signalValues.length;

  const signalRange =
    Math.max(...signalValues) - Math.min(...signalValues);

  const netChange = signalValues[signalValues.length - 1] - signalValues[0];

  const navigation = [
    { id: "overview", label: "Overview" },
    { id: "models", label: "Technology" },
    { id: "integration", label: "API Integration" },
  ] as const;

  return (
    <main className="min-h-screen bg-[#f4f8fc] text-slate-900">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #07111f;
        }

        .commercial-card {
          background: linear-gradient(145deg, #ffffff, #f4f8fd);
          color: #172b45;
          border: 1px solid #d9e5f1;
          border-radius: 18px;
          box-shadow: 0 7px 22px rgba(30, 64, 100, 0.07);
          transition: border-color 0.25s ease, box-shadow 0.25s ease,
            transform 0.25s ease;
        }

        .commercial-card:hover {
          border-color: #8bd8e6;
          box-shadow: 0 10px 28px rgba(30, 64, 100, 0.11);
        }

        .commercial-card h2,
        .commercial-card h3,
        .commercial-card h4 {
          color: #142c49;
        }

        .commercial-card p {
          color: #52657b;
        }

        .gradient-text {
          background: linear-gradient(90deg, #22d3ee, #a78bfa);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .commercial-button {
          border: 1px solid rgba(34, 211, 238, 0.35);
          border-radius: 9px;
          padding: 9px 14px;
          transition: all 0.2s ease;
        }

        .commercial-button:hover,
        .commercial-button.active {
          background: rgba(34, 211, 238, 0.13);
          border-color: #22d3ee;
          color: #67e8f9;
        }

        main {
          background: #f4f8fc !important;
          color: #172b45 !important;
        }

        header {
          background: rgba(255, 255, 255, 0.96) !important;
          border-color: #dbe5ef !important;
        }

        section {
          border-color: #dbe5ef !important;
        }

        #laboratory {
          background: #edf4fb !important;
        }

        #laboratory .commercial-card {
          background: #ffffff !important;
        }

        #laboratory .commercial-card > div > .rounded-xl {
          background: #f6f9fd !important;
          border-color: #dce7f2 !important;
        }

        .commercial-button {
          background: #ffffff;
          color: #334155;
          border-color: #cbd9e7;
        }

        .commercial-button:hover,
        .commercial-button.active {
          background: #e5f7fb !important;
          border-color: #0891b2 !important;
          color: #075985 !important;
        }

        .commercial-card .bg-slate-50 {
          background: #f3f7fb !important;
          border-color: #dce7f2;
        }

        .commercial-card .bg-slate-200 {
          background: #e5edf5 !important;
        }

        .commercial-card .text-slate-600 {
          color: #52657b !important;
        }

        .commercial-card .text-slate-500 {
          color: #64748b !important;
        }

        .commercial-card .text-cyan-700 {
          color: #087e9b !important;
        }

        .commercial-card .text-violet-700 {
          color: #7044a5 !important;
        }

        .commercial-card .text-amber-800 {
          color: #92400e !important;
        }

        .commercial-card .border-slate-200 {
          border-color: #dce7f2 !important;
        }

        #article h3 {
          color: #142c49 !important;
        }

        #article p {
          color: #43566d !important;
        }

        footer {
          background: #e8f0f8 !important;
          border-color: #d5e1ed !important;
        }
      `}</style>

      {/* HEADER */}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#f4f8fc]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <div className="text-lg font-bold tracking-wide">
              <span className="text-cyan-400">PIEZO</span>
              <span className="text-slate-900">-PICO</span>
            </div>

            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-600">
              Femtotechnology Sensors Inc.
            </div>
          </div>

          <nav className="hidden gap-5 text-sm text-slate-600 md:flex">
            <a href="#technology" className="hover:text-cyan-400">
              Technology
            </a>
            <a href="#laboratory" className="hover:text-cyan-400">
              Research Lab
            </a>
            <a href="#commercial" className="hover:text-cyan-400">
              Commercial
            </a>
            <a href="#article" className="hover:text-cyan-400">
              Research Article
            </a>
          </nav>

          <div className="rounded-full border border-cyan-500/30 px-3 py-1 text-xs text-cyan-700">
            Research Platform
          </div>
        </div>
      </header>

      {/* HERO */}

      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-cyan-700">
              BIOSENSING • MACHINE LEARNING • DATA ANALYTICS
            </div>

            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Advancing the Future of{" "}
              <span className="gradient-text">Intelligent Biosensing</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Exploring the intersection of advanced sensor technology,
              machine learning, signal analysis, and institutional research
              through an integrated biosensing platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#technology"
                className="rounded-lg bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Explore Technology
              </a>

              <a
                href="#article"
                className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-slate-900 hover:border-cyan-400"
              >
                Read Research Article
              </a>
            </div>
          </div>

          <div className="commercial-card p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-600">
                  Research Technology
                </div>
                <div className="mt-1 text-xl font-bold">
                  Intelligent Sensor Analytics
                </div>
              </div>

              <div className="rounded-xl bg-cyan-400/10 p-3 text-2xl text-cyan-700">
                ◈
              </div>
            </div>

            <div className="space-y-5">
              {[
                {
                  label: "Sensor Technology",
                  width: "90%",
                },
                {
                  label: "Signal Processing",
                  width: "82%",
                },
                {
                  label: "Machine Learning Research",
                  width: "75%",
                },
                {
                  label: "Institutional API Platform",
                  width: "65%",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="text-cyan-700">Research area</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                      style={{ width: item.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs uppercase tracking-widest text-slate-500">
                Platform vision
              </div>

              <div className="mt-2 text-sm leading-6 text-slate-600">
                Connecting biosensing research, computational intelligence,
                and institutional evaluation in one research environment.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN NAVIGATION */}

      <section className="mx-auto max-w-7xl px-5 pt-8">
        <div className="flex flex-wrap gap-3 border-b border-slate-200 pb-5">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`commercial-button text-sm ${
                activeTab === item.id ? "active" : "text-slate-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* OVERVIEW TAB */}

      {activeTab === "overview" && (
        <section className="mx-auto max-w-7xl px-5 py-10">
          <div className="mb-8">
            <div className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Platform Overview
            </div>

            <h2 className="mt-2 text-3xl font-bold">
              From sensor research to intelligent analytics
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              The platform brings together sensor development, computational
              research, machine-learning evaluation, and potential
              institutional API services.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: "◈",
                title: "Advanced Biosensing",
                description:
                  "Research into sensor-based measurements and signal characteristics for biosensing applications.",
              },
              {
                icon: "⌘",
                title: "Machine Learning",
                description:
                  "Computational approaches for classification, pattern recognition, and evaluation of biosensing data.",
              },
              {
                icon: "▣",
                title: "Institutional API",
                description:
                  "A proposed interface for providing research services and analytical capabilities to approved institutions.",
              },
            ].map((item) => (
              <div key={item.title} className="commercial-card p-6">
                <div className="mb-4 text-3xl text-cyan-400">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div id="technology" className="mt-16">
            <div className="mb-7">
              <div className="text-sm uppercase tracking-widest text-cyan-400">
                Innovation Pipeline
              </div>

              <h2 className="mt-2 text-3xl font-bold">
                Technology development roadmap
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              {milestones.map((milestone, index) => (
                <button
                  key={milestone.number}
                  onClick={() => setSelectedMilestone(index)}
                  className={`commercial-card p-5 text-left transition ${
                    selectedMilestone === index
                      ? "border-cyan-400"
                      : ""
                  }`}
                >
                  <div className="text-3xl font-extrabold text-cyan-400">
                    {milestone.number}
                  </div>

                  <div className="mt-5 text-lg font-bold">
                    {milestone.title}
                  </div>

                  <div className="mt-3 text-xs uppercase tracking-widest text-violet-700">
                    {milestone.status}
                  </div>

                  <div className="mt-5 text-xs text-cyan-700">
                    View milestone →
                  </div>
                </button>
              ))}
            </div>

            <div className="commercial-card mt-5 p-6">
              <div className="text-sm text-cyan-400">
                Selected development area
              </div>

              <h3 className="mt-2 text-xl font-bold">
                {milestones[selectedMilestone].title}
              </h3>

              <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                {milestones[selectedMilestone].description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* TECHNOLOGY TAB */}

      {activeTab === "models" && (
        <section className="mx-auto max-w-7xl px-5 py-12">
          <div className="text-sm uppercase tracking-widest text-cyan-400">
            Technology Explorer
          </div>

          <h2 className="mt-2 text-3xl font-bold">
            Biosensing and machine-learning research
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            The technology environment is designed to support the study of
            sensor measurements, signal processing, data classification,
            and computational evaluation.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <div className="commercial-card p-7">
              <div className="text-3xl text-cyan-400">◉</div>

              <h3 className="mt-4 text-xl font-bold">
                Sensor Measurement Research
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Investigating the relationship between sensor responses,
                measurement conditions, signal variations, and analytical
                features.
              </p>

              <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                Research focus: sensor response and signal characterization.
              </div>
            </div>

            <div className="commercial-card p-7">
              <div className="text-3xl text-violet-400">⌘</div>

              <h3 className="mt-4 text-xl font-bold">
                Machine-Learning Evaluation
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Studying supervised learning, model evaluation, classification
                consistency, data quality, and reproducibility.
              </p>

              <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                Research focus: model evaluation and analytical performance.
              </div>
            </div>
          </div>

          <div className="commercial-card mt-6 p-7">
            <h3 className="text-xl font-bold">
              Research evaluation principles
            </h3>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {[
                "Independent test datasets",
                "Reproducible experimental conditions",
                "Transparent performance reporting",
                "Signal-quality assessment",
                "Appropriate model validation",
                "Clear scientific limitations",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600"
                >
                  <span className="mr-2 text-cyan-400">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* API INTEGRATION TAB */}

      {activeTab === "integration" && (
        <section className="mx-auto max-w-7xl px-5 py-12">
          <div className="text-sm uppercase tracking-widest text-cyan-400">
            API Technology Explorer
          </div>

          <h2 className="mt-2 text-3xl font-bold">
            Connecting biosensing research through APIs
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            The commercial platform is intended to provide an interface
            between institutional users, biosensing datasets, analytical
            services, and machine-learning evaluation systems.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Authentication",
                description:
                  "Controlled access for authorized users and participating research institutions.",
              },
              {
                title: "Data Services",
                description:
                  "Structured exchange of sensor measurements and research datasets.",
              },
              {
                title: "ML Evaluation",
                description:
                  "Access to validated model evaluation services through defined API interfaces.",
              },
            ].map((item) => (
              <div key={item.title} className="commercial-card p-6">
                <h3 className="text-lg font-bold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="commercial-card mt-7 overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
              <div className="font-bold">API Integration Architecture</div>
              <div className="mt-1 text-xs text-slate-500">
                Proposed architecture — illustrative, not a live endpoint
              </div>
            </div>

            <div className="space-y-3 p-6 text-center">
              {[
                "Institutional Research User",
                "Secure Authentication Layer",
                "Biosensing Research API",
                "Signal Processing and Data Analytics",
                "Machine-Learning Evaluation Services",
                "Structured Research Results",
              ].map((item, index) => (
                <React.Fragment key={item}>
                  <div className="mx-auto max-w-lg rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-4 text-sm font-semibold text-cyan-800">
                    {item}
                  </div>

                  {index !== 5 && (
                    <div className="text-xl text-violet-400">↓</div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-5">
            <div className="font-bold text-amber-800">
              Live API connection not yet configured
            </div>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              This page currently presents the proposed API architecture.
              Actual API calls require verification of the backend endpoint,
              request and response schemas, and authentication requirements.
              No production API endpoints have been invented or assumed.
            </p>
          </div>
        </section>
      )}

      {/* INTERACTIVE LABORATORY */}

      <section
        id="laboratory"
        className="border-y border-slate-200 bg-[#edf4fb] py-16"
      >
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-8">
            <div className="text-sm uppercase tracking-widest text-cyan-400">
              Interactive Research Laboratory
            </div>

            <h2 className="mt-2 text-3xl font-bold">
              Sensor signal visualization
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              Explore illustrative signal patterns and basic descriptive
              statistics. This demonstration uses synthetic data, not actual
              sensor measurements.
            </p>
          </div>

          <div className="commercial-card p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">
                  Synthetic Signal Analysis
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Demonstration environment
                </p>
              </div>

              <div className="rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-800">
                NOT REAL SENSOR DATA
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {(Object.keys(signalDefinitions) as SignalType[]).map(
                (type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedSignal(type)}
                    className={`commercial-button text-sm ${
                      selectedSignal === type
                        ? "active"
                        : "text-slate-600"
                    }`}
                  >
                    {signalDefinitions[type].label}
                  </button>
                )
              )}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-[#f4f8fc] p-4">
              <div className="mb-3 text-sm text-slate-600">
                {signalDefinitions[selectedSignal].description}
              </div>

              <SignalChart values={signalValues} />
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {[
                {
                  label: "Mean",
                  value: mean.toFixed(4),
                },
                {
                  label: "Signal Range",
                  value: signalRange.toFixed(4),
                },
                {
                  label: "Net Change",
                  value: netChange.toFixed(4),
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="text-xs uppercase tracking-widest text-slate-500">
                    {item.label}
                  </div>

                  <div className="mt-2 text-2xl font-bold text-cyan-700">
                    {item.value}
                  </div>

                  <div className="mt-1 text-xs text-slate-500">
                    Illustrative units
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-6 text-amber-800">
              Scientific limitation: these generated values are only for
              demonstrating visualization and basic calculations. They
              cannot establish sensor performance, identify viruses, or
              demonstrate diagnostic accuracy.
            </div>
          </div>
        </div>
      </section>

      {/* COMMERCIAL SECTION */}

      <section
        id="commercial"
        className="mx-auto max-w-7xl px-5 py-16"
      >
        <div className="text-sm uppercase tracking-widest text-cyan-400">
          Commercial Research Platform
        </div>

        <h2 className="mt-2 text-3xl font-bold">
          Building an institutional biosensing ecosystem
        </h2>

        <p className="mt-4 max-w-3xl leading-7 text-slate-600">
          The proposed commercial direction is to make biosensing research
          and computational evaluation capabilities accessible through
          controlled digital services.
        </p>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          <div className="commercial-card p-7">
            <div className="text-sm font-semibold text-cyan-400">
              RESEARCH INSTITUTIONS
            </div>

            <h3 className="mt-3 text-2xl font-bold">
              Academic Research Access
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              A proposed institutional access model for researchers,
              academic laboratories, and approved evaluation personnel.
            </p>

            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li>✓ Research-oriented platform access</li>
              <li>✓ Machine-learning evaluation services</li>
              <li>✓ Data analytics capabilities</li>
              <li>✓ Institutional access management</li>
            </ul>
          </div>

          <div className="commercial-card p-7">
            <div className="text-sm font-semibold text-violet-400">
              COMMERCIAL DEVELOPMENT
            </div>

            <h3 className="mt-3 text-2xl font-bold">
              API-Based Research Services
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              A potential service model connecting software interfaces,
              sensor research, data analytics, and computational services.
            </p>

            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li>✓ API access models</li>
              <li>✓ Subscription-based service possibilities</li>
              <li>✓ Research and development collaboration</li>
              <li>✓ Future platform expansion</li>
            </ul>
          </div>
        </div>

        <div className="commercial-card mt-6 p-7">
          <h3 className="text-xl font-bold">
            Development and collaboration priorities
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div>
              <div className="text-2xl font-bold text-cyan-400">01</div>
              <div className="mt-2 font-semibold">
                Scientific Evaluation
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Establish reproducible research and evaluation protocols.
              </p>
            </div>

            <div>
              <div className="text-2xl font-bold text-cyan-400">02</div>
              <div className="mt-2 font-semibold">
                Institutional Collaboration
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Develop partnerships with academic and research institutions.
              </p>
            </div>

            <div>
              <div className="text-2xl font-bold text-cyan-400">03</div>
              <div className="mt-2 font-semibold">
                Commercial Readiness
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Progress toward secure, documented, and validated API services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCIENTIFIC ARTICLE */}

      <section
        id="article"
        className="border-t border-slate-200 bg-[#edf4fb] py-16"
      >
        <article className="mx-auto max-w-5xl px-5">
          <div className="text-sm uppercase tracking-widest text-cyan-400">
            Commercial Research Article
          </div>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">
            Advancing Intelligent Biosensing Through Sensor Technology,
            Machine Learning, and API-Driven Research
          </h2>

          <div className="mt-5 border-l-2 border-cyan-400 pl-5 text-sm leading-7 text-slate-600">
            Piezo-Pico to Femtotechnology Sensors Inc. <br />
            Research and Technology Development
          </div>

          <div className="mt-10 space-y-8 text-slate-600">
            <section>
              <h3 className="text-xl font-bold text-slate-900">
                Abstract
              </h3>

              <p className="mt-3 leading-8">
                Advances in biosensing, machine learning, and computational
                analytics are creating new opportunities for research into
                intelligent measurement systems. Piezo-Pico to
                Femtotechnology Sensors Inc. is developing a technology
                direction that brings together sensor research, signal
                analysis, machine-learning methods, and digital API services.
                The objective is to establish an integrated research
                environment in which sensor-related data can be investigated,
                computationally evaluated, and potentially made accessible
                to academic and institutional users through controlled
                software interfaces.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900">
                1. Introduction
              </h3>

              <p className="mt-3 leading-8">
                Biosensing research increasingly involves the integration of
                physical measurement technologies with computational
                intelligence. Sensor outputs can contain complex patterns
                requiring signal processing, feature extraction, statistical
                analysis, and machine-learning techniques. These methods
                provide a framework for investigating measurement behaviour
                and developing analytical approaches.
              </p>

              <p className="mt-3 leading-8">
                The integration of these capabilities into an API-based
                environment offers another opportunity: making research
                functionality accessible to approved users without requiring
                every institution to independently develop the complete
                computational infrastructure.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900">
                2. Sensor Technology and Signal Analysis
              </h3>

              <p className="mt-3 leading-8">
                Sensor technology provides the physical measurement
                foundation of a biosensing system. Research into sensor
                responses requires attention to measurement conditions,
                signal stability, noise, repeatability, and the relationship
                between measured signals and the physical or biological
                phenomena under investigation.
              </p>

              <p className="mt-3 leading-8">
                Signal processing and quantitative analytics can help
                characterize these measurements. However, a measured signal
                should not automatically be interpreted as evidence of a
                particular biological identity. Such conclusions require
                appropriate experimental validation and independent
                scientific evidence.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900">
                3. Machine Learning and Computational Evaluation
              </h3>

              <p className="mt-3 leading-8">
                Machine-learning approaches offer computational methods for
                identifying patterns in structured datasets. Classification
                models can be evaluated using controlled training and testing
                procedures, independent datasets, appropriate performance
                metrics, and reproducibility assessments.
              </p>

              <p className="mt-3 leading-8">
                In biosensing research, the quality of the underlying
                measurements and experimental design is particularly
                important. A model's classification output alone does not
                establish that a sensor can reliably identify a biological
                target. Scientific validation must consider the complete
                measurement and analytical process.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900">
                4. API-Based Institutional Research
              </h3>

              <p className="mt-3 leading-8">
                An API-driven platform can provide a structured means of
                connecting institutional users with research datasets,
                analytical functions, and machine-learning evaluation
                services. Potential capabilities include secure
                authentication, data submission, analytical processing,
                model evaluation, and structured result delivery.
              </p>

              <p className="mt-3 leading-8">
                The proposed commercial direction includes controlled
                institutional access and potential subscription-based
                services. The implementation of these services will require
                documented interfaces, security controls, appropriate
                validation, and operational testing.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900">
                5. Commercial and Academic Opportunities
              </h3>

              <p className="mt-3 leading-8">
                The combination of sensor research and computational
                services creates opportunities for collaboration between
                technology developers, academic institutions, research
                laboratories, and data-science teams.
              </p>

              <p className="mt-3 leading-8">
                Potential areas of development include research-oriented
                machine-learning evaluation, sensor data analytics,
                institutional API integration, and future exploration of
                portable biosensing applications. These represent
                development opportunities rather than claims of established
                clinical or commercial performance.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900">
                6. Conclusion
              </h3>

              <p className="mt-3 leading-8">
                Intelligent biosensing represents an interdisciplinary
                research direction involving physical sensor technology,
                signal processing, machine learning, and digital
                infrastructure. By developing these components within an
                integrated research environment, Piezo-Pico to
                Femtotechnology Sensors Inc. aims to advance its technology
                development and explore opportunities for academic
                collaboration and future commercial services.
              </p>
            </section>
          </div>

          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6">
            <div className="font-bold text-cyan-700">
              Scientific and commercial disclosure
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              This article describes a technology-development and research
              direction. It does not establish clinical validation,
              regulatory approval, diagnostic accuracy, or independently
              verified commercial performance. Any specific performance
              claims must be supported by documented experimental results
              and appropriate independent validation.
            </p>
          </div>
        </article>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-slate-200 bg-[#e8f0f8]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-5 py-9 md:flex-row md:items-center">
          <div>
            <div className="font-bold text-slate-900">
              PIEZO-PICO TO FEMTOTECHNOLOGY SENSORS INC.
            </div>

            <div className="mt-2 text-xs text-slate-500">
              Biosensing • Machine Learning • Research Analytics
            </div>
          </div>

          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} Piezo-Pico to Femtotechnology
            Sensors Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
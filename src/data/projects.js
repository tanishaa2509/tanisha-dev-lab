// Structured data for the three featured projects.
// Rule: no invented metrics. Anything unknown is a visible "TODO" string.
// Every project starts with the same 4-line `spec` so recruiters can scan.

export const projects = [
  {
    id: "threatshield",
    index: "01",
    name: "ThreatShield",
    kind: "Cybersecurity backend",
    tagline: "A layered backend that inspects traffic before it reaches your data.",
    status: { label: "Built", tone: "ok" }, // TODO: confirm (Built / Deployed / In progress)

    spec: {
      problem: "TODO: one line on the threat or attack surface it defends against.",
      role: "TODO: what you personally designed and built.",
      stack: ["TODO", "TODO", "TODO"], // e.g. language, framework, datastore
      outcome: "TODO: a factual outcome: what works, what was demonstrated.",
    },

    // Drives the exploded-view layers in the 3D instrument (top → bottom)
    layers: [
      { id: "ingress", label: "Ingress", note: "Requests enter and are normalised." },
      { id: "checks", label: "Checks", note: "Validation and threat rules run here." },
      { id: "storage", label: "Storage / caching", note: "Persistence and cache behind the checks." },
      { id: "deployment", label: "Deployment topology", note: "How the services are deployed and connected." },
    ],

    links: { repo: "", demo: "" }, // TODO
  },

  {
    id: "deltaview",
    index: "02",
    name: "DeltaView",
    kind: "Satellite / GIS change detection",
    tagline: "A dashboard that compares satellite imagery over time and flags what changed.",
    status: { label: "Internship project", tone: "ok" },

    spec: {
      problem: "TODO: what needed to be detected or monitored, and why it was hard by hand.",
      role: "TODO: your part of the build during the ISRO RRSC-North internship.",
      stack: ["TODO", "TODO", "TODO"],
      outcome: "TODO: what the dashboard lets a user do. Keep it factual, no invented numbers.",
    },

    context: {
      organisation: "ISRO RRSC-North",
      period: "Aug–Oct 2026",
    },

    // Drives the pipeline-flow diagram (edit to match what you actually built)
    pipeline: [
      { id: "ingest", label: "Imagery in", note: "Two acquisition dates of the same area." },
      { id: "prepare", label: "Prepare", note: "Align and normalise the scenes." },
      { id: "detect", label: "Detect change", note: "Compare and mark differences." },
      { id: "review", label: "Review", note: "Before/after view with flagged regions." },
    ],

    // Placeholders for the before/after slider (step 5)
    comparison: { before: "", after: "", alt: "TODO: describe the area shown" },

    links: { repo: "", demo: "" },
  },

  {
    id: "safeher",
    index: "03",
    name: "Safeher",
    kind: "Women safety prototype",
    tagline: "A women safety-focused prototype.",
    status: { label: "Prototype", tone: "proto" },

    spec: {
      problem: "TODO: Helping users make more informed travel safety decisions.",
      role: "TODO: what you designed or implemented.",
      stack: ["TODO", "TODO", "TODO"],
      outcome: "Prototype: Women safety prototype exploring journey monitoring, route awareness and emergency assistance.",
    },

    modules: [
      { id: "safety-score", label: "Smart Safety Score", note: "Personalized safety analysis using travel history and local safety data." },
      { id: "safe-route", label: "Safe Route Intelligence", note: "Explore route recommendations designed to avoid incident-prone zones." },
      { id: "emergency-sos", label: "Emergency SOS", note: "One-tap emergency alert with live location sharing." },
    ],

    // Honest "what's next" list, shown on the prototype-log panel
    nextSteps: [
      "TODO: next step 1",
      "TODO: next step 2",
      "TODO: next step 3",
    ],

    links: { repo: "", demo: "" },
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);

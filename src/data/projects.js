// Single source of truth for the 3 projects. The 3D instrument AND the panels read this.
// Rule: nothing here may claim more than is built.
//   - ThreatShield / DeltaView facts come from the owner's own project notes.
//   - SafeHer facts were checked against the SafeHer source code (not just its README).
// Lines marked CONFIRM are wording for things the owner didn't specify: edit to match.

export const projects = [
  {
    id: "threatshield",
    index: "01",
    name: "ThreatShield",
    kind: "Cybersecurity / Backend Engineering",
    tagline:
      "Security-focused backend foundation for monitoring, analyzing, and responding to suspicious authentication activity.",
    status: { label: "Phase 1 · 297 tests passing", tone: "ok" },
    description:
      "An actively developed cybersecurity backend. Phase 1 hardens authentication. The long-term goal is to ingest security logs, normalise events, identify suspicious patterns and expose findings through APIs.",
    spec: {
      problem:
        "Suspicious authentication activity has to be tracked, limited and answered, starting from a hardened auth backend.",
      role: "Backend design and implementation.", // CONFIRM
      outcome:
        "Phase 1 auth and security hardening is implemented. Detection and monitoring are planned, not built.",
    },
    verification: "Phase 1 recorded 297 passing Pytest tests and a clean Ruff check.",
    stack: [
      "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic",
      "Redis", "Pytest", "Ruff", "Docker Compose",
    ],

    // Implemented Phase 1 only. Drives the 3D exploded view AND the panel diagram (top → bottom).
    // These are conceptual groupings of the implemented features, not a request-order claim.
    layers: [
      {
        id: "guards",
        label: "Request guards",
        note: "Origin checks, CORS and rate limiting around the auth endpoints.",
        items: [
          "Trusted-Origin validation for refresh and logout",
          "Configurable CORS",
          "Redis-backed auth rate limiting",
          "HMAC-SHA256 protection for rate-limit identifiers",
        ],
      },
      {
        id: "auth",
        label: "Authentication",
        note: "Credentials, tokens and sessions.",
        items: [
          "JWT authentication",
          "Argon2 password hashing",
          "Refresh-token rotation",
          "Session-aware authentication",
          "Logout and secure refresh-token cookies",
        ],
      },
      {
        id: "access",
        label: "Access control",
        note: "Who may do what, and what happens after failed logins.",
        items: [
          "Role-Based Access Control (RBAC)",
          "Failed-login tracking",
          "Account lockout",
          "Administrative account unlock",
        ],
      },
      {
        id: "data",
        label: "Data & services",
        note: "The backend foundation and its stores.",
        items: [
          "FastAPI backend foundation",
          "PostgreSQL via SQLAlchemy",
          "Alembic database migrations",
          "Redis for rate-limit state",
        ],
      },
    ],

    // Future work. Never rendered as live.
    planned: [
      "Persistent audit logging",
      "Security log ingestion",
      "Detection engine",
      "OpenSSH Loghub dataset adapter",
      "Historical dataset replay and evaluation",
      "Background processing",
      "Live alerts",
      "Monitoring dashboard",
    ],

    links: { repo: "https://github.com/tanishaa2509/ThreatShield.git", demo: "" },
  },

  {
    id: "deltaview",
    index: "02",
    name: "DeltaView",
    kind: "Geospatial Engineering / GIS / Frontend Development",
    tagline: "Geospatial change-detection dashboard for satellite imagery analysis.",
    status: { label: "ISRO RRSC-North · Aug–Oct 2026", tone: "ok" },
    context: { organisation: "ISRO RRSC-North", period: "Aug–Oct 2026", label: "Internship project" },
    limitation:
      "Frontend implementation running on mock data. No backend detection engine is connected, so no real satellite processing happens.",
    description:
      "A React dashboard for working with bi-temporal satellite imagery: configure inputs, manage processing jobs, compare pre-event and post-event scenes, and inspect change-detection results on a GIS map.",
    spec: {
      problem:
        "Analysts need to compare pre-event and post-event satellite scenes and inspect what changed on a map.",
      role: "Built the React dashboard during the ISRO RRSC-North internship.", // CONFIRM
      outcome:
        "Working frontend: swipe comparison, layer controls and job management. Results come from mock data.",
    },
    stack: [
      "React", "Vite", "Leaflet", "React Leaflet", "React Context",
      "Custom hooks", "JavaScript", "CSS", "LocalStorage",
    ],
    features: [
      "Dual input modes: scene-directory selection UI and local image upload",
      "Pre-event and post-event comparison with an interactive Leaflet swipe divider",
      "Map layer controls, village boundary and detection overlay visualisation",
      "GIS toolbar: zoom, fit-to-AOI, fullscreen and swipe controls",
      "Job submission and management (search, inspect, delete, reset) saved in LocalStorage",
      "Results readout interface",
    ],

    // Frontend workflow (NOT a detection pipeline). Drives the 3D exploded view and the panel stepper.
    pipeline: [
      { id: "inputs", label: "Inputs", note: "Scene-directory selection UI or local image upload." },
      { id: "compare", label: "Compare", note: "Pre-event and post-event scenes with a Leaflet swipe divider." },
      { id: "layers", label: "Layers & overlays", note: "Map layer controls, village boundaries and detection overlays." },
      { id: "jobs", label: "Jobs & results", note: "Job management kept in LocalStorage; results readout uses mock data." },
    ],
    resultFields: ["Area change", "Confidence", "Object count", "Processing time"],

    links: { repo: "https://github.com/tanishaa2509/Satlens-dashboard.git", demo: "" }, // hidden until a real URL is added
  },

  {
    id: "safeher",
    index: "03",
    name: "SafeHer",
    kind: "Personal Safety / Frontend Product Development",
    tagline: "Next-Generation Personal Safety Intelligence Platform.",
    status: { label: "Frontend Prototype", tone: "proto" },
    limitation:
      "A frontend prototype with sample data. Backend services, live location, real-time alerts and AI scoring are not part of it.",
    description:
      "A personal safety web app prototype exploring safety awareness, map-based information, journey planning and emergency-support screens.",
    spec: {
      problem:
        "Helping users make more informed travel safety decisions: awareness, routes and emergency support in one app.",
      role: "Frontend design and development.", // CONFIRM
      outcome:
        "A routed React prototype with dashboard, map, route planner and contact screens, all on sample data.",
    },
    stack: [
      "React 19", "Vite 8", "React Router DOM 7", "Leaflet",
      "React Leaflet", "Framer Motion", "React Icons", "CSS Modules",
    ],

    // The six documented modules, each checked against the SafeHer source.
    // state: "ui"      = a screen or control exists, on sample data
    //        "unbuilt" = documented, but nothing found in the source
    modules: [
      { id: "score", label: "Smart Safety Score", state: "ui", note: "A safety score card showing a fixed sample value. There is no scoring logic yet." },
      { id: "route", label: "Safe Route Intelligence", state: "ui", note: "A Leaflet route map with a hard-coded sample route and markers. There is no routing engine." },
      { id: "sos", label: "Emergency SOS", state: "ui", note: "A hold-to-activate SOS control with a progress animation. It does not send location or contact anyone." },
      { id: "alerts", label: "Community Alerts", state: "ui", note: "A notifications feed with filters, plus an incident report form with a simulated submit. Sample data only." },
      { id: "guardian", label: "Guardian Tracking", state: "ui", note: "Emergency contacts and sharing-settings screens on local UI state. There is no live tracking." },
      { id: "heatmap", label: "Safety Heatmaps", state: "unbuilt", note: "Described in the README and landing page. No heatmap layer exists in the source yet." },
    ],
    views: [
      "Landing", "Auth", "Dashboard", "Community Map", "Incident Reporting",
      "Route Planner", "Emergency Contacts", "Notifications", "Profile & Settings",
    ],

    links: { repo: "https://github.com/tanishaa2509/SafeHer.git", demo: "" },
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);

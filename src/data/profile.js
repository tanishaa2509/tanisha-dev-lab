// Identity, navigation and hero copy. Edit freely: no component hard-codes these.

export const profile = {
  name: "Tanisha Aamga", // TODO
  role: "Software Engineer", // TODO: e.g. "Backend & Systems Engineer"

  credential: "ISRO RRSC-North · Internship · Aug–Oct 2026",

  headline: "Backend systems you can inspect.",
  valueProp:
    "I build backend, security and geospatial systems, and document their architecture so the engineering decisions are easy to read, test and trust.",

  // Three-row summary shown under the value proposition
  heroSpec: [
    { label: "Focus", value: "Backend, security and geospatial systems" },
    {
      label: "Projects",
      value: "ThreatShield · DeltaView · SafeHer (prototype)",
    },
    { label: "Context", value: "ISRO RRSC-North internship, Aug–Oct 2026" },
  ],

  links: {
    github: "https://github.com/tanishaa2509", // TODO
    linkedin: "https://in.linkedin.com/in/tanisha-aamga-645642290", // TODO
    email: "tanishaaamga@gmail.com", // TODO
    resume: "/resume.pdf", // put the file in /public
  },
};

// `index` renders as the "01 / 02 / 03" prefix; omit it for plain links.
export const navLinks = [
  { id: "threatshield", index: "01", label: "ThreatShield", href: "#threatshield" },
  { id: "deltaview", index: "02", label: "DeltaView", href: "#deltaview" },
  { id: "safeher", index: "03", label: "SafeHer", href: "#safeher" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

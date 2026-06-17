// Single source of truth for event specifics.
// Replace the {{...}} placeholders when details are confirmed.
// Set `kickoffISO` to a real ISO datetime to activate the hero countdown
// (leave it as "" to keep the countdown dormant / show "TBA").
export const EVENT = {
  org: "Dimenso",
  role: "Robotics Engineer Intern",
  kind: "Hackathon",
  mission:
    "Turn egocentric lab recordings from Dimenso smart glasses into robot-executable behavior for a Unitree humanoid — in simulation.",

  // --- Event specifics ---
  kickoffISO: "2026-06-17T13:00:00-04:00", // Jun 17, 1:00 PM EDT — drives the hero countdown
  kickoffLabel: "Jun 17, 2026 · 1:00–6:00 PM EDT",
  location: "Dimenso AI HQ — 245 First Street, Cambridge, MA",
  deadlineLabel: "5:30 PM · Jun 17",

  // --- Format facts (from the brief) ---
  format: [
    "Solo",
    "~4h 30m build + 30 min presentations",
    "CPU / laptop only",
    "Pick ONE task — go deep",
  ],

  // --- Dataset downloads ---
  // Host these on S3/CloudFront (or Drive/HF) and paste the URLs below.
  // While a URL is still a "{{...}}" placeholder, the site shows "Released at kickoff".
  dataset: {
    name: "mentra-pull",
    totalSize: "~1.7 GB",
    readmeUrl: "{{DATA_README_URL}}",
    fullUrl: "{{DATASET_FULL_URL}}",
    // SharePoint share links with &download=1 appended → direct download (not the SP viewer).
    tasks: [
      { tag: "task_01", name: "Sample weighing",          size: "458 MB", recordings: 6, url: "https://atobmobility822-my.sharepoint.com/:u:/g/personal/joao_dimenso_ai/IQCzPi5dbXAqRJ-ddduK5x7-Aa4HlacL9Kb1CMC4aS2LJlc?e=Pws5A7&download=1" },
      { tag: "task_02", name: "Well-plate movement",      size: "489 MB", recordings: 7, url: "https://atobmobility822-my.sharepoint.com/:u:/g/personal/joao_dimenso_ai/IQCzIPVpMBovTJQ7lb7W48ZGAfw9XtsC5DyRmAlWidykEBM?e=GeUw3o&download=1" },
      { tag: "task_03", name: "Pipetting (micropipette)", size: "363 MB", recordings: 6, url: "https://atobmobility822-my.sharepoint.com/:u:/g/personal/joao_dimenso_ai/IQCJb5Mzo3tATpdXbHcb0wQCAWY6Z-w3c8w0mCyvATyac1E?e=ggJOLI&download=1" },
      { tag: "task_04", name: "Pasteur-pipette transfer", size: "333 MB", recordings: 4, url: "https://atobmobility822-my.sharepoint.com/:u:/g/personal/joao_dimenso_ai/IQCG_k0Qmvi6TZkG8k0teAMgAQMktCGQVHzcutGriChad88?e=jBVUL3&download=1" },
    ],
  },
} as const;

export const wages = [
  { year: 2022, value: 103500 },
  { year: 2023, value: 108020 },
  { year: 2024, value: 112590 },
  { year: 2025, value: 120230 },
];

export const categories = {
  engineering: { label: "Engineering", color: "#8B3DFF", ink: "#fff" },
  data: { label: "Data science", color: "#7CFF5B", ink: "#10100e" },
  analytics: { label: "Analytics", color: "#FFB800", ink: "#10100e" },
  markets: { label: "Markets", color: "#FF5A1F", ink: "#10100e" },
  statistics: { label: "Statistics", color: "#57575F", ink: "#fff" },
};

export const metrics = [
  { key: "salary", label: "Median salary", note: "Highest shown · May 2025" },
  { key: "current", label: "Current employment", note: "2025 baseline" },
  { key: "future", label: "Future employment", note: "2035 projection" },
  { key: "openings", label: "Annual openings", note: "2025–35 average" },
] as const;

export const occupations = [
  { name: "Data Scientists", short: "Data science", code: "DS", group: "data", current: 275600, future: 371000, openings: 24800, salary: wages[3].value, growth: 34.6 },
  { name: "Software Developers", short: "Software development", code: "DEV", group: "engineering", current: 1717800, future: 1892600, openings: 95300, salary: 135980, growth: 10.2 },
  { name: "Operations Research Analysts", short: "Operations research", code: "OR", group: "analytics", current: 113100, future: 126600, openings: 7500, salary: 88940, growth: 11.9 },
  { name: "Computer & Information Research Scientists", short: "Computing research", code: "CIS", group: "engineering", current: 38600, future: 47000, openings: 2900, salary: 140300, growth: 21.8 },
  { name: "Statisticians", short: "Statistics", code: "STAT", group: "statistics", current: 31300, future: 34700, openings: 1900, salary: 105650, growth: 11.0 },
  { name: "Database Architects", short: "Database architecture", code: "DB", group: "data", current: 69500, future: 76000, openings: 3900, salary: 139500, growth: 9.4 },
  { name: "Information Security Analysts", short: "Security analysis", code: "SEC", group: "analytics", current: 192900, future: 233400, openings: 14100, salary: 129180, growth: 21.0 },
  { name: "Computer Systems Analysts", short: "Systems analysis", code: "SYS", group: "analytics", current: 544400, future: 587200, openings: 32900, salary: 105850, growth: 7.9 },
] as const;

export const projection = { baseline: 2025, end: 2035, baseIndex: 100 };

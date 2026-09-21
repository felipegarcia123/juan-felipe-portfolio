// Professional experience is kept separate from portfolio projects.
// `logo` stays undefined until an official asset is supplied with permission to use it.
// Place it in public/experience/ and set its real pixel dimensions. Never recreate a logo.
export type ExperienceLogo = {
  src: `/experience/${string}`;
  width: number;
  height: number;
};

export type Experience = {
  company: string;
  sector: string;
  role: string;
  start: { label: string; dateTime: string };
  end: { label: string; dateTime: string };
  description: string;
  metrics: { value: string; unit: string; label: string[] }[];
  focus: { title: string; description: string };
  logo?: ExperienceLogo;
};

export const experience: Experience[] = [
  {
    company: "Azteca Comunicaciones",
    sector: "Telecommunications / Operations",
    role: "NOC Analyst Intern",
    start: { label: "Jan 2026", dateTime: "2026-01" },
    end: { label: "Jul 2026", dateTime: "2026-07" },
    description: "I automated inventory processes and built an application for management, monitoring and statistical analysis of fiber infrastructure operations.",
    metrics: [
      { value: "≈35", unit: "%", label: ["reduction in inventory", "management time"] },
      { value: "900", unit: "+", label: ["municipalities supported"] },
    ],
    focus: { title: "Operations Analytics", description: "Management, monitoring and statistical analysis" },
  },
];

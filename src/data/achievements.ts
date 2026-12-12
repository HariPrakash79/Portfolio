// Single source of truth for wins and awards.
// To add a new one, put it at the TOP of this list (newest first).
// - The About section shows the first entry as "most recent achievement".
// - The Achievements section shows every entry without `featured: true` as a compact card
//   (the featured one already has its own detailed card).

export type Achievement = {
  id: string;
  title: string; // project / submission name
  award: string; // e.g. "1st Place"
  event: string; // competition name
  date: string; // e.g. "Dec 2026"
  summary: string; // one sentence on what you built
  link?: string; // LinkedIn post, Devpost, article…
  codeUrl?: string;
  featured?: boolean;
};

export const achievements: Achievement[] = [
  {
    id: "fleetguard",
    title: "FleetGuard",
    award: "1st Place",
    event: "Niobium × Redapt Encrypted Compute Hackathon",
    date: "Dec 2026",
    summary:
      "an encrypted predictive-maintenance system that scores 32,768 warehouse robots in ~3 s using fully homomorphic encryption on FPGA hardware, without the vendor ever seeing the fleet's data",
    link: "https://www.linkedin.com/posts/hariprakashkarthikeyan_fhe-privacytech-machinelearning-ugcPost-7537234753431801856-pJJv/",
    codeUrl: "https://github.com/alwin-eldhose/niobium-hackathon-app",
    featured: true,
  },
];

import { Trophy, Github, Linkedin, Lock, Cpu, ShieldCheck, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";
import { achievements } from "@/data/achievements";

const stats = [
  { value: "32,768", label: "robots scored in ~3 s" },
  { value: "~32,000×", label: "lower per-robot cost (3.1 s → 0.097 ms)" },
  { value: "~1e-7", label: "parity with plaintext, every decision identical" },
  { value: "42 MB", label: "uploaded per job, no rotation keys" },
];

const flow = [
  {
    icon: Lock,
    title: "Operator",
    text: "Encrypts the robot telemetry and keeps the only key.",
  },
  {
    icon: Cpu,
    title: "AI Vendor",
    text: "Runs the failure model on ciphertext and never sees a reading or a score.",
  },
  {
    icon: ShieldCheck,
    title: "Insurer",
    text: "Receives one fleet-level risk index and nothing per robot.",
  },
];

const stack = ["Python", "scikit-learn", "OpenFHE (CKKS)", "C++", "Streamlit", "Niobium Fog FPGA"];

export function Achievements() {
  const { ref, isInView } = useInView({ threshold: 0.15 });
  const otherWins = achievements.filter((a) => !a.featured);

  return (
    <section id="achievements" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-14 ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            Achievements
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 mb-4">
            Awards & <span className="text-primary">Wins</span>
          </h2>
        </div>

        <div
          className={`max-w-5xl mx-auto bg-card rounded-2xl border border-primary/40 box-glow-sm overflow-hidden ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          <div className="p-8 md:p-10 space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start gap-5">
              <div className="p-4 rounded-xl bg-primary/15 text-primary shrink-0 self-start">
                <Trophy size={32} />
              </div>
              <div className="space-y-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs font-mono text-primary uppercase tracking-wider">
                  1st Place · Niobium × Redapt Encrypted Compute Hackathon · Seattle, Dec 2026
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-bold">
                  FleetGuard: Encrypted Predictive Maintenance for Robot Fleets
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  An AI vendor predicts which warehouse robots will fail without ever
                  seeing the fleet's data, using fully homomorphic encryption on
                  Niobium's Fog FPGA.
                </p>
              </div>
            </div>

            {/* Problem */}
            <p className="text-muted-foreground leading-relaxed">
              <span className="text-foreground font-medium">The problem: </span>
              Robot telemetry is valuable for predictive maintenance, but it also
              reveals throughput, bottlenecks and failure rates. Operators won't share
              it with outside vendors or insurers, so the fleets that need predictive
              maintenance most never get it.
            </p>

            {/* Flow */}
            <div className="grid md:grid-cols-3 gap-4">
              {flow.map((step) => (
                <div
                  key={step.title}
                  className="p-5 rounded-xl bg-secondary/60 border border-border"
                >
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <step.icon size={18} />
                    <span className="font-display font-semibold text-foreground">
                      {step.title}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div>
              <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-4">
                Results (real Fog runs)
              </h4>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="p-4 rounded-xl border border-border bg-background/40">
                    <p className="text-2xl font-display font-bold text-primary">{s.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Role */}
            <p className="text-muted-foreground leading-relaxed">
              <span className="text-foreground font-medium">My role: </span>
              Built the telemetry simulator and the degree-2 logistic risk model,
              designed so the circuit stays shallow under encryption (depth 2,
              standardized inputs, sigmoid and thresholds after decryption).
              Co-designed the system architecture and the privacy model.
            </p>

            {/* Stack + links */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex flex-wrap gap-2">
                {stack.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-secondary rounded-md text-sm font-mono text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-3 shrink-0">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="border-primary/50 text-primary hover:bg-primary/10 gap-2"
                >
                  <a
                    href="https://github.com/alwin-eldhose/niobium-hackathon-app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                >
                  <a
                    href="https://www.linkedin.com/posts/hariprakashkarthikeyan_fhe-privacytech-machinelearning-ugcPost-7537234753431801856-pJJv/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin size={16} />
                    LinkedIn Post
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* More wins (auto-renders from src/data/achievements.ts) */}
        {otherWins.length > 0 && (
          <div className="max-w-5xl mx-auto mt-8 grid md:grid-cols-2 gap-6">
            {otherWins.map((win, index) => (
              <div
                key={win.id}
                className={`p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:box-glow-sm ${
                  isInView ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Trophy size={18} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold">{win.title}</h3>
                    <p className="text-xs font-mono text-primary">
                      {win.award} · {win.date}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{win.event}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {win.summary.charAt(0).toUpperCase() + win.summary.slice(1)}.
                </p>
                {(win.link || win.codeUrl) && (
                  <div className="flex gap-3 pt-4">
                    {win.codeUrl && (
                      <Button asChild size="sm" variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 gap-2">
                        <a href={win.codeUrl} target="_blank" rel="noopener noreferrer">
                          <Github size={16} />
                          Code
                        </a>
                      </Button>
                    )}
                    {win.link && (
                      <Button asChild size="sm" variant="outline" className="border-border text-muted-foreground hover:bg-secondary gap-2">
                        <a href={win.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={16} />
                          Details
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

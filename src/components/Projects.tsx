import { ExternalLink, Github, TrendingUp, Twitter, CarTaxiFront, Music, Bolt, LineChart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";
import mmmReport from "@/assets/report_capstone.pdf";
import twitterReport from "@/assets/Final_Report_DSS.pdf";
import taxiReport from "@/assets/report_nsa.pdf";

const projects = [
  {
    id: 0,
    title: "FleetGuard: Encrypted Predictive Maintenance (1st Place, Hackathon)",
    domain: "Privacy-Preserving ML · Encrypted Compute",
    icon: ShieldCheck,
    description:
      "Won 1st place at the Niobium × Redapt Encrypted Compute Hackathon (Dec 2026). An AI vendor predicts which warehouse robots will fail without ever seeing the fleet's data, using fully homomorphic encryption (CKKS) on Niobium's Fog FPGA.",
    impact: [
      "Scored 32,768 robots in ~3 s on real Fog runs, cutting per-robot cost from 3.1 s to 0.097 ms (~32,000×)",
      "Encrypted results matched the plaintext model to ~1e-7, with every decision identical",
      "Built the telemetry simulator and a depth-2 logistic risk model that stays shallow under encryption",
    ],
    technologies: ["Python", "scikit-learn", "OpenFHE (CKKS)", "C++", "Streamlit", "Niobium Fog"],
    codeUrl: "https://github.com/alwin-eldhose/niobium-hackathon-app",
    detailsUrl: "https://www.linkedin.com/posts/hariprakashkarthikeyan_fhe-privacytech-machinelearning-ugcPost-7537234753431801856-pJJv/",
  },
  {
    id: 1,
    title: "Real-Time Music Data Platform & LLM Assistant",
    domain: "Event-Driven Systems & LLM Applications",
    icon: Music,
    description:
      "A scalable event-driven platform on AWS that processes 500K+ user listening events (~10GB) through Kafka into PostgreSQL. A SQL-grounded LLM assistant on top serves personalized music recommendations.",
    impact: [
      "Idempotent Kafka consumers guarantee duplicate-free processing under retries and replays",
      "Partitioned S3 prefixes decouple storage from compute for efficient queries",
      "LangChain + pgvector assistant combines vector retrieval with relational queries at sub-2s end-to-end latency",
    ],
    technologies: ["Python", "AWS S3", "Kafka", "PostgreSQL", "pgvector", "LangChain", "OpenAI", "Docker"],
    codeUrl: "https://github.com/HariPrakash79/spotify-realtime-music-assistant",
    detailsUrl: "https://github.com/HariPrakash79/spotify-realtime-music-assistant",
  },
  {
    id: 2,
    title: "Real-Time Stock Market Data Pipeline",
    domain: "Streaming Data Engineering",
    icon: LineChart,
    description:
      "A containerized streaming ELT pipeline that moves live Finnhub API quotes through Kafka into Snowflake, with bronze/silver/gold dbt layers feeding a live Power BI dashboard.",
    impact: [
      "Kafka producers stream live market quotes from the Finnhub API",
      "Airflow DAGs orchestrate loads into Snowflake on a 1-minute schedule",
      "Medallion-style dbt models (bronze → silver → gold) power a live Power BI dashboard",
    ],
    technologies: ["Kafka", "Snowflake", "dbt", "Airflow", "Docker", "Power BI"],
    codeUrl: "https://github.com/HariPrakash79/real_time_stocks",
    detailsUrl: "https://github.com/HariPrakash79/real_time_stocks",
  },
  {
    id: 3,
    title: "Hierarchical Bayesian Media Mix Modeling (MMM)",
    domain: "Marketing Analytics",
    icon: TrendingUp,
    description:
      "Built a hierarchical Bayesian Media Mix Model in PyMC to estimate channel-level effectiveness across ~170 U.S. DMAs, capturing geographic heterogeneity and uncertainty for ROI and scenario analysis.",
    impact: [
      "Integrated weekly sales + multi-channel spend with contextual DMA-level features for geo-level inference",
      "Modeled carryover and diminishing returns via adstock and saturation (Hill-type) transformations",
      "Validated performance using rolling time-based splits and produced interpretable channel contribution estimates",
    ],
    technologies: ["Python", "PyMC", "Pandas", "NumPy", "SQL"],
    codeUrl: "https://github.com/HariPrakash79",
    detailsUrl: mmmReport,
  },
  {
    id: 4,
    title: "Solder Joint Defect Detection",
    domain: "Computer Vision & Manufacturing AI",
    icon: Bolt,
    description:
      "Fine-tuned MobileNetV2 and EfficientNetV2 CNNs via transfer learning to classify solder joint defects from X-ray images, turning void-rate measurements into defect labels for automated inspection.",
    impact: [
      "Panel-level train/val/test splits prevent data leakage between related images",
      "A/B threshold testing on held-out panels reached ~0.95 defect recall",
      "Streamlit single-image inference demo with configurable thresholds and a path to FastAPI serving",
    ],
    technologies: ["Python", "TensorFlow", "MobileNetV2", "EfficientNetV2", "Transfer Learning", "Streamlit"],
    codeUrl: "https://github.com/HariPrakash79/solder-joint-quality-prediction",
    detailsUrl: "https://github.com/HariPrakash79/solder-joint-quality-prediction",
  },
  {
    id: 5,
    title: "Streaming Twitter Sentiment Analysis",
    domain: "Real-Time Data Processing",
    icon: Twitter,
    description:
      "Built a Spark Structured Streaming pipeline in Databricks using the Medallion Architecture (Bronze–Silver–Gold) to process and analyze tweet sentiment data in real time.",
    impact: [
      "Designed an end-to-end streaming ETL pipeline using Delta Lake",
      "Implemented stream monitoring, cleanup, and operational controls",
      "Produced analytics-ready Gold tables for downstream consumption",
    ],
    technologies: ["Python", "PySpark", "Databricks", "Delta Lake"],
    codeUrl: "https://github.com/HariPrakash79/Twitter_sentiment_analysis",
    detailsUrl: twitterReport,
  },
  {
    id: 6,
    title: "Uber & NYC Taxi Network Analysis",
    domain: "Urban Mobility & Network Science",
    icon: CarTaxiFront,
    description:
      "Analyzed large-scale NYC taxi and ride-hailing data using network science to uncover mobility patterns, demand hubs, and structural inefficiencies in urban transportation.",
    impact: [
      "Modeled spatiotemporal ride data as transportation networks",
      "Identified high-traffic hubs and congestion-prone regions",
      "Extracted interpretable network metrics for urban mobility insights",
    ],
    technologies: ["Python", "Pandas", "NetworkX", "NumPy", "Geospatial Analysis"],
    codeUrl: "https://github.com/HariPrakash79/Uber_Taxi_Network_Analysis",
    detailsUrl: taxiReport,
  },
];

export function Projects() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-gradient-radial from-primary/5 to-transparent -translate-y-1/2 opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground">
            A selection of projects spanning LLM applications, streaming data
            platforms, Bayesian modeling, and computer vision.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {[...projects].sort((a, b) => a.id - b.id).map((project, index) => (
            <div
              key={project.id}
              className={`group relative bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-500 hover:box-glow-sm ${
                isInView ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Gradient accent */}
              <div
              />

              <div className="p-8 md:p-10">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Left: Main Content */}
                  <div className="flex-1 space-y-6">
                    {/* Header */}
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                        <project.icon size={28} />
                      </div>
                      <div className="space-y-2">
                        <span className="text-xs font-mono text-primary uppercase tracking-wider">
                          {project.domain}
                        </span>
                        <h3 className="text-xl md:text-2xl font-display font-bold group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-secondary rounded-md text-sm font-mono text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Impact */}
                  <div className="lg:w-80 space-y-4">
                    <h4 className="text-sm font-mono text-primary uppercase tracking-wider">
                      Key Impact
                    </h4>
                    <ul className="space-y-3 text-left">
                      {project.impact.map((item, i) => (
                        <li
                          key={i}
                          className="relative pl-4 text-sm text-muted-foreground leading-relaxed"
                        >
                          <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="border-primary/50 text-primary hover:bg-primary/10 gap-2"
                      >
                        <a
                          href={project.codeUrl}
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
                        variant="outline"
                        className="border-border text-muted-foreground hover:bg-secondary gap-2"
                      >
                        <a
                          href={project.detailsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={16} />
                          Details
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}




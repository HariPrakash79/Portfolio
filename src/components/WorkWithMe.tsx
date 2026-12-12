import { Rocket, Bot, Brain, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";

const capabilities = [
  {
    icon: Bot,
    title: "LLM & Agent Systems",
    description: "Multi-agent assistants and RAG services with hybrid retrieval, access control, and eval suites that prove accuracy.",
  },
  {
    icon: Rocket,
    title: "Backend & Full-Stack",
    description: "TypeScript/Node.js and Python services, REST APIs, and React frontends designed for clean service boundaries.",
  },
  {
    icon: Brain,
    title: "Data Platforms & ML",
    description: "Event-driven pipelines on Kafka, Spark, and the cloud, plus Bayesian and ML models that drive real decisions.",
  },
  {
    icon: MessageSquare,
    title: "Technical Communication",
    description: "Turning PRDs into clear designs and explaining trade-offs to engineers and stakeholders alike.",
  },
];

export function WorkWithMe() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA */}
          <div className={`text-center mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="text-sm font-medium text-primary">Available for Full-Time Roles</span>
            </span>
            
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Let's Build Something{" "}
              <span className="text-primary text-glow">Impactful</span> Together
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              I'm looking for full-time AI Engineer and Software Engineer roles where I
              can build production LLM systems, backend services, and data platforms.
              Let's connect and talk about how I can contribute to your team.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 box-glow gap-2"
              >
                <a href="#contact">
                  <MessageSquare size={18} />
                  Get in Touch
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary"
              >
                <a
                  href="/resume"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Resume
                </a>
              </Button>

            </div>
          </div>

          {/* Capabilities Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((item, index) => (
              <div
                key={index}
                className={`group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:box-glow-sm ${
                  isInView ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

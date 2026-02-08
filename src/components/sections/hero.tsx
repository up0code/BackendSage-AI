import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Code, Terminal } from "lucide-react";

export function Hero() {
  const stats = [
    { value: "5,234+", label: "Active Learners" },
    { value: "1,892+", label: "Projects Built" },
    { value: "120+", label: "Hours of Content" },
    { value: "98%", label: "Success Rate" },
  ];
  return (
    <section id="home" className="scroll-mt-20 text-center">
      <div className="rounded-xl bg-card p-6 py-12 text-center shadow-lg md:p-12 md:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Master Backend Development
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground md:text-xl">
          From Zero to Hero - Learn Node.js, Express, Databases, REST APIs, Auth, and more with interactive tutorials and real-world projects.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <a href="#learning-path"><Play className="mr-2 h-5 w-5" /> Start Free Course</a>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <a href="#projects"><Code className="mr-2 h-5 w-5" /> Browse Projects</a>
          </Button>
          <Button size="lg" variant="outline" className="text-accent-foreground border-accent hover:bg-accent/10" asChild>
            <a href="#editor"><Terminal className="mr-2 h-5 w-5" /> Try Code Editor</a>
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 text-center md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

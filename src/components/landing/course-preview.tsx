import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, BarChart3, TrendingUp, Calculator, Lock } from "lucide-react";

type Tier = "free" | "basic" | "premium";
type Difficulty = "Beginner" | "Intermediate" | "Advanced";

const courses: {
  title: string;
  slug: string;
  description: string;
  difficulty: Difficulty;
  exerciseCount: number;
  duration: string;
  tier: Tier;
  icon: typeof TrendingUp;
  topics: string[];
}[] = [
  {
    title: "DCF Fundamentals",
    slug: "dcf-fundamentals",
    description:
      "Build discounted cash flow models from scratch. Learn revenue forecasting, working capital, and terminal value calculations.",
    difficulty: "Beginner",
    exerciseCount: 8,
    duration: "4 hours",
    tier: "free",
    icon: TrendingUp,
    topics: ["Revenue Forecasting", "WACC", "Terminal Value"],
  },
  {
    title: "LBO Modeling",
    slug: "lbo-modeling",
    description:
      "Master leveraged buyout analysis. Understand debt schedules, returns calculations, and sensitivity analysis.",
    difficulty: "Intermediate",
    exerciseCount: 12,
    duration: "6 hours",
    tier: "basic",
    icon: BarChart3,
    topics: ["Debt Schedules", "IRR/MOIC", "Sensitivities"],
  },
  {
    title: "M&A Accretion/Dilution",
    slug: "ma-accretion-dilution",
    description:
      "Analyze merger scenarios and calculate EPS impact. Build pro forma financials and synergy models.",
    difficulty: "Intermediate",
    exerciseCount: 10,
    duration: "5 hours",
    tier: "basic",
    icon: Calculator,
    topics: ["Pro Forma", "Synergies", "EPS Impact"],
  },
  {
    title: "Advanced Valuation",
    slug: "advanced-valuation",
    description:
      "Deep dive into comparable companies, precedent transactions, and sum-of-the-parts analysis.",
    difficulty: "Advanced",
    exerciseCount: 15,
    duration: "8 hours",
    tier: "premium",
    icon: BarChart3,
    topics: ["Comps", "Precedents", "SOTP"],
  },
];

const difficultyColors: Record<Difficulty, string> = {
  Beginner: "bg-success/10 text-success",
  Intermediate: "bg-warning/10 text-warning",
  Advanced: "bg-destructive/10 text-destructive",
};

const tierLabels: Record<Tier, { label: string; className: string }> = {
  free: { label: "Free", className: "bg-success text-success-foreground" },
  basic: { label: "Basic", className: "bg-primary text-primary-foreground" },
  premium: { label: "Premium", className: "bg-accent text-accent-foreground" },
};

export function CoursePreview() {
  return (
    <section id="courses" className="bg-secondary/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-h1 text-foreground">
            Practice Real Finance Exercises
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Build the exact skills top employers are looking for. Each course
            includes video lessons, downloadable templates, and auto-graded
            exercises.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => {
            const Icon = course.icon;
            const isLocked = course.tier !== "free";

            return (
              <Card
                key={course.slug}
                className="relative flex flex-col transition-shadow hover:shadow-lg"
              >
                {isLocked && (
                  <div className="absolute right-3 top-3">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  </div>
                )}
                <CardHeader className="pb-3">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge className={tierLabels[course.tier].className}>
                      {tierLabels[course.tier].label}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={difficultyColors[course.difficulty]}
                    >
                      {course.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription className="mb-4">
                    {course.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-1">
                    {course.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between border-t pt-4">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{course.exerciseCount} exercises</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {course.duration}
                    </span>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" asChild>
            <a href="#waitlist">View All Courses</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

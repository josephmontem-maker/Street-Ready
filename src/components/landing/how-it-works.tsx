import { PlayCircle, Upload, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Watch & Learn",
    description:
      "Start with short, focused video lessons that break down complex concepts. Each video walks you through the theory and demonstrates the Excel techniques.",
    icon: PlayCircle,
    color: "bg-primary",
  },
  {
    number: "02",
    title: "Practice in Excel",
    description:
      "Download the exercise template and build the model yourself. Apply what you learned with realistic data and industry-standard formatting.",
    icon: Upload,
    color: "bg-accent",
  },
  {
    number: "03",
    title: "Get Instant Feedback",
    description:
      "Upload your completed model and receive immediate, detailed feedback. Our grading system checks formulas, values, and methodology.",
    icon: CheckCircle,
    color: "bg-success",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-h1 text-foreground">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A simple, effective learning loop designed to build real skills
            fast.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative">
                  {/* Connector line (hidden on mobile, visible on desktop) */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-1/2 top-12 hidden h-0.5 w-full bg-border md:block" />
                  )}

                  <div className="relative flex flex-col items-center text-center">
                    {/* Icon circle */}
                    <div
                      className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full ${step.color}`}
                    >
                      <Icon className="h-10 w-10 text-white" />
                    </div>

                    {/* Step number */}
                    <span className="mt-4 font-mono text-sm font-bold text-muted-foreground">
                      STEP {step.number}
                    </span>

                    {/* Title */}
                    <h3 className="mt-2 text-h2 text-foreground">{step.title}</h3>

                    {/* Description */}
                    <p className="mt-3 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Features grid */}
        <div className="mx-auto mt-20 max-w-4xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { stat: "50+", label: "Practice Exercises" },
              { stat: "24/7", label: "Instant Grading" },
              { stat: "4", label: "Course Tracks" },
              { stat: "100%", label: "Excel-Based" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border bg-card p-6 text-center"
              >
                <div className="text-3xl font-bold text-primary">{item.stat}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

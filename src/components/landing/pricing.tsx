import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started with financial modeling basics.",
    features: [
      "DCF Fundamentals course",
      "8 practice exercises",
      "Instant auto-grading",
      "Basic feedback reports",
      "Community access",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Basic",
    price: "$29",
    period: "/month",
    description: "For serious candidates preparing for recruiting season.",
    features: [
      "Everything in Free, plus:",
      "LBO Modeling course",
      "M&A Accretion/Dilution course",
      "30+ additional exercises",
      "Detailed feedback with hints",
      "Progress tracking dashboard",
      "Email support",
    ],
    cta: "Get Basic",
    highlighted: true,
  },
  {
    name: "Premium",
    price: "$79",
    period: "/month",
    description: "Complete preparation for top-tier finance interviews.",
    features: [
      "Everything in Basic, plus:",
      "Advanced Valuation course",
      "All 50+ exercises",
      "Case study walkthroughs",
      "Interview prep materials",
      "1-on-1 model review session",
      "Priority support",
    ],
    cta: "Get Premium",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-secondary/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-h1 text-foreground">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free and upgrade when you&apos;re ready. Cancel anytime.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative flex flex-col ${
                plan.highlighted
                  ? "border-primary shadow-lg ring-2 ring-primary"
                  : ""
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <CardDescription className="mt-2">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                  asChild
                >
                  <a href="#waitlist">{plan.cta}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          All plans include a 7-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  );
}

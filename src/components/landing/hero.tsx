import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-hero tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Get{" "}
            <span className="text-primary">Street Ready</span>
            {" "}for Finance
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
            Master Excel and financial modeling with hands-on practice,
            real-world case studies, and instant automated feedback. Land your
            dream job in investment banking, private equity, or corporate
            finance.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="#waitlist">
                Start Learning Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="w-full sm:w-auto"
            >
              <Link href="#how-it-works">
                <PlayCircle className="mr-2 h-4 w-4" />
                See How It Works
              </Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Join 500+ finance students preparing for recruiting season
          </p>
        </div>

        {/* Hero Image/Preview */}
        <div className="mt-16 sm:mt-20">
          <div className="relative mx-auto max-w-5xl">
            <div className="rounded-xl bg-card p-2 shadow-2xl ring-1 ring-border">
              <div className="rounded-lg bg-secondary/50 p-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {/* Mock Excel Preview */}
                  <div className="col-span-2 rounded-lg bg-card p-4 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">
                        DCF Model Exercise
                      </span>
                      <span className="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
                        In Progress
                      </span>
                    </div>
                    <div className="space-y-2">
                      {/* Mock spreadsheet rows */}
                      <div className="grid grid-cols-4 gap-2 border-b pb-2">
                        <div className="text-xs font-medium text-muted-foreground">
                          Year
                        </div>
                        <div className="font-mono text-xs">2024</div>
                        <div className="font-mono text-xs">2025</div>
                        <div className="font-mono text-xs">2026</div>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <div className="text-xs text-muted-foreground">
                          Revenue
                        </div>
                        <div className="font-mono text-xs text-foreground">
                          $1,250M
                        </div>
                        <div className="font-mono text-xs text-foreground">
                          $1,438M
                        </div>
                        <div className="font-mono text-xs text-foreground">
                          $1,653M
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <div className="text-xs text-muted-foreground">
                          Growth
                        </div>
                        <div className="font-mono text-xs text-accent">15%</div>
                        <div className="font-mono text-xs text-accent">15%</div>
                        <div className="font-mono text-xs text-accent">15%</div>
                      </div>
                    </div>
                  </div>

                  {/* Feedback Panel */}
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <h4 className="mb-3 text-sm font-medium">Instant Feedback</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <div className="mt-0.5 h-4 w-4 rounded-full bg-success" />
                        <div>
                          <p className="text-xs font-medium">Revenue Formula</p>
                          <p className="text-xs text-muted-foreground">
                            Correct growth rate applied
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="mt-0.5 h-4 w-4 rounded-full bg-warning" />
                        <div>
                          <p className="text-xs font-medium">WACC Calculation</p>
                          <p className="text-xs text-muted-foreground">
                            Check your cost of equity
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

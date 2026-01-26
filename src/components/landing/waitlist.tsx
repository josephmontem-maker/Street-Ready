"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle } from "lucide-react";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    // Simulate API call - replace with actual Supabase integration
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setStatus("success");
    setEmail("");
  };

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden bg-primary py-20 sm:py-28"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-4 top-0 h-72 w-72 rounded-full bg-accent blur-3xl" />
        <div className="absolute -right-4 bottom-0 h-72 w-72 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-h1 text-primary-foreground">
            Ready to Get Street Ready?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Join the waitlist for early access and exclusive launch pricing.
            Be the first to know when we open enrollment.
          </p>

          {status === "success" ? (
            <div className="mt-10 flex items-center justify-center gap-3 rounded-lg bg-white/10 p-6">
              <CheckCircle className="h-6 w-6 text-success" />
              <span className="text-lg font-medium text-primary-foreground">
                You&apos;re on the list! Check your email for confirmation.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center"
            >
              <div className="relative flex-1 sm:max-w-md">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 border-white/20 bg-white/10 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-white focus:ring-white"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={status === "loading"}
                className="h-12 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {status === "loading" ? (
                  "Joining..."
                ) : (
                  <>
                    Join Waitlist
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          )}

          <p className="mt-4 text-sm text-primary-foreground/60">
            No spam, ever. Unsubscribe anytime.
          </p>

          {/* Social proof */}
          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">
                500+
              </div>
              <div className="text-sm text-primary-foreground/70">
                Students on waitlist
              </div>
            </div>
            <div className="hidden h-12 w-px bg-white/20 sm:block" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">
                50+
              </div>
              <div className="text-sm text-primary-foreground/70">
                Practice exercises
              </div>
            </div>
            <div className="hidden h-12 w-px bg-white/20 sm:block" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">
                4.9/5
              </div>
              <div className="text-sm text-primary-foreground/70">
                Beta user rating
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  Navigation,
  Hero,
  CoursePreview,
  HowItWorks,
  Pricing,
  Waitlist,
  Footer,
} from "@/components/landing";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <CoursePreview />
        <HowItWorks />
        <Pricing />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}

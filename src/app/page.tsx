import Contact from "@/components/Contact";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Service from "@/components/Service";
import Features from "@/components/Features";
import Brands from "@/components/Brands";
import TestimonialsSection from "@/components/testimonials";
import LocateUsSection from "@/components/LocateUs";
import UserEngagement from "@/components/UserEngagement";
import { Video } from "lucide-react";
import VideoSection from "@/components/VideoSection";
import AboutUs from "@/components/AboutUs";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />
        <Service />
        <AboutUs />
        <Features />
        <UserEngagement />
        <VideoSection />

        <TestimonialsSection />
        <Brands />

        <LocateUsSection />
      </main>
    </div>
  );
}

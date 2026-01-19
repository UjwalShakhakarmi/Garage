"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "What is Emergency Roadside Assistance?",
    answer:
      "Emergency Roadside Assistance is a comprehensive service that provides 24/7 support for vehicle breakdowns, accidents, and other emergencies on the road. Our trained professionals are available round the clock to help you with towing, repairs, and other assistance.",
  },
  {
    id: 2,
    question:
      "What are the different kinds of Roadside Assistance Subscription Plans available with ReadyAssist?",
    answer:
      "We offer three main plans: Bike Premium (₹6499) with unlimited services, Bike Pro (₹1299) with 5 services per year, and Bike Basic (₹999) with 3 services per year. Each plan includes different coverage limits and features tailored to your needs.",
  },
  {
    id: 3,
    question: "How do I claim my roadside assistance?",
    answer:
      "Simply give us a missed call on our emergency number or use our mobile app to request assistance. Our team will contact you within minutes and dispatch the nearest service vehicle to your location.",
  },
  {
    id: 4,
    question: "Is there a waiting period before I can use the service?",
    answer:
      "No, there is no waiting period. Your coverage becomes active immediately after subscription. You can use the service right away for any emergencies.",
  },
];

export default function FAQSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.from(titleRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power3.out",
      });

      // Animate FAQ items
      gsap.from(".faq-item", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.3,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);
  return (
    <div
      ref={sectionRef}
      className="w-full bg-[var(--bg-primary)] py-16 md:py-24 px-4 transition-all duration-300"
    >
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-12">
          <p className="text-[var(--secondary)] font-semibold mb-2">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-light text-[var(--text-primary)]">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 transition-all duration-300">
          {faqItems.map((item) => (
            <div
              key={item.id}
              className="bg-[var(--bg-zinc-900)] rounded-lg border border-[var(--border-zinc-700)] overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleExpand(item.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-[var(--bg-zinc-800)] transition-colors duration-300 faq-item"
              >
                <span className="text-lg font-semibold text-left text-[var(--text-primary)]">
                  {item.question}
                </span>
                <span
                  className={`text-2xl text-[var(--secondary)] transition-transform duration-300 ${
                    expandedId === item.id ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              {/* Expandable Answer */}
              {expandedId === item.id && (
                <div className="px-6 py-4 bg-[var(--bg-zinc-800)] border-t border-[var(--border-zinc-700)] transition-all duration-300">
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

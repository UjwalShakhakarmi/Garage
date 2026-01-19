"use client";

import * as React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  User,
  Building,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    preferredDate: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Form submitted:", formData);
    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        preferredDate: "",
        message: "",
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["123 Auto Service Lane", "Los Angeles, CA 90001"],
      action: "Get Directions",
      link: "#",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["(555) 123-4567", "Mon-Sat: 8AM - 6PM"],
      action: "Call Now",
      link: "tel:+15551234567",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@garageservice.com", "support@garageservice.com"],
      action: "Send Email",
      link: "mailto:info@garageservice.com",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: [
        "Monday - Friday: 8AM - 6PM",
        "Saturday: 9AM - 4PM",
        "Sunday: Closed",
      ],
      action: "View Schedule",
      link: "#",
    },
  ];

  const faqs = [
    {
      question: "How do I schedule an appointment?",
      answer:
        "You can schedule an appointment by filling out the contact form above, calling us directly, or using our online booking system. We'll confirm your appointment within 24 hours.",
    },
    {
      question: "Do you offer free estimates?",
      answer:
        "Yes! We provide free, no-obligation estimates for all services. Simply describe your service needs, and we'll provide a detailed quote.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, debit cards, cash, and digital payments. We also offer financing options for larger services.",
    },
    {
      question: "Do you provide pickup and delivery services?",
      answer:
        "Yes, we offer free pickup and delivery within a 10-mile radius for most services. Contact us to confirm availability in your area.",
    },
    {
      question: "What is your warranty policy?",
      answer:
        "We stand behind our work with comprehensive warranties. Parts are covered for up to 3 years or 36,000 miles, and labor for 12 months or 12,000 miles.",
    },
  ];

  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--bg-zinc-900)] to-[var(--bg-primary)] border-b border-[var(--border-zinc-700)]">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Get In Touch</Badge>
            <h1 className="text-4xl lg:text-6xl font-light mb-6">
              Contact
              <span className="text-[var(--primary)]"> Our Team</span>
            </h1>
            <p className="text-lg text-[var(--text-secondary)] mb-8">
              Have questions or need automotive service? We&apos;re here to
              help! Reach out to our expert team for professional assistance.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <CheckCircle2 className="w-5 h-5 text-[var(--primary)]" />
                <span>24-Hour Response Time</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <CheckCircle2 className="w-5 h-5 text-[var(--primary)]" />
                <span>Free Estimates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Form - 2 columns */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-[var(--primary)]" />
                  Send Us a Message
                </CardTitle>
                <p className="text-sm text-[var(--text-secondary)]">
                  Fill out the form below and we&apos;ll get back to you within
                  24 hours
                </p>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-[var(--success)]/20 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-[var(--success)]" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-[var(--text-secondary)]">
                      Thank you for contacting us. We&apos;ll respond shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="name"
                          className="flex items-center gap-2"
                        >
                          <User className="w-4 h-4" />
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="email"
                          className="flex items-center gap-2"
                        >
                          <Mail className="w-4 h-4" />
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="phone"
                          className="flex items-center gap-2"
                        >
                          <Phone className="w-4 h-4" />
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="(555) 123-4567"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      {/* Company */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="company"
                          className="flex items-center gap-2"
                        >
                          <Building className="w-4 h-4" />
                          Company (Optional)
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Your Company"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>

                      {/* Service Type */}
                      <div className="space-y-2">
                        <Label htmlFor="service">Service Needed</Label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="flex h-10 w-full rounded-md border border-[var(--border-zinc-700)] bg-[var(--bg-zinc-900)] px-3 py-2 text-sm text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                        >
                          <option value="">Select a service</option>
                          <option value="oil-change">Oil Change</option>
                          <option value="brake-service">Brake Service</option>
                          <option value="tire-service">Tire Service</option>
                          <option value="engine-repair">Engine Repair</option>
                          <option value="transmission">Transmission</option>
                          <option value="inspection">Vehicle Inspection</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      {/* Preferred Date */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="preferredDate"
                          className="flex items-center gap-2"
                        >
                          <Calendar className="w-4 h-4" />
                          Preferred Date
                        </Label>
                        <Input
                          id="preferredDate"
                          name="preferredDate"
                          type="date"
                          value={formData.preferredDate}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message">
                        Message or Additional Details *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your vehicle and service needs..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="animate-spin mr-2">⏳</span>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-[var(--text-muted)] text-center">
                      By submitting this form, you agree to our privacy policy
                      and terms of service.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Info - 1 column */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="hover:border-[var(--primary)]/30 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-[var(--primary)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p
                          key={idx}
                          className="text-sm text-[var(--text-secondary)] mb-1"
                        >
                          {detail}
                        </p>
                      ))}
                      <a
                        href={info.link}
                        className="text-sm text-[var(--primary)] hover:underline inline-flex items-center gap-1 mt-2"
                      >
                        {info.action} →
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Map Section */}
        <Card className="mb-16">
          <CardContent className="p-0">
            <div className="aspect-video w-full bg-[var(--bg-zinc-900)] relative overflow-hidden rounded-lg">
              {/* Placeholder Map */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-[var(--primary)] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Our Location</h3>
                  <p className="text-[var(--text-secondary)]">
                    123 Auto Service Lane, Los Angeles, CA 90001
                  </p>
                  <Button variant="outline" className="mt-4">
                    Open in Google Maps
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <div>
          <div className="text-center mb-12">
            <Badge className="mb-4">FAQ</Badge>
            <h2 className="text-3xl lg:text-4xl font-light mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              Find answers to common questions about our services
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className={cn(
                  "cursor-pointer transition-all",
                  openFaq === index && "border-[var(--primary)]/30",
                )}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-lg">{faq.question}</h3>
                    <div
                      className={cn(
                        "w-6 h-6 flex-shrink-0 transition-transform",
                        openFaq === index && "rotate-180",
                      )}
                    >
                      <span className="text-2xl text-[var(--primary)]">↓</span>
                    </div>
                  </div>
                  {openFaq === index && (
                    <p className="text-[var(--text-secondary)] mt-4 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

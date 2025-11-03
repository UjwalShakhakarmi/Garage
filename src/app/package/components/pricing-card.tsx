"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"

interface PricingCardProps {
  title: string
  badge?: string
  price: string
  description: string
  isPopular?: boolean
}

export default function PricingCard({ title, badge, price, description, isPopular = false }: PricingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseEnter = () => {
      gsap.to(card, {
        y: -10,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
        duration: 0.3,
        ease: "power2.out",
      })
    }

    const handleMouseLeave = () => {
      gsap.to(card, {
        y: 0,
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        duration: 0.3,
        ease: "power2.out",
      })
    }

    card.addEventListener("mouseenter", handleMouseEnter)
    card.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      card.removeEventListener("mouseenter", handleMouseEnter)
      card.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className={`pricing-card rounded-2xl overflow-hidden transition-shadow ${
        isPopular ? "bg-white border-2 border-indigo-600" : "bg-white border border-gray-200"
      }`}
    >
      {/* Badge */}
      {badge && isPopular && (
        <div className="bg-indigo-600 text-white py-3 px-6 text-center font-semibold">{badge}</div>
      )}

      {/* Content */}
      <div className="p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>

        <p className="text-gray-600 text-sm mb-6 line-clamp-2">{description}</p>

        <div className="mb-8">
          <span className="text-4xl font-bold text-gray-900">{price}</span>
        </div>

        <button
          className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
            isPopular ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          Get Subscribed
        </button>
      </div>
    </div>
  )
}

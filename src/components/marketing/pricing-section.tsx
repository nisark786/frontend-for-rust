"use client"

import { Check, Minus } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: 699,
    description: "For small operations getting started",
    features: [
      { label: "2 users, 1 location", included: true },
      { label: "Billing & inventory", included: true },
      { label: "Credit management", included: false },
      { label: "Manufacturing & batch costs", included: false },
      { label: "Delivery vehicles", included: false },
      { label: "Core reports", included: true },
      { label: "Priority support", included: false },
    ],
    featured: false,
  },
  {
    name: "Business",
    price: 1499,
    description: "For growing manufacturers",
    features: [
      { label: "8 users, 3 locations", included: true },
      { label: "Billing & inventory", included: true },
      { label: "Credit management", included: true },
      { label: "Manufacturing & batch costs", included: true },
      { label: "3 delivery vehicles", included: true },
      { label: "Advanced reports", included: true },
      { label: "Priority support", included: false },
    ],
    featured: true,
  },
  {
    name: "Professional",
    price: 2999,
    description: "For established businesses",
    features: [
      { label: "20 users, 10 locations", included: true },
      { label: "Billing & inventory", included: true },
      { label: "Credit management", included: true },
      { label: "Manufacturing & batch costs", included: true },
      { label: "10 delivery vehicles", included: true },
      { label: "Advanced analytics", included: true },
      { label: "Priority support", included: true },
    ],
    featured: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
        <div className="mb-14 text-center">
          <p className="text-primary text-sm font-semibold tracking-wide">Pricing</p>
          <h2 className="text-foreground mt-2 text-3xl font-bold sm:text-4xl lg:text-[44px] lg:leading-tight">
            Start small. Grow with your business.
          </h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-lg">
            Try Trace Stack free for seven days. If you subscribe, pay{" "}
            <span className="text-foreground font-semibold">&#8377;33/month</span> for the first
            three months.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                plan.featured
                  ? "border-primary shadow-primary/10 bg-white shadow-lg"
                  : "border-border bg-white"
              }`}
            >
              {plan.featured && (
                <div className="bg-primary absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-semibold text-white">
                  Recommended
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-foreground text-lg font-semibold">{plan.name}</h3>
                <p className="text-muted-foreground mt-1 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-foreground text-4xl font-bold">
                    &#8377;{plan.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="bg-accent/50 text-foreground mt-2 rounded-lg px-3 py-2 text-sm">
                  &#8377;33/month for first 3 months
                </p>
              </div>

              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature.label} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="text-primary mt-0.5 size-4 shrink-0" />
                    ) : (
                      <Minus className="text-muted-foreground/40 mt-0.5 size-4 shrink-0" />
                    )}
                    <span
                      className={`text-sm ${feature.included ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {feature.label}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                nativeButton={false}
                render={<Link href="/signup" />}
                className={`h-12 w-full rounded-xl text-base font-semibold ${
                  plan.featured ? "" : "bg-foreground hover:bg-foreground/90"
                }`}
              >
                Start 7-day free trial
              </Button>
            </div>
          ))}
        </div>

        <p className="text-muted-foreground mt-8 text-center text-xs">
          Prices shown are proposals for the Kerala pilot. Final pricing, taxes and plan limits will
          be confirmed before launch.
        </p>
      </div>
    </section>
  )
}

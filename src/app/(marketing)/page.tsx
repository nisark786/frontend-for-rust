import {
  ArrowRight,
  BarChart3,
  CreditCard,
  Factory,
  Package,
  ShoppingCart,
  Truck,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { FaqSection } from "@/components/marketing/faq-section"
import { PricingSection } from "@/components/marketing/pricing-section"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Know what each product costs to make. Track recipe inputs, batch output and waste.",
  },
  {
    icon: Package,
    title: "Inventory",
    description: "Find every packet across factories, godowns, shops and vehicles in real time.",
  },
  {
    icon: ShoppingCart,
    title: "Sales & Billing",
    description:
      "Enter an order once. Convert to invoices with customer rates and stock reservations.",
  },
  {
    icon: CreditCard,
    title: "Credit Management",
    description:
      "Check dues before taking another order. See credit limits and outstanding balances.",
  },
  {
    icon: Truck,
    title: "Delivery",
    description:
      "Follow every stop. Pair mobile delivery confirmation with the owner\u2019s route view.",
  },
  {
    icon: BarChart3,
    title: "Reports",
    description:
      "End your day knowing where the business stands. Pending cash, collections and alerts.",
  },
]

const stats = [
  { label: "Sales", value: "\u20B91,85,000" },
  { label: "Production", value: "4,850 units" },
  { label: "Pending deliveries", value: "18" },
  { label: "Collections", value: "\u20B91,42,000" },
  { label: "Gross profit", value: "\u20B938,500" },
  { label: "Overdue credit", value: "\u20B93,45,000" },
]

export default function LandingPage() {
  return (
    <>
      {/* Announcement bar */}
      <div className="bg-primary px-4 py-2.5 text-center text-sm text-white">
        <span className="font-medium">Launch offer:</span> 7 days free, then{" "}
        <span className="font-semibold">&#8377;33/month</span> for 3 months.{" "}
        <a href="#pricing" className="underline underline-offset-2 hover:no-underline">
          See pricing &rarr;
        </a>
      </div>

      {/* Hero */}
      <section className="bg-background overflow-hidden py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <p className="text-primary text-sm font-semibold tracking-wide">
              For manufacturers and wholesalers
            </p>
            <h1 className="text-foreground mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-[64px] lg:leading-[1.1]">
              Track every batch, delivery and payment.
            </h1>
            <p className="text-muted-foreground mt-5 max-w-lg text-lg leading-relaxed">
              See what left the godown, what shops received and who still owes you. Manage
              production, stock, orders and collections in one place.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                nativeButton={false}
                render={<Link href="/signup" />}
                className="h-14 rounded-2xl px-8 text-lg font-semibold"
              >
                Start 7-day free trial
                <ArrowRight className="ml-2 size-5" />
              </Button>
              <Button
                nativeButton={false}
                render={<a href="#features" />}
                variant="outline"
                className="h-14 rounded-2xl px-8 text-lg font-semibold"
              >
                See how it works
              </Button>
            </div>

            <p className="text-muted-foreground mt-5 text-sm">
              No payment details required. &#8377;33/month for 3 months, then your plan&apos;s
              regular price.
            </p>
          </div>

          {/* Dashboard preview card */}
          <div className="relative">
            <div className="border-border shadow-primary/5 rounded-2xl border bg-white p-6 shadow-xl lg:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Today&apos;s overview</p>
                  <p className="text-foreground text-xl font-bold">Malabar Foods</p>
                </div>
                <Image src="/logo/mark-primary.svg" alt="" width={36} height={36} />
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-secondary rounded-xl p-4">
                    <p className="text-muted-foreground text-xs font-medium">{stat.label}</p>
                    <p className="text-foreground mt-1 text-lg font-bold">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-amber-50 px-4 py-3">
                <p className="text-sm font-medium text-amber-800">
                  5 accounts above credit limit &middot; 3 inputs need purchasing &middot; 2 batches
                  near expiry
                </p>
              </div>
            </div>

            {/* Decorative dot grid */}
            <div className="absolute -top-6 -right-6 -z-10 hidden size-32 opacity-20 lg:block">
              <svg viewBox="0 0 100 100" fill="none">
                {Array.from({ length: 25 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={(i % 5) * 25 + 10}
                    cy={Math.floor(i / 5) * 25 + 10}
                    r="3"
                    fill="#2E6F40"
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-border border-t py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
          <div className="mb-14 text-center">
            <p className="text-primary text-sm font-semibold tracking-wide">Everything you need</p>
            <h2 className="text-foreground mt-2 text-3xl font-bold sm:text-4xl lg:text-[44px] lg:leading-tight">
              Show the product in six tasks
            </h2>
            <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-lg">
              From raw materials to payment collection, manage every step of your manufacturing and
              wholesale business.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group border-border hover:shadow-primary/5 rounded-2xl border bg-white p-7 transition-shadow hover:shadow-md"
              >
                <div className="bg-primary/10 mb-4 flex size-11 items-center justify-center rounded-xl">
                  <feature.icon className="text-primary size-5" />
                </div>
                <h3 className="text-foreground text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingSection />

      {/* FAQ */}
      <FaqSection />

      {/* Final CTA */}
      <section className="bg-[#253D2C] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 text-center lg:px-10">
          <Image
            src="/logo/mark-reverse.svg"
            alt=""
            width={56}
            height={56}
            className="mx-auto mb-6"
          />
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-[44px] lg:leading-tight">
            Ready to take control of your business?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
            Bring production, inventory, orders, deliveries and payments together with Trace Stack.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<Link href="/signup" />}
              className="h-14 rounded-2xl bg-white px-8 text-lg font-semibold text-[#253D2C] hover:bg-white/90"
            >
              Start 7-day free trial
              <ArrowRight className="ml-2 size-5" />
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/signup" />}
              variant="outline"
              className="h-14 rounded-2xl border-white/20 bg-transparent px-8 text-lg font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              Book a free demo
            </Button>
          </div>

          <p className="mt-5 text-sm text-white/50">
            7 days free, then &#8377;33/month for 3 months. No payment details required.
          </p>
        </div>
      </section>
    </>
  )
}

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is the 7-day trial really free?",
    answer:
      "Yes. No credit card or UPI mandate is required. You get full access for seven days. If you choose not to subscribe, your trial ends with no charge.",
  },
  {
    question: "How does the \u20B933/month introductory pricing work?",
    answer:
      "After your free trial, if you subscribe, you pay \u20B933 per month for the first three months regardless of which plan you choose. After three months, your chosen plan\u2019s regular price applies. You\u2019ll see the exact amount before confirming.",
  },
  {
    question: "What happens when the introductory period ends?",
    answer:
      "We send reminders seven days and two days before your first regular charge. The amount, billing date and plan details are shown clearly. You can change plans or cancel at any time before the charge.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes, you can cancel anytime through your account settings. Cancellation takes effect at the end of your current billing period. You can export all your business data before leaving.",
  },
  {
    question: "Can I import my existing records from Excel or Tally?",
    answer:
      "Yes. We support spreadsheet imports with column mapping for products, customers, opening stock and balances. Tally import and export compatibility is available. Our team can help with setup if needed.",
  },
  {
    question: "Can I manage multiple godowns and locations?",
    answer:
      "Yes. The Starter plan supports 1 location, Business supports 3, and Professional supports up to 10. You can track stock across factories, godowns, shops and vehicles in real time.",
  },
  {
    question: "Does it work on mobile phones?",
    answer:
      "Yes. Trace Stack works on any device with a browser. Drivers can confirm deliveries on their phones, sales reps can place orders, and owners can check the dashboard from anywhere.",
  },
  {
    question: "Is Malayalam language support available?",
    answer:
      "Malayalam support is planned and will be available once both language versions are ready. The interface currently operates in English.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
        <div className="mb-14 text-center">
          <p className="text-primary text-sm font-semibold tracking-wide">FAQ</p>
          <h2 className="text-foreground mt-2 text-3xl font-bold sm:text-4xl">
            Questions before you start
          </h2>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-border rounded-xl border bg-white px-6 data-open:shadow-sm"
              >
                <AccordionTrigger className="text-foreground py-5 text-left text-base font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 text-[15px] leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

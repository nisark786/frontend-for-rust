import Image from "next/image"
import Link from "next/link"

const productLinks = [
  { href: "#features", label: "Manufacturing" },
  { href: "#features", label: "Inventory" },
  { href: "#features", label: "Sales & Billing" },
  { href: "#features", label: "Delivery" },
  { href: "#features", label: "Credit Management" },
]

const companyLinks = [
  { href: "#", label: "About" },
  { href: "#", label: "Contact" },
  { href: "#pricing", label: "Pricing" },
]

const legalLinks = [
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "Security" },
  { href: "#", label: "Refunds" },
]

export function SiteFooter() {
  return (
    <footer className="bg-[#253D2C] text-white/70">
      <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-1">
            <Image
              src="/logo/trace-stack-reverse.svg"
              alt="Trace Stack"
              width={160}
              height={27}
              className="h-auto"
            />
            <p className="max-w-xs text-sm leading-relaxed">
              Manufacturing and wholesale operations platform for Kerala businesses.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Product</h3>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Legal</h3>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm">
          &copy; 2026 Trace Stack. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

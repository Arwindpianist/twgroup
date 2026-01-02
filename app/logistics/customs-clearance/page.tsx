import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function CustomsClearancePage() {
  const content = getContent("logistics/customs-clearance.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Customs Clearance"}
      description={parsed.description || "Hassle-free customs clearance through trusted partnerships."}
      backHref="/logistics"
      backLabel="Back to Logistics"
      heroImage="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Customs clearance operations and documentation processing - Professional customs brokerage services"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "Our customs brokerage services ensure smooth and efficient clearance of your goods through customs. We have established trusted partnerships and deep knowledge of customs regulations to facilitate your imports and exports."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Expert Customs Handling</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              With our licensed customs brokers and extensive experience, we navigate complex customs procedures efficiently. We stay updated with the latest regulations and maintain strong relationships with customs authorities to expedite your shipments.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Comprehensive Documentation</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            We handle all required documentation including import/export permits, certificates of origin, and compliance documentation. Our team ensures accuracy and completeness to avoid delays and penalties.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Efficient Processing</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              Our streamlined processes and digital systems enable fast customs clearance, reducing waiting times and ensuring your goods move through customs quickly and efficiently.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Freight Forwarding", href: "/logistics/freight-forwarding" },
        { name: "Warehousing", href: "/logistics/warehousing" },
      ]}
    />
  )
}


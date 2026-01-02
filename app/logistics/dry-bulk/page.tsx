import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function DryBulkPage() {
  const content = getContent("logistics/dry-bulk.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Dry Bulk Cargo"}
      description={parsed.description || "Safe handling of unpackaged dry goods like grains and minerals."}
      backHref="/logistics"
      backLabel="Back to Logistics"
      heroImage="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Dry bulk cargo handling and storage operations - Safe dry bulk transport services"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "We provide specialized services for transporting dry bulk commodities such as grains, minerals, and other unpackaged dry goods, ensuring safe handling and efficient transport."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Commodity Expertise</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              Our team has deep knowledge of various dry bulk commodities including agricultural products, minerals, chemicals, and construction materials. We understand the specific handling requirements for each commodity type.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Specialized Equipment</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            We utilize specialized dry bulk carriers and handling equipment designed to maintain product quality and prevent contamination during transport and storage operations.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Efficient Loading & Unloading</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              Our efficient loading and unloading processes minimize handling time and reduce costs while ensuring product integrity throughout the supply chain.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Break Bulk", href: "/logistics/break-bulk" },
        { name: "Haulage", href: "/logistics/haulage" },
      ]}
    />
  )
}


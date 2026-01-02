import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function WarehousingPage() {
  const content = getContent("logistics/warehousing.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Warehouse & Distribution"}
      description={parsed.description || "Flexible storage and efficient distribution services."}
      backHref="/logistics"
      backLabel="Back to Logistics"
      heroImage="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Modern warehouse facility with organized storage and distribution operations"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "Our warehousing and distribution services provide secure storage solutions and efficient distribution networks to support your supply chain operations."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Strategic Warehouse Locations</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              Our network of 50+ warehouse facilities across key locations ensures your inventory is positioned close to your markets. Each facility is equipped with modern security systems, climate control, and advanced inventory management technology.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Efficient Distribution Networks</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            We provide seamless distribution services connecting our warehouses to your customers. Our logistics expertise ensures timely delivery while optimizing costs and maintaining product integrity throughout the supply chain.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Advanced Inventory Management</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              Our state-of-the-art warehouse management systems provide real-time visibility into your inventory, enabling efficient stock management, order fulfillment, and distribution planning.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Freight Forwarding", href: "/logistics/freight-forwarding" },
        { name: "Haulage", href: "/logistics/haulage" },
      ]}
    />
  )
}


import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function MarineServicesPage() {
  const content = getContent("shipping/marine-services.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Marine Services"}
      description={parsed.description || "Comprehensive marine and port support services."}
      backHref="/shipping"
      backLabel="Back to Shipping"
      heroImage="https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Marine services and port operations - Comprehensive marine and port support services"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "We provide a wide range of marine services including port support, marine logistics, and maritime operations to support your shipping needs."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Port Support Services</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              Our comprehensive port support services include pilotage coordination, tug services, mooring operations, and port logistics. We ensure efficient port operations and minimize vessel turnaround times.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Marine Logistics</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            We coordinate all marine logistics requirements including crew changes, provisions, spare parts delivery, and technical support services to keep your vessels operational and efficient.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Maritime Operations</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              Our maritime operations team handles all aspects of vessel operations at port, including cargo operations coordination, documentation, and liaison with port authorities and service providers.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Shipping Agency", href: "/shipping/shipping-agency" },
        { name: "Vessel Management", href: "/shipping/vessel-management" },
      ]}
    />
  )
}


import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function ShippingAgencyPage() {
  const content = getContent("shipping/shipping-agency.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Shipping Agency Services"}
      description={parsed.description || "Comprehensive shipping agency services for vessel operations and port coordination."}
      backHref="/shipping"
      backLabel="Back to Shipping"
      heroImage="https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Modern port operations with cargo vessels - Shipping agency services and maritime logistics"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "We provide full-service shipping agency support, handling all aspects of vessel operations, port coordination, and maritime logistics to ensure smooth operations."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Vessel Operations Management</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              Our experienced shipping agency team manages all aspects of vessel operations including port calls, cargo handling, crew support, and regulatory compliance. We coordinate with port authorities, customs, and other stakeholders to ensure seamless operations.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Port Coordination Excellence</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            With operations in 30+ port locations, we have established strong relationships with port authorities and service providers. Our local expertise ensures efficient port operations, reduced turnaround times, and cost-effective solutions for vessel operators.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">24/7 Support Services</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              Our round-the-clock support ensures that vessel operations continue smoothly regardless of time zones. We provide immediate response to any operational issues or emergencies.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Vessel Management", href: "/shipping/vessel-management" },
        { name: "Marine Services", href: "/shipping/marine-services" },
      ]}
    />
  )
}


import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function VesselManagementPage() {
  const content = getContent("shipping/vessel-management.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Vessel Management Services"}
      description={parsed.description || "Facilitating vessel operations and third-party coordination."}
      backHref="/shipping"
      backLabel="Back to Shipping"
      heroImage="https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Large cargo vessel at sea - Vessel management and maritime operations"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "Our vessel management services provide comprehensive support for vessel operations, including coordination with third parties, operational management, and ensuring efficient vessel performance."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Comprehensive Operational Support</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              We facilitate all aspects of vessel operations, coordinating with port authorities, service providers, and third parties to ensure smooth and efficient vessel management throughout the port call.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Regulatory Compliance</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            Our team ensures full compliance with maritime regulations, port requirements, and international standards. We handle all necessary documentation and certifications to keep your vessels operating legally and efficiently.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Cost Optimization</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              Through our extensive network and negotiation capabilities, we help optimize operational costs while maintaining high service standards. We provide transparent reporting and cost management for all vessel operations.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Shipping Agency", href: "/shipping/shipping-agency" },
        { name: "Marine Services", href: "/shipping/marine-services" },
      ]}
    />
  )
}


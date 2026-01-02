import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function HaulagePage() {
  const content = getContent("logistics/haulage.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Haulage Services"}
      description={parsed.description || "Safe and timely transport over long and short distances."}
      backHref="/logistics"
      backLabel="Back to Logistics"
      heroImage="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Freight trucks and road transport operations - Reliable haulage and transportation services"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "Our haulage services provide reliable road transport solutions for both long and short distances, ensuring your cargo reaches its destination safely and on time."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Fleet & Network</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              Our modern fleet of trucks and trailers, combined with our extensive network of drivers and partners, enables us to provide reliable haulage services across Malaysia and the region.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Flexible Service Options</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            We offer flexible haulage solutions including full truckload, less-than-truckload, and dedicated fleet services to meet your specific transport requirements and budget.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Timely & Safe Delivery</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              Our experienced drivers and route optimization ensure timely delivery while maintaining the highest safety standards. We track all shipments in real-time to keep you informed.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Warehousing", href: "/logistics/warehousing" },
        { name: "Freight Forwarding", href: "/logistics/freight-forwarding" },
      ]}
    />
  )
}


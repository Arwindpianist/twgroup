import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function ProjectCargoPage() {
  const content = getContent("logistics/project-cargo.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Project Cargo Management"}
      description={parsed.description || "Tailored solutions for complex project cargo operations."}
      backHref="/logistics"
      backLabel="Back to Logistics"
      heroImage="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Heavy machinery and project cargo handling - Specialized project cargo management services"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "We specialize in managing complex project cargo operations, providing end-to-end solutions for large-scale projects requiring specialized handling and coordination."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Expert Project Coordination</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              Our project cargo specialists have extensive experience handling oversized, heavy, and complex cargo for major infrastructure and industrial projects. We coordinate all aspects from planning to final delivery.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Specialized Equipment & Handling</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            We have access to specialized equipment including heavy-lift cranes, flatbed trailers, and custom transport solutions to handle your unique project requirements safely and efficiently.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">End-to-End Project Support</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              From initial planning and route surveys to final installation support, we provide comprehensive project cargo services that ensure your project stays on schedule and within budget.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Break Bulk", href: "/logistics/break-bulk" },
        { name: "Freight Forwarding", href: "/logistics/freight-forwarding" },
      ]}
    />
  )
}


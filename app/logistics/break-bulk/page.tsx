import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function BreakBulkPage() {
  const content = getContent("logistics/break-bulk.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Break Bulk Cargo"}
      description={parsed.description || "Efficient transport of oversized or irregular items like machinery and vehicles."}
      backHref="/logistics"
      backLabel="Back to Logistics"
      heroImage="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Break bulk cargo handling with specialized equipment - Efficient break bulk transport services"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "Our break bulk cargo services handle oversized, heavy, or irregularly shaped items that cannot be containerized. We provide specialized equipment and expertise for safe and efficient transport."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Specialized Handling Expertise</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              We have extensive experience handling break bulk cargo including machinery, vehicles, steel products, and other oversized items. Our team ensures proper securing, handling, and transport of your cargo.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Flexible Transport Solutions</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            Our break bulk services accommodate various cargo sizes and weights, providing flexible solutions that don&apos;t require containerization. We optimize space utilization and transport costs for your specific cargo requirements.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Safe & Secure Transport</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              We employ industry best practices for securing and protecting break bulk cargo during transport, ensuring your goods arrive in perfect condition at their destination.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Project Cargo", href: "/logistics/project-cargo" },
        { name: "Dry Bulk", href: "/logistics/dry-bulk" },
      ]}
    />
  )
}


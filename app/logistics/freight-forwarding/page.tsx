import { ServiceDetail } from "@/components/templates/service-detail"
import { getContent, parseMarkdown } from "@/lib/content"

export default function FreightForwardingPage() {
  const content = getContent("logistics/freight-forwarding.md")
  const parsed = parseMarkdown(content)

  return (
    <ServiceDetail
      title={parsed.title || "Global Sea & Air Freight Forwarding Services"}
      description={parsed.description || "Efficient LCL and FCL freight solutions for sea and air transport."}
      backHref="/logistics"
      backLabel="Back to Logistics"
      heroImage="https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Large cargo ship with shipping containers at port - Global sea and air freight forwarding services"
      content={
        <div>
          <p className="text-xl font-medium text-foreground mb-6 leading-relaxed">
            {parsed.content || parsed.description || "Our freight forwarding services provide comprehensive solutions for transporting your cargo via sea and air. We offer both Less than Container Load (LCL) and Full Container Load (FCL) options to meet your specific needs."}
          </p>
          
          <div className="border-l-4 border-brand-teal pl-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Why Choose Our Freight Forwarding Services?</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              With over 20 years of experience in international logistics, we have built a robust network of partners across 50+ countries. Our team of experts ensures your cargo is handled with the utmost care and efficiency, from pickup to final delivery.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-4 mt-8">Our Capabilities</h3>
          <p className="text-base leading-relaxed text-foreground/90 mb-6">
            We specialize in both sea and air freight forwarding, offering flexible solutions that adapt to your business needs. Whether you require full container loads for bulk shipments or LCL services for smaller consignments, we have the expertise and infrastructure to deliver.
          </p>

          <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-lg p-6 my-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Global Network & Expertise</h3>
            <p className="text-base leading-relaxed text-foreground/90">
              Our extensive global network enables us to provide seamless end-to-end logistics solutions. We maintain strong relationships with carriers, ports, and logistics partners worldwide, ensuring reliable and cost-effective transportation for your cargo.
            </p>
          </div>
        </div>
      }
      features={parsed.features}
      useCases={parsed.useCases}
      relatedServices={[
        { name: "Customs Clearance", href: "/logistics/customs-clearance" },
        { name: "Warehousing", href: "/logistics/warehousing" },
        { name: "Project Cargo", href: "/logistics/project-cargo" },
      ]}
    />
  )
}


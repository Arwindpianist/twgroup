import { GroupPage } from "@/components/templates/group-page"

export default function AboutTWGroup() {
  return (
    <GroupPage
      title="About TW Group"
      subtitle="Your Trusted Logistics & Shipping Experts"
      heroImage="https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=2400&auto=format&fit=crop"
      heroAlt="Modern port operations with cargo ships and logistics infrastructure - About Transworld Group of Companies"
    >
      <div>
        <h2>Company Overview</h2>
        <p className="text-xl font-medium text-foreground/90 mb-6">
          Transworld Group of Companies is your trusted logistics and shipping partner, delivering comprehensive solutions across the globe.
        </p>
        
        <div className="space-y-4 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">Our Journey</h3>
            <p>
              Founded with a commitment to excellence, we started as a customs brokerage and have grown into a full-service logistics provider, offering air, ocean, and ground freight services.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">Our Capabilities</h3>
            <p>
              Our extensive network, cutting-edge technology, and dedicated team ensure that we deliver seamless logistics experiences, from warehousing and distribution to specialized cargo handling.
            </p>
          </div>
        </div>

        <h2>Vision</h2>
        <div className="bg-brand-teal/5 border-l-4 border-brand-teal p-6 rounded-r-lg mb-8">
          <p className="text-lg font-medium text-foreground">
            To be the leading logistics and shipping solutions provider in the region, recognized for our commitment to excellence and customer satisfaction.
          </p>
        </div>

        <h2>Mission</h2>
        <div className="bg-brand-yellow/10 border-l-4 border-brand-yellow p-6 rounded-r-lg mb-8">
          <p className="text-lg font-medium text-foreground">
            Committed to delivering trusted services that prioritize customer satisfaction, we are your one-stop solution for all shipping and logistics needs.
          </p>
        </div>

        <h2>Group Structure</h2>
        <p className="mb-6">
          Transworld Group consists of two main business units, each specializing in distinct yet complementary services:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="border-2 border-brand-teal/20 rounded-lg p-6 hover:border-brand-teal/40 transition-colors bg-background">
            <h3 className="text-xl font-bold mb-3 text-brand-teal">TW Logistics</h3>
            <p className="text-foreground/90 mb-4">
              Comprehensive logistics solutions including:
            </p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li className="flex items-start">
                <span className="text-brand-teal mr-2">•</span>
                <span>Freight forwarding (sea & air)</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-teal mr-2">•</span>
                <span>Warehousing & distribution</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-teal mr-2">•</span>
                <span>Customs clearance</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-teal mr-2">•</span>
                <span>Project cargo & specialized handling</span>
              </li>
            </ul>
          </div>
          
          <div className="border-2 border-brand-teal/20 rounded-lg p-6 hover:border-brand-teal/40 transition-colors bg-background">
            <h3 className="text-xl font-bold mb-3 text-brand-teal">TW Shipping</h3>
            <p className="text-foreground/90 mb-4">
              Maritime and vessel management services including:
            </p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li className="flex items-start">
                <span className="text-brand-teal mr-2">•</span>
                <span>Shipping agency services</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-teal mr-2">•</span>
                <span>Vessel management</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-teal mr-2">•</span>
                <span>Marine services & port support</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-teal mr-2">•</span>
                <span>Port coordination & operations</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </GroupPage>
  )
}


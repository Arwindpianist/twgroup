import { BusinessUnitLanding } from "@/components/templates/business-unit-landing"

const shippingServices = [
  {
    name: "Shipping Agency",
    href: "/shipping/shipping-agency",
    description: "Comprehensive shipping agency services for vessel operations and port coordination.",
  },
  {
    name: "Vessel Management",
    href: "/shipping/vessel-management",
    description: "Facilitating vessel operations and third-party coordination.",
  },
  {
    name: "Marine Services",
    href: "/shipping/marine-services",
    description: "Comprehensive marine and port support services.",
  },
]

export default function ShippingPage() {
  return (
    <BusinessUnitLanding
      title="TW Shipping"
      subtitle="Maritime & Vessel Services"
      description="We provide comprehensive shipping and maritime services, including shipping agency, vessel management, and marine services. Our expertise in maritime operations ensures smooth and efficient vessel operations."
      services={shippingServices}
      benefits={{
        title: "Why Choose TW Shipping",
        items: [
          "Maritime expertise",
          "Port coordination",
          "Vessel operations management",
          "Global network",
          "Regulatory compliance",
          "Dedicated support",
        ],
      }}
    />
  )
}


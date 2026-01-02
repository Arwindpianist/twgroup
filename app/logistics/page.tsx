import { BusinessUnitLanding } from "@/components/templates/business-unit-landing"

const logisticsServices = [
  {
    name: "Freight Forwarding",
    href: "/logistics/freight-forwarding",
    description: "Efficient LCL and FCL freight solutions for sea and air transport.",
  },
  {
    name: "Customs Clearance",
    href: "/logistics/customs-clearance",
    description: "Hassle-free customs clearance through trusted partnerships.",
  },
  {
    name: "Warehousing",
    href: "/logistics/warehousing",
    description: "Flexible storage and efficient distribution services.",
  },
  {
    name: "Project Cargo",
    href: "/logistics/project-cargo",
    description: "Tailored solutions for complex project cargo operations.",
  },
  {
    name: "Break Bulk",
    href: "/logistics/break-bulk",
    description: "Efficient transport of oversized or irregular items like machinery and vehicles.",
  },
  {
    name: "Dry Bulk",
    href: "/logistics/dry-bulk",
    description: "Safe handling of unpackaged dry goods like grains and minerals.",
  },
  {
    name: "Haulage",
    href: "/logistics/haulage",
    description: "Safe and timely transport over long and short distances.",
  },
]

export default function LogisticsPage() {
  return (
    <BusinessUnitLanding
      title="TW Logistics"
      subtitle="Comprehensive Logistics Solutions"
      description="SK Transworld Logistics provides efficient, secure, and customized logistics services with a strong focus on customer satisfaction. We offer seamless, end-to-end solutions supported by our global network and dedicated team."
      services={logisticsServices}
      benefits={{
        title: "Why Choose TW Logistics",
        items: [
          "Comprehensive logistics solutions",
          "Global network coverage",
          "Cutting-edge technology",
          "Dedicated team support",
          "Customized service offerings",
          "Proven track record",
        ],
      }}
    />
  )
}


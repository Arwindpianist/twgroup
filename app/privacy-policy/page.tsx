import { GroupPage } from "@/components/templates/group-page"

export default function PrivacyPolicyPage() {
  return (
    <GroupPage
      title="Privacy Policy"
      subtitle="Your Privacy Matters"
    >
      <div>
        <h2>Information We Collect</h2>
        <p>
          We collect information that you provide directly to us, such as when you contact us, request a quote, or use our services.
        </p>

        <h2>How We Use Your Information</h2>
        <p>
          We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.
        </p>

        <h2>Information Sharing</h2>
        <p>
          We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
        </p>

        <h2>Data Security</h2>
        <p>
          We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at <a href="mailto:info@twlogistics.com.my" className="text-primary hover:underline">info@twlogistics.com.my</a>.
        </p>
      </div>
    </GroupPage>
  )
}


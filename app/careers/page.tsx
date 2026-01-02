import { GroupPage } from "@/components/templates/group-page"

export default function CareersPage() {
  return (
    <GroupPage
      title="Careers"
      subtitle="Join Our Team"
    >
      <div>
        <p>
          We are always looking for talented individuals to join our team. If you are passionate about logistics and shipping, we would love to hear from you.
        </p>
        <p>
          Please send your resume to <a href="mailto:hr@twlogistics.com.my" className="text-primary hover:underline">hr@twlogistics.com.my</a> or contact us for more information about current openings.
        </p>
      </div>
    </GroupPage>
  )
}


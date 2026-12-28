import Link from "next/link";
import { LegalPage } from "../components/legal-page";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata("/terms-of-use");

export default function TermsOfUse() {
  return (
    <LegalPage
      title="Terms of Use"
      introduction="These terms apply when you use the CareerPilot mobile app or website. By using either service, you agree to these terms."
      sections={[
        {
          id: "service",
          heading: "What CareerPilot provides",
          content: (
            <p>
              CareerPilot is a free career preparation tool. You can prepare
              documents, record applications, practice interviews and compare
              job offers. CareerPilot does not recruit for employers, submit
              applications on your behalf or guarantee an interview, offer or
              salary.
            </p>
          ),
        },
        {
          id: "responsibilities",
          heading: "Using CareerPilot responsibly",
          content: (
            <p>
              Use the app and website lawfully. Enter information you have
              permission to use. Do not impersonate another person, misrepresent
              qualifications, distribute harmful files or interfere with other
              people’s access to the service.
            </p>
          ),
        },
        {
          id: "documents",
          heading: "Your documents and content",
          content: (
            <>
              <p>
                You keep your rights to the information and original material
                you enter. You may edit, export and share resumes and cover
                letters you create with CareerPilot. Review names, dates,
                qualifications and suggested text before sending anything to an
                employer.
              </p>
              <p>
                CareerPilot’s software, designs and branding remain the property
                of their respective owners. Permission to use the service does
                not grant permission to resell it or present it as your own
                product.
              </p>
            </>
          ),
        },
        {
          id: "estimates",
          heading: "Estimates and suggestions",
          content: (
            <>
              <p>
                The salary calculator estimates take-home pay using the inputs
                and assumptions in the app. Employer policies, contribution
                schedules and tax rules can change. Verify actual pay and
                deductions with the employer or a qualified professional before
                deciding on an offer.
              </p>
              <p>
                Readiness indicators describe preparation activities. They do
                not predict hiring outcomes. Review suggested tasks and
                interview dates yourself. Device settings may delay or prevent
                reminders.
              </p>
            </>
          ),
        },
        {
          id: "files",
          heading: "Local files and backups",
          content: (
            <p>
              You are responsible for safeguarding your device and exported
              files. Keep a private backup before clearing data, importing
              another workspace or uninstalling the app. See our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link> for storage,
              sharing and deletion details.
            </p>
          ),
        },
        {
          id: "links",
          heading: "External resources",
          content: (
            <p>
              Job boards, employers, government resources and download providers
              operate independently. Their own terms apply when you visit them.
              A link does not verify a vacancy or recruiter. Check the source
              before sharing personal information or paying a fee.
            </p>
          ),
        },
        {
          id: "availability",
          heading: "Availability and changes",
          content: (
            <>
              <p>
                Features may vary by device and software version. CareerPilot
                cannot guarantee uninterrupted access or error-free results.
                Nothing in these terms limits rights or remedies that applicable
                law protects.
              </p>
              <p>
                You can stop using CareerPilot at any time. If these terms
                change, we will post the revised version here with an updated
                date.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}

import { LegalPage } from "../components/legal-page";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata("/privacy-policy");

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      introduction="This policy covers the CareerPilot mobile app and website. You can use the app without an account. Your career workspace is saved on your device."
      sections={[
        {
          id: "workspace",
          heading: "Your career information",
          content: (
            <>
              <p>
                You choose which details to enter. CareerPilot uses your name,
                contact details, education, work history and skills to build
                your profile, resume and cover letters.
              </p>
              <p>
                The app uses application records and interview dates to organize
                your calendar. It saves practice answers, goals and tasks so you
                can continue later. Salary and deduction amounts are used to
                estimate pay and compare offers.
              </p>
              <p>
                CareerPilot does not upload this workspace to a CareerPilot
                server or sell it to advertisers.
              </p>
            </>
          ),
        },
        {
          id: "storage",
          heading: "Storage and Private mode",
          content: (
            <>
              <p>
                The app keeps your workspace in local storage without adding its
                own encryption. Private mode hides your name and employer on the
                Home screen. Anyone able to open the app can still read details
                on other screens.
              </p>
              <p>
                Protect your device with a screen lock. Avoid entering
                government ID numbers, passwords or bank account details. Your
                device’s own backup settings may affect where copies of app data
                are kept.
              </p>
            </>
          ),
        },
        {
          id: "device",
          heading: "Reminders and task planning",
          content: (
            <>
              <p>
                If you allow notifications, CareerPilot can schedule interview
                reminders on your device. Your lock screen may display reminder
                details. You can change notification permissions and preview
                settings in your device settings.
              </p>
              <p>
                On supported iPhones, choosing Organize task sends the note and
                current date to Apple’s on-device model to suggest a plan. The
                input note is temporary. The task details you choose to save
                stay in your workspace.
              </p>
            </>
          ),
        },
        {
          id: "sharing",
          heading: "Sharing and backups",
          content: (
            <>
              <p>
                When you export a PDF or share a file, you choose its
                destination. The recipient or service you select may keep its
                own copy. Check the contents and destination before sharing.
              </p>
              <p>
                Export backup creates an unencrypted JSON file containing your
                workspace. Save it somewhere private. Importing a backup
                replaces your current workspace after confirmation.
              </p>
            </>
          ),
        },
        {
          id: "deletion",
          heading: "Access and deletion",
          content: (
            <>
              <p>
                You can review and edit saved details within the app. Data stays
                on the device until you change, replace or clear it, or the
                device removes it.
              </p>
              <p>
                Open Profile → Settings → Backups and data. Choose Export backup
                to keep a copy or Clear local data to remove the workspace.
                Delete exported files and device backups separately. CareerPilot
                cannot retrieve a deleted workspace from a server.
              </p>
            </>
          ),
        },
        {
          id: "website",
          heading: "Website and outside services",
          content: (
            <>
              <p>
                The website shows sample screens. It does not read your mobile
                workspace or ask you to upload a resume. The site does not use
                advertising trackers. To deliver and secure the site, the
                hosting provider may process request details such as your IP
                address, browser, requested page and time of access. Log
                retention depends on the hosting configuration.
              </p>
              <p>
                When you open a download link, job board or other external
                resource, the destination receives your request and handles
                information under its own privacy policy.
              </p>
            </>
          ),
        },
        {
          id: "rights",
          heading: "Your privacy rights",
          content: (
            <>
              <p>
                Depending on the circumstances, the Philippine{" "}
                <a href="https://privacy.gov.ph/data-privacy-act/">
                  Data Privacy Act of 2012
                </a>{" "}
                gives you rights to information, access, correction, objection,
                portability and erasure or blocking. You can also{" "}
                <a href="https://privacy.gov.ph/filing-a-complaint/">
                  file a complaint with the National Privacy Commission
                </a>
                .
              </p>
              <p>
                We will update this page and its revision date when our data
                practices change.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}

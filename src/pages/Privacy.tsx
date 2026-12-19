import { Link } from 'react-router-dom'

import LegalPage, { LegalSection, legalLink } from '@/components/LegalPage'
import { contactEmail } from '@/data/site'

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      updated="19 December 2026"
      intro={
        <p>
          This policy covers the tabaco.id website and the{' '}
          <Link className={legalLink} to="/zenmindcabin">
            Zen Mind Cabin Uploader
          </Link>{' '}
          app, operated by Tabaco Digital Technology. It explains what Google user data the app accesses, how it is
          used and stored, and how to revoke access.
        </p>
      }
    >
      <LegalSection title="Who uses the app">
        <p>
          Zen Mind Cabin Uploader is a private tool. It is used only by the owner of the Zen Mind Cabin YouTube
          channel to publish videos to that channel. It is not offered to the public and does not access any other
          person&apos;s Google account.
        </p>
      </LegalSection>

      <LegalSection title="Google user data the app accesses">
        <p>
          With the owner&apos;s consent, the app uses the YouTube Data API scope{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">https://www.googleapis.com/auth/youtube.force-ssl</code>{' '}
          to:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>read the authorised channel&apos;s ID and title, to confirm it is publishing to the right channel;</li>
          <li>upload videos and set their title, description, tags, thumbnail, privacy and synthetic-content label;</li>
          <li>read the status of videos it uploaded (privacy, upload/processing state, duration);</li>
          <li>update or delete videos it uploaded, when the owner asks for a correction.</li>
        </ul>
        <p>
          The app does not read comments, subscribers, viewing history, analytics, email, contacts or any other
          Google data.
        </p>
      </LegalSection>

      <LegalSection title="How the data is used">
        <p>
          Google user data is used only to provide the features above: publishing and maintaining videos on the
          owner&apos;s own channel. It is not sold, not used for advertising, not shared with third parties, and not
          used to train AI or machine-learning models.
        </p>
        <p>
          Zen Mind Cabin Uploader&apos;s use and transfer of information received from Google APIs adheres to the{' '}
          <a className={legalLink} href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </LegalSection>

      <LegalSection title="Storage and security">
        <p>
          The OAuth access and refresh tokens are stored only on the owner&apos;s own computer, in a file readable by
          the owner&apos;s user account alone. They are never sent to tabaco.id or to any other server except
          Google&apos;s. Video IDs and public video URLs are kept in local production logs and may be listed publicly
          in the tabaco.id ambience catalog, because those videos are already public on YouTube.
        </p>
      </LegalSection>

      <LegalSection title="Retention, deletion and revoking access">
        <p>
          Tokens are kept until access is revoked or replaced. Access can be revoked at any time from{' '}
          <a className={legalLink} href="https://myaccount.google.com/permissions">
            Google Account → Third-party connections
          </a>
          . Deleting the local token file also removes the app&apos;s access. To have local logs deleted, contact us
          at the address below.
        </p>
      </LegalSection>

      <LegalSection title="YouTube and Google">
        <p>
          The app uses YouTube API Services. By using it, you also agree to the{' '}
          <a className={legalLink} href="https://www.youtube.com/t/terms">
            YouTube Terms of Service
          </a>
          , and Google&apos;s handling of data is described in the{' '}
          <a className={legalLink} href="https://policies.google.com/privacy">
            Google Privacy Policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="The tabaco.id website">
        <p>
          The website has no user accounts and sets no tracking cookies of its own. Embedded YouTube players are
          loaded from youtube-nocookie.com. Standard hosting logs (such as IP address and user agent) may be kept by
          our hosting provider for security and operations.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We will update this page if these practices change. Questions:{' '}
          <a className={legalLink} href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}

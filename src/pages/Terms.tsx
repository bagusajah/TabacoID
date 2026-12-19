import { Link } from 'react-router-dom'

import LegalPage, { LegalSection, legalLink } from '@/components/LegalPage'
import { contactEmail } from '@/data/site'

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms of Service"
      title="Terms of Service"
      updated="19 December 2026"
      intro={
        <p>
          These terms apply to the tabaco.id website and the{' '}
          <Link className={legalLink} to="/zenmindcabin">
            Zen Mind Cabin Uploader
          </Link>{' '}
          app, operated by Tabaco Digital Technology.
        </p>
      }
    >
      <LegalSection title="The app">
        <p>
          Zen Mind Cabin Uploader is a private tool used by the owner of the Zen Mind Cabin YouTube channel to
          produce and publish videos to that channel. It is not offered as a service to other users.
        </p>
      </LegalSection>

      <LegalSection title="YouTube">
        <p>
          The app uses YouTube API Services. Its use is subject to the{' '}
          <a className={legalLink} href="https://www.youtube.com/t/terms">
            YouTube Terms of Service
          </a>{' '}
          and the{' '}
          <a className={legalLink} href="https://policies.google.com/privacy">
            Google Privacy Policy
          </a>
          . How the app handles Google user data is described in our{' '}
          <Link className={legalLink} to="/privacy">
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Content">
        <p>
          Videos published by the app are AI-generated ambience content and are labelled as altered or synthetic on
          YouTube. They are provided for relaxation, sleep, study and focus, as is, without any warranty.
        </p>
      </LegalSection>

      <LegalSection title="Website">
        <p>
          Content on tabaco.id is provided for information. We may change or remove pages at any time. To the
          extent permitted by law, we are not liable for any loss arising from use of the website or the videos.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          <a className={legalLink} href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        </p>
      </LegalSection>
    </LegalPage>
  )
}

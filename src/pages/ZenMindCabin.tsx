import { Link } from 'react-router-dom'

import LegalPage, { LegalSection, legalLink } from '@/components/LegalPage'
import { contactEmail } from '@/data/site'

const channelUrl = 'https://www.youtube.com/@ZenMindCabin'

export default function ZenMindCabinPage() {
  return (
    <LegalPage
      eyebrow="Zen Mind Cabin Uploader"
      title="Zen Mind Cabin — automated ambience publishing"
      intro={
        <p>
          Zen Mind Cabin Uploader is the private production tool behind the{' '}
          <a className={legalLink} href={channelUrl}>
            Zen Mind Cabin
          </a>{' '}
          YouTube channel. It produces calm ambience videos for sleep, study and focus, and publishes them to that
          one channel on behalf of its owner.
        </p>
      }
    >
      <LegalSection title="What the app does">
        <p>Once a day, the app runs an automated production pipeline:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>generates an AI-created scene (still image, short looping motion clip and ambient sound beds);</li>
          <li>assembles three videos: a 30-second Short, a 20-minute video and an 8-hour video;</li>
          <li>
            uploads them to the Zen Mind Cabin channel with title, description, tags and thumbnail, labelled as
            altered or synthetic content;
          </li>
          <li>checks that each upload is public and processed, and lists it in the{' '}
            <Link className={legalLink} to="/ambience">
              ambience catalog
            </Link>
            .
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Google / YouTube access">
        <p>
          The app signs in with Google OAuth and requests the YouTube Data API scope{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">youtube.force-ssl</code>. It is used only by
          the channel owner, on the owner&apos;s own channel, to upload videos, set their metadata and thumbnails, and
          read their upload and processing status. It does not access any other user&apos;s data.
        </p>
        <p>
          Details are in the{' '}
          <Link className={legalLink} to="/privacy">
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link className={legalLink} to="/terms">
            Terms of Service
          </Link>
          . Use of YouTube is also subject to the{' '}
          <a className={legalLink} href="https://www.youtube.com/t/terms">
            YouTube Terms of Service
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about the app:{' '}
          <a className={legalLink} href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          .
        </p>
      </LegalSection>

      <div className="flex flex-wrap gap-3 pt-2">
        <a className="button-primary" href={channelUrl}>
          Visit the channel
        </a>
        <Link className="button-secondary" to="/privacy">
          Privacy Policy
        </Link>
        <Link className="button-secondary" to="/terms">
          Terms of Service
        </Link>
      </div>
    </LegalPage>
  )
}

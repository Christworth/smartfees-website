import type { Metadata } from 'next'

import { appLinks } from '@/lib/appLinks'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Get the app',
  description: 'Download the Smart Fees app from Google Play to pay school fees and keep every receipt.',
}

const defaultSteps = [
  'Open Google Play on your Android phone, or scan the QR code.',
  'Search for “Smart Fees”, or tap the button on this page.',
  'Tap Install, then open the app and sign in.',
]

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3.5v17a.5.5 0 0 0 .77.42l13.2-8.5a.5.5 0 0 0 0-.84L5.77 3.08A.5.5 0 0 0 5 3.5z" fill="currentColor" />
    </svg>
  )
}

export default async function DownloadPage() {
  const payload = await getPayloadClient()
  const app = await payload.findGlobal({ slug: 'app-links', depth: 1 })
  const { googlePlayUrl, appStoreUrl, apk, qr } = appLinks(app)
  const steps = app.installSteps?.length ? app.installSteps.map((s) => s.step) : defaultSteps

  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap download-head">
          <div>
            <h1>Get the Smart Fees app.</h1>
            <p>Pay school fees, keep every receipt and check your balance, from your phone.</p>
            <div className="app-badges">
              <a className="button header-cta" href={googlePlayUrl} rel="noopener">
                <PlayIcon />
                Get it on Google Play
              </a>
              {appStoreUrl && (
                <a className="button header-cta" href={appStoreUrl} rel="noopener">
                  Download on the App Store
                </a>
              )}
              {apk && (
                <a className="button button-line" href={apk} download>
                  Download for Android (APK)
                </a>
              )}
            </div>
            <p className="download-note">
              For Android phones.{appStoreUrl ? '' : ' An iPhone version is not available yet.'}
              {app.currentVersion ? ` Version ${app.currentVersion}.` : ''}
            </p>
          </div>
          {qr && (
            <figure className="qr">
              <img src={qr} alt="QR code that opens the Smart Fees app on Google Play" width={200} height={200} />
              <figcaption>Scan with your phone camera</figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="section section-yellow">
        <div className="wrap two-col">
          <div>
            <h2 style={{ marginBottom: 24 }}>How to install</h2>
            <ol className="stubs install-steps">
              {steps.map((s) => (
                <li className="stub" key={s}>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 style={{ marginBottom: 16, fontSize: '1.6rem' }}>Stay safe</h2>
            <p>
              Only install Smart Fees from Google Play or this page. Smartfees will never ask for your
              mobile money or bank PIN.
            </p>
            {app.releaseNotes && (
              <>
                <h2 style={{ margin: '32px 0 12px', fontSize: '1.6rem' }}>What&apos;s new</h2>
                <p>{app.releaseNotes}</p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

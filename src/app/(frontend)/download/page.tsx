import type { Metadata } from 'next'

import { getPayloadClient, mediaUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Download the app' }

export default async function DownloadPage() {
  const payload = await getPayloadClient()
  const app = await payload.findGlobal({ slug: 'app-links', depth: 1 })
  const apk = app.apkFile && typeof app.apkFile !== 'number' ? app.apkFile.url : null
  const qr = mediaUrl(app.qrCode, 'card')
  const hasAny = app.googlePlayUrl || app.appStoreUrl || apk

  return (
    <section className="section">
      <div className="wrap">
        <h1>Get the Smartfees app</h1>
        <p className="muted">Pay school fees, see receipts and track balances from your phone.</p>
        {!hasAny && <p>The app download is coming soon.</p>}
        <div className="hero-actions">
          {app.googlePlayUrl && (
            <a className="button" href={app.googlePlayUrl} rel="noopener">
              Get it on Google Play
            </a>
          )}
          {app.appStoreUrl && (
            <a className="button" href={app.appStoreUrl} rel="noopener">
              Download on the App Store
            </a>
          )}
          {apk && (
            <a className="button button-ghost" href={apk} download>
              Download for Android (APK)
            </a>
          )}
        </div>
        {app.currentVersion && <p className="muted">Current version: {app.currentVersion}</p>}
        {qr && (
          <div style={{ maxWidth: 220, marginTop: 24 }}>
            <img src={qr} alt="QR code to download the Smartfees app" />
          </div>
        )}
        {app.installSteps && app.installSteps.length > 0 && (
          <>
            <h2 style={{ marginTop: 40 }}>How to install</h2>
            <ol>
              {app.installSteps.map((s) => (
                <li key={s.id}>{s.step}</li>
              ))}
            </ol>
          </>
        )}
        {app.releaseNotes && (
          <>
            <h2>What&apos;s new</h2>
            <p>{app.releaseNotes}</p>
          </>
        )}
      </div>
    </section>
  )
}

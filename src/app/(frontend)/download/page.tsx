import type { Metadata } from 'next'

import { getPayloadClient, mediaUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Get the app' }

export default async function DownloadPage() {
  const payload = await getPayloadClient()
  const app = await payload.findGlobal({ slug: 'app-links', depth: 1 })
  const apk = app.apkFile && typeof app.apkFile !== 'number' ? app.apkFile.url : null
  const qr = mediaUrl(app.qrCode, 'card')
  const hasAny = app.googlePlayUrl || app.appStoreUrl || apk

  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Get the Smartfees app.</h1>
          <p>Pay school fees, keep every receipt and check your balance, from your phone.</p>
          <div className="app-badges">
            {app.googlePlayUrl && <a className="button header-cta" href={app.googlePlayUrl} rel="noopener">Get it on Google Play</a>}
            {app.appStoreUrl && <a className="button header-cta" href={app.appStoreUrl} rel="noopener">Download on the App Store</a>}
            {apk && <a className="button button-line" href={apk} download>Download for Android (APK)</a>}
          </div>
          {!hasAny && <p>The app download opens soon.</p>}
          {app.currentVersion && <p className="num" style={{ fontSize: '0.95rem' }}>Version {app.currentVersion}</p>}
        </div>
      </section>
      {(qr || app.installSteps?.length || app.releaseNotes) && (
        <section className="section section-yellow">
          <div className="wrap two-col">
            <div>
              {app.installSteps && app.installSteps.length > 0 && (
                <>
                  <h2 style={{ marginBottom: 24 }}>How to install</h2>
                  <ol className="stubs" style={{ listStyle: 'none', margin: 0, padding: 0, gridTemplateColumns: '1fr', gap: 20 }}>
                    {app.installSteps.map((s) => <li className="stub" key={s.id} style={{ borderLeft: 0, paddingLeft: 0 }}><p>{s.step}</p></li>)}
                  </ol>
                </>
              )}
              {app.releaseNotes && (<><h2 style={{ margin: '32px 0 12px', fontSize: '1.6rem' }}>What&apos;s new</h2><p>{app.releaseNotes}</p></>)}
            </div>
            {qr && <div className="qr"><img src={qr} alt="QR code to download the Smartfees app" /></div>}
          </div>
        </section>
      )}
    </>
  )
}

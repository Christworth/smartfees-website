import type { AppLink } from '@/payload-types'

/** Used until staff fill in Content → App download in the admin. */
export const DEFAULT_GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=smartfees.school.app'

export function appLinks(app: AppLink) {
  const googlePlayUrl = app.googlePlayUrl || DEFAULT_GOOGLE_PLAY_URL
  const apk = app.apkFile && typeof app.apkFile !== 'number' ? app.apkFile.url : null
  const uploadedQr =
    app.qrCode && typeof app.qrCode !== 'number' ? app.qrCode.sizes?.card?.url || app.qrCode.url : null
  // The built-in QR code points at the default Google Play link only.
  const qr = uploadedQr || (googlePlayUrl === DEFAULT_GOOGLE_PLAY_URL ? '/app-qr-google-play.png' : null)
  return { googlePlayUrl, appStoreUrl: app.appStoreUrl || null, apk, qr }
}

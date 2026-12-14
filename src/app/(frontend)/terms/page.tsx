import type { Metadata } from 'next'
import Link from 'next/link'

import { LEGAL } from '@/lib/legal'

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The terms for using the Smartfees website, app and school fee payment service in Malawi.',
}

const mail = (email: string) => <a href={`mailto:${email}`}>{email}</a>

export default function TermsPage() {
  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Terms of use</h1>
          <p>The terms for using the Smartfees website, app and school fee payment service.</p>
          <p className="num" style={{ fontSize: '0.95rem', marginTop: 12 }}>
            Last updated {LEGAL.lastUpdated}
          </p>
        </div>
      </section>

      <section className="section section-leaf">
        <div className="wrap legal">
          <nav className="legal-toc" aria-label="On this page">
            <p className="legal-toc-title">On this page</p>
            <ol>
              <li><a href="#about">About these terms</a></li>
              <li><a href="#service">The Smartfees service</a></li>
              <li><a href="#payments">Payments</a></li>
              <li><a href="#fees-refunds">School fees and refunds</a></li>
              <li><a href="#accounts">Accounts and security</a></li>
              <li><a href="#use">Acceptable use</a></li>
              <li><a href="#availability">Accuracy and availability</a></li>
              <li><a href="#ip">Intellectual property</a></li>
              <li><a href="#liability">Liability</a></li>
              <li><a href="#changes">Changes and suspension</a></li>
              <li><a href="#law">Governing law</a></li>
              <li><a href="#contact">Contact</a></li>
            </ol>
          </nav>

          <div className="prose">
            <h2 id="about">1. About these terms</h2>
            <p>
              These terms apply when you use the smartfees.mw website, the Smartfees app or the
              Smartfees service. Smartfees is provided by {LEGAL.company}, a company registered in{' '}
              {LEGAL.country} (registration number {LEGAL.registration}). By using Smartfees you agree to
              these terms. Schools that use Smartfees also sign a separate service agreement with us;
              where it differs from these terms, the school agreement applies to the school.
            </p>
            <p>
              How we handle personal data is explained in our{' '}
              <Link href="/privacy">Privacy notice</Link>.
            </p>

            <h2 id="service">2. The Smartfees service</h2>
            <p>
              Smartfees lets parents and guardians pay school fees through mobile money and bank
              channels, issues a receipt for each payment, and gives schools a record of payments for
              each learner. Smartfees is not the school. Each school sets its own fees, payment
              deadlines and fee policies.
            </p>

            <h2 id="payments">3. Payments</h2>
            <ul>
              <li>
                Payments are made through the mobile money operator, bank or payment service provider you
                choose. Their own terms and charges also apply. Any charges will be shown before you
                confirm a payment.
              </li>
              <li>
                A payment is complete only when the provider confirms it. Your Smartfees receipt then
                shows the receipt number, amount, date, learner and school.
              </li>
              <li>
                Check the learner, school and amount before you confirm. If you paid for the wrong
                learner or the wrong amount, contact the school and us straight away.
              </li>
              <li>
                <strong>Smartfees will never ask for your PIN or password.</strong> Never share them with
                anyone.
              </li>
            </ul>

            <h2 id="fees-refunds">4. School fees and refunds</h2>
            <p>
              Fee amounts, discounts, balances and refunds are decided by the school under its own
              policy. To ask for a refund, contact the school. Where a refund is agreed, we will help the
              school and the payment provider return the money to you. If a payment fails or is taken
              twice because of a fault in Smartfees, contact us and we will investigate and help put it
              right.
            </p>

            <h2 id="accounts">5. Accounts and security</h2>
            <p>
              If you have a Smartfees account, keep your login details secret and tell us at once if you
              think someone else has used your account. Schools are responsible for who they give staff
              access to and for keeping learner and fee records up to date.
            </p>

            <h2 id="use">6. Acceptable use</h2>
            <p>You must not:</p>
            <ul>
              <li>use Smartfees for fraud, money laundering or any unlawful purpose;</li>
              <li>pretend to be someone else, or use another person&rsquo;s account or payment details;</li>
              <li>try to break, overload or get around the security of the website, app or systems;</li>
              <li>copy, scrape or resell the service or its content without our written permission.</li>
            </ul>
            <p>We may suspend access where we reasonably believe these rules have been broken.</p>

            <h2 id="availability">7. Accuracy and availability</h2>
            <p>
              We work to keep Smartfees accurate and available, but it may sometimes be interrupted for
              maintenance, faults or reasons outside our control, such as network or power outages or
              problems with a payment provider. Information on the website is general and may change.
            </p>

            <h2 id="ip">8. Intellectual property</h2>
            <p>
              The Smartfees name, logo, software, design and content belong to {LEGAL.company} or its
              licensors. You may use them only to use the service. Partner names and logos belong to
              their owners and are shown with their permission.
            </p>

            <h2 id="liability">9. Liability</h2>
            <p>
              Nothing in these terms takes away rights you have under Malawian law that cannot be
              excluded. As far as the law allows, we are not responsible for losses caused by a payment
              provider, a school&rsquo;s decisions or records, events outside our reasonable control, or
              your failure to follow these terms. Where we are responsible, our liability for a
              payment is limited to the amount of that payment.
            </p>

            <h2 id="changes">10. Changes and suspension</h2>
            <p>
              We may update these terms or the service. The date at the top shows when the terms last
              changed, and we will give notice of important changes. If you keep using Smartfees after a
              change, the new terms apply.
            </p>

            <h2 id="law">11. Governing law</h2>
            <p>
              These terms are governed by the laws of the Republic of Malawi. Any dispute will be
              decided by the courts of Malawi. We will always try to resolve a problem with you
              directly first.
            </p>

            <h2 id="contact">12. Contact</h2>
            <p>
              Questions about these terms: {mail(LEGAL.generalEmail)}. Technical problems or payment
              issues: {mail(LEGAL.privacyEmail)}.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

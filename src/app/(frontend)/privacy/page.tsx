import type { Metadata } from 'next'
import Link from 'next/link'

import { LEGAL } from '@/lib/legal'

export const metadata: Metadata = {
  title: 'Privacy notice',
  description: 'How Smartfees collects, uses and protects personal data under the Malawi Data Protection Act, 2024.',
}

const mail = (email: string) => <a href={`mailto:${email}`}>{email}</a>

export default function PrivacyPage() {
  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Privacy notice</h1>
          <p>
            How Smartfees collects, uses and protects personal data, in line with the Data Protection
            Act, 2024 of Malawi.
          </p>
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
              <li><a href="#who-we-are">Who we are</a></li>
              <li><a href="#our-role">Our role</a></li>
              <li><a href="#what-we-collect">What we collect</a></li>
              <li><a href="#why">Why we use it</a></li>
              <li><a href="#children">Learners and children</a></li>
              <li><a href="#sharing">Who we share it with</a></li>
              <li><a href="#outside-malawi">Data outside Malawi</a></li>
              <li><a href="#retention">How long we keep it</a></li>
              <li><a href="#security">How we protect it</a></li>
              <li><a href="#rights">Your rights</a></li>
              <li><a href="#complaints">Complaints</a></li>
              <li><a href="#cookies">Cookies</a></li>
              <li><a href="#changes">Changes</a></li>
            </ol>
          </nav>

          <div className="prose">
            <h2 id="who-we-are">1. Who we are</h2>
            <p>
              Smartfees is a school fee payment service provided by {LEGAL.company}, a company registered
              in {LEGAL.country} (registration number {LEGAL.registration}). In this notice,
              &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;Smartfees&rdquo; mean {LEGAL.company}.
            </p>
            <p>
              For any question about your personal data, or to use your rights, email{' '}
              {mail(LEGAL.privacyEmail)}.
            </p>
            <p>
              This notice covers the smartfees.mw website, the Smartfees app and the Smartfees service
              used by schools, parents and guardians.
            </p>

            <h2 id="our-role">2. Our role</h2>
            <ul>
              <li>
                <strong>When you use our website or contact us</strong>, we decide how your data is
                used. We are the <em>data controller</em>.
              </li>
              <li>
                <strong>When a school uses Smartfees to collect fees</strong>, the school decides which
                learners and fees are recorded. For those records the school is the data controller and
                we process the data on its behalf as its <em>data processor</em>, under a written
                agreement with the school.
              </li>
            </ul>

            <h2 id="what-we-collect">3. What we collect</h2>
            <ul>
              <li>
                <strong>Enquiries and demo requests:</strong> your name, school or organisation, role,
                phone number, email address, district and your message.
              </li>
              <li>
                <strong>Parents and guardians:</strong> your name and phone number; the learner&rsquo;s
                name, school, class and learner number; amounts paid, dates, the payment channel used,
                transaction references and receipts.
              </li>
              <li>
                <strong>School staff:</strong> name, role, work email and phone number, and the
                activity on your Smartfees account.
              </li>
              <li>
                <strong>Technical data:</strong> IP address, device and browser type, and server logs
                needed to run and secure the service.
              </li>
            </ul>
            <p>
              <strong>We never ask for, and never store, your mobile money or bank PIN or password.</strong>{' '}
              Anyone who asks for your PIN in the name of Smartfees is not from Smartfees.
            </p>
            <p>
              We do not intentionally collect sensitive personal data, such as health information,
              religion, ethnic origin, political opinions or biometric data.
            </p>

            <h2 id="why">4. Why we use it, and our legal basis</h2>
            <p>We only process personal data where the Data Protection Act, 2024 allows it:</p>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Purpose</th>
                    <th scope="col">Legal basis</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Answer your enquiry and arrange a demo</td>
                    <td>Steps you asked for before a contract, and our legitimate interest in responding</td>
                  </tr>
                  <tr>
                    <td>Record fee payments, issue receipts and show balances</td>
                    <td>Performing our contract with you or your school</td>
                  </tr>
                  <tr>
                    <td>Keep financial and transaction records</td>
                    <td>Compliance with legal obligations</td>
                  </tr>
                  <tr>
                    <td>Keep the service secure, prevent fraud and fix faults</td>
                    <td>Our legitimate interest in a safe, working service</td>
                  </tr>
                  <tr>
                    <td>Send news or offers about Smartfees</td>
                    <td>Your consent, which you can withdraw at any time</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              We use personal data only for the purpose it was collected for, collect only what we need,
              and keep it accurate. We do not make decisions about you based solely on automated
              processing, including profiling.
            </p>

            <h2 id="children">5. Learners and children</h2>
            <p>
              Learners under 18 are children under the Act. We receive learners&rsquo; details from their
              school, or from a parent or guardian, only to record and receipt fee payments. A parent or
              legal guardian exercises the learner&rsquo;s rights on their behalf. Where consent is
              needed for a child, we ask the parent or guardian and take reasonable steps to confirm who
              they are. The website and app are not meant for children to use on their own.
            </p>

            <h2 id="sharing">6. Who we share it with</h2>
            <p>We do not sell personal data. We share it only when needed:</p>
            <ul>
              <li><strong>Your child&rsquo;s school</strong>, so it can see and reconcile fee payments.</li>
              <li>
                <strong>Payment providers</strong> you choose to pay through, such as mobile money
                operators, banks and payment service providers, to complete the payment.
              </li>
              <li>
                <strong>Service providers</strong> who help us run Smartfees, such as hosting and email
                providers. They act on our instructions and must keep the data secure.
              </li>
              <li>
                <strong>Authorities</strong>, when Malawian law requires it, or to protect people from
                fraud or harm.
              </li>
            </ul>

            <h2 id="outside-malawi">7. Data stored outside Malawi</h2>
            <p>
              Our servers are hosted by a data centre provider in the European Union, so personal data
              is transferred outside Malawi. We only do this where the Act allows it: the data is
              protected by law and by contract to a standard at least equal to the Act, and the transfer
              is needed to provide the service you or your school asked for. We keep a record of the
              basis for each transfer.
            </p>

            <h2 id="retention">8. How long we keep it</h2>
            <ul>
              <li>Enquiries and demo requests: up to 24 months after our last contact, unless you become a customer.</li>
              <li>
                Payment records and receipts: for as long as the school&rsquo;s agreement with us
                requires, and for as long as Malawian law requires financial records to be kept.
              </li>
              <li>Server logs: up to 12 months.</li>
            </ul>
            <p>After that, we delete the data or make it anonymous.</p>

            <h2 id="security">9. How we protect it</h2>
            <p>
              We use encrypted connections (HTTPS), access controls by role, strong passwords, regular
              backups and limited staff access. If a personal data breach happens, we will notify the
              Data Protection Authority within 72 hours of becoming aware of it, and tell the people
              affected without delay where it is likely to put them at high risk.
            </p>

            <h2 id="rights">10. Your rights</h2>
            <p>Under the Data Protection Act, 2024 you have the right to:</p>
            <ul>
              <li><strong>Access</strong> your personal data and get a copy. We reply within 30 days.</li>
              <li>
                <strong>Correct</strong> data that is wrong or incomplete. We reply within 14 days.
              </li>
              <li><strong>Delete</strong> your data where there is no longer a good reason to keep it.</li>
              <li><strong>Restrict</strong> or <strong>object to</strong> how we use your data, including for marketing.</li>
              <li>
                <strong>Receive</strong> your data in a machine-readable format, or have it sent to
                another provider. We reply within 30 days.
              </li>
              <li><strong>Withdraw consent</strong> at any time, where we rely on consent.</li>
              <li>
                <strong>Not be subject to decisions made solely by automated processing</strong> that
                significantly affect you.
              </li>
            </ul>
            <p>
              To use any of these rights, email {mail(LEGAL.privacyEmail)}. We may ask you to confirm
              your identity first. For learner and fee records held for a school, you can also ask the
              school directly; we will help the school respond.
            </p>

            <h2 id="complaints">11. Complaints</h2>
            <p>
              If you are unhappy with how we handle your data, please contact us first at{' '}
              {mail(LEGAL.privacyEmail)} so we can put it right. You also have the right to complain in
              writing to the Data Protection Authority, the Malawi Communications Regulatory Authority
              (MACRA). Complaints should be made within 90 days.
            </p>

            <h2 id="cookies">12. Cookies</h2>
            <p>
              The website uses only cookies that are needed for it to work, such as keeping staff signed
              in to the admin area. We do not use advertising or tracking cookies. If this changes, we
              will update this notice and ask for your consent where required.
            </p>

            <h2 id="changes">13. Changes to this notice</h2>
            <p>
              We may update this notice. The date at the top shows when it last changed. We will tell
              schools and app users about important changes. See also our{' '}
              <Link href="/terms">Terms of use</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

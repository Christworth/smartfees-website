import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Seeds the Term 1, 2027 tuition draw so it appears on every copy of the site
 * (test and live). It starts inactive: an editor ticks "Show on the website"
 * in the admin once the MAGLA permit is in hand. On the test site, tick it to preview.
 */
const SLUG = 'term-1-2027-tuition-draw'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const existing = await payload.find({
    collection: 'promotions',
    where: { slug: { equals: SLUG } },
    limit: 1,
    req,
  })
  if (existing.totalDocs > 0) return

  await payload.create({
    collection: 'promotions',
    req,
    data: {
      title: 'Term 1, 2027 tuition draw',
      slug: SLUG,
      active: false,
      displayOrder: 10,
      headline: 'Pay Term 1 fees with Smartfees. Win up to 20% off Term 2 tuition.',
      summary:
        'Pay all of your child’s Term 1, 2027 school fees through Smartfees and they are entered in a draw at the end of term. Learners drawn get up to 20% of their Term 2 tuition paid by Smart Technologies Ltd, from a fund of up to MWK 1,000,000.',
      bannerText: 'Pay Term 1, 2027 fees with Smartfees and your child could win up to 20% off Term 2 tuition.',
      fundAmount: 1000000,
      maxPercent: 20,
      keyFacts: [
        { label: 'Pay in full by', value: 'Last day of Term 1, 2027' },
        { label: 'Draw', value: 'End of Term 1, 2027' },
        { label: 'Benefit', value: 'Up to 20% of Term 2 tuition' },
        { label: 'Fund', value: 'Up to MWK 1,000,000' },
      ],
      steps: [
        {
          title: 'Check your school',
          text: 'Your child’s school must be on Smartfees. Find it on our schools page, or ask the school to join.',
        },
        {
          title: 'Pay all Term 1 fees through Smartfees',
          text: 'Register on Smartfees and pay every Term 1, 2027 fee payment through it, until the balance is cleared.',
        },
        {
          title: 'You are entered automatically',
          text: 'Each learner whose Term 1 fees are fully paid through Smartfees gets one entry. There is nothing extra to pay.',
        },
        {
          title: 'Winners get up to 20% off Term 2 tuition',
          text: 'After the draw, Smart Technologies pays the award straight to the school against the learner’s Term 2 tuition.',
        },
      ],
      terms: [
        {
          text: 'The promoter is Smart Technologies Ltd, a company registered in Malawi (registration number COY-ABUBYMP) (“Smart Technologies”, “we”). The promotion is called the “Term 1, 2027 tuition draw”.',
        },
        {
          text: 'The promotion runs during the first school term that begins in 2027 at the learner’s school (“Term 1, 2027”), as set by that school’s calendar.',
        },
        {
          text: 'The promotion is open to parents and legal guardians of learners enrolled at a school that is onboarded and live on Smartfees during Term 1, 2027. Schools not on Smartfees are not part of the promotion.',
        },
        {
          text: 'To qualify, the parent or guardian must be registered on Smartfees and must pay all of the learner’s Term 1, 2027 school fees through Smartfees, with the full Term 1 balance cleared by the last day of Term 1, 2027, as shown in the school’s records on Smartfees. If any part of the Term 1 fees is paid outside Smartfees (for example in cash, by bank slip or by direct transfer to the school), the learner does not qualify.',
        },
        {
          text: 'Each qualifying learner receives one entry automatically. No purchase or payment is needed to enter beyond the school fees themselves, and Smartfees adds no charge for taking part.',
        },
        {
          text: 'Directors and employees of Smart Technologies Ltd, people involved in running the draw, and members of their immediate households are not eligible.',
        },
        {
          text: 'The draw will be held by random selection after the end of Term 1, 2027, on a date announced on this page, in the presence of an independent witness. A record of the draw will be kept.',
        },
        {
          text: 'Each learner drawn receives an award of up to 20% of that learner’s Term 2, 2027 tuition fee, as set by the school. The award covers tuition only. It does not cover boarding, meals, transport, uniforms, books, examination fees, development levies or any other charges.',
        },
        {
          text: 'The total fund for the promotion is up to MWK 1,000,000. Learners are drawn one at a time and each receives 20% of their Term 2, 2027 tuition until the fund is used up. If the fund remaining for the last learner drawn is less than 20% of their tuition, that learner receives the remaining amount. The number of learners who benefit therefore depends on the tuition fees of the learners drawn.',
        },
        {
          text: 'Smart Technologies pays the award directly to the learner’s school as a credit against the learner’s Term 2, 2027 tuition. The award is not paid in cash, cannot be exchanged or transferred to another learner, and cannot be carried over to a later term.',
        },
        {
          text: 'We will contact the parent or guardian of each learner drawn through the phone number registered on Smartfees within 7 days of the draw, and inform the school. If we cannot reach a parent or guardian within 14 days of the draw, if the entry does not meet these terms, or if the learner is no longer enrolled at the school for Term 2, 2027, the award lapses and another learner is drawn.',
        },
        {
          text: 'Winners’ names will only be published with the written consent of the parent or guardian, and then only the learner’s first name and school. Personal data is used only to run this promotion, in line with our Privacy notice.',
        },
        {
          text: 'We may change, suspend or cancel the promotion if required by law or by circumstances beyond our reasonable control. Any change will be posted on this page, and awards already confirmed will be honoured.',
        },
        {
          text: 'These terms are governed by the laws of Malawi. Questions about the promotion can be sent to info@smarttechnologies.tech.',
        },
      ],
    },
  })
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: 'promotions', where: { slug: { equals: SLUG } }, req })
}

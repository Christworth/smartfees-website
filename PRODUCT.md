# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: schools in Malawi.** Proprietors, head teachers and bursars of private and public primary and secondary schools, deciding whether to collect fees through Smartfees. They are often busy, checking on a phone or a shared office computer, and weighing trust, cost of change and how parents will react. The home page must win them over first.
- **Secondary: parents and guardians.** People paying school fees, mostly on phones over mobile data, who need to know their school uses Smartfees, how to pay, and that it is safe.
- **Tertiary: partners and funders.** Mobile money operators, banks, technology partners and investors checking credibility.

## Product Purpose

Smartfees is a school-fee payment platform by Smart Technologies Ltd (Malawi). Parents pay fees through mobile money and banks; schools see every payment matched to the right learner, with reconciliation and reporting. The website promotes Smartfees in Malawi, signs up schools ("Request a demo"), shows onboarded schools and partners, publishes stories, and points parents to the app. Success: demo requests from schools and app installs from parents.

## Positioning

A Malawian product built for Malawian school fee collection: it works through the channels parents already use (Airtel Money, TNM Mpamba, banks, via OneKhusa and others) and turns scattered cash, deposit slips and mobile money messages into one clear record per learner for the bursar.

## Operating Context

- Most visitors are on Android phones over mobile data; pages must be light and fast.
- Schools today handle fees through cash at the school, bank deposit slips brought in by parents, and mobile money transfers checked by hand.
- Content is managed by Smart Technologies staff in the Payload CMS admin at /admin.

## Capabilities and Constraints

- Stack: Next.js 16 + Payload CMS 3 (PostgreSQL), hosted on a shared Contabo VPS.
- Content types: stories, schools (with consent flag), partners (with written logo approval flag), media, app download links, site settings, enquiries.
- English only at launch.
- Undecided: whether the app is distributed via Google Play, the App Store or a direct APK.

## Brand Commitments

- Name: Smartfees. A product of Smart Technologies Ltd.
- Logo: two interlocking blue shapes forming an "S" (primary blue #4276F0, overlap deep navy #0229AA). Current file is a JPEG on white at `public/logo.png`; SVG and wordmark versions are still to come.
- Voice: plain, warm, confident; Malawian context (kwacha, districts, terms); concrete over vague.
- Compliance: never claim Smartfees is licensed or RBM-approved until the Reserve Bank of Malawi's Letter of No Objection is issued. Partner logos only with written approval; schools listed only with consent.

## Evidence on Hand

- Named schools: onboarded schools willing to be listed exist (names to be entered in the CMS by the team).
- No approved real photos yet, no partner logo approvals yet, no app screenshots yet.
- No usage figures, payment volumes or testimonials: do not invent any.

## Product Principles

1. Win the school first: every page gives a bursar or proprietor a reason and a route to request a demo.
2. Trust is shown, not claimed: real schools, real channels, plain safety messages (Smartfees never asks for your PIN).
3. Built for the phone in a parent's hand: fast on mobile data, readable outdoors, large tap targets.
4. Honest about status: no figures, logos or regulatory claims the team cannot back.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Many visitors use low- to mid-range Android phones in bright light on slow connections.

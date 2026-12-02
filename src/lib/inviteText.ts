// The words of a team invite, and of the "first steps" email for people already on the team. Email it, Text it,
// Share and Send again all use these, so every message says the same thing. The invite carries one link only: the
// join link with the code in it. Written for someone who reads a few plain lines: what the app is, then numbered
// first steps, then the app (phone) and the website (computer). Straight quotes on purpose: the email travels
// inside a mailto: link, and some mail apps cut long ones short (keep each email under about 2,000 characters once
// encoded). Identical in the app and the website.

/**
 * While Supabase's "Confirm email" switch is ON, a new person gets a second email after making their password,
 * and has to tap the link in it. The invite says so. Set this to false the day OHRR switches Confirm email off.
 */
export const SECOND_EMAIL_STEP = true

export const INVITE_SUBJECT = 'Your invitation to the OHRR app'

export interface InviteWords {
  /** The join link with the code in it. The only link in the message. */
  link: string
  /** Who it is for, if known. */
  name?: string | null
  /** Who is sending it, if known: the last line before the rescue's name. */
  from?: string | null
  /** The day the link stops working, already written out ("Nov 25"), if known. */
  linkUntil?: string | null
  /** The last day of their access, already written out, if it has an end. */
  accessUntil?: string | null
}

const firstName = (name?: string | null) => (name ?? '').trim().split(/\s+/)[0] ?? ''

/** The small last line: when the link stops working, and when their access ends if it does. */
function smallPrint(w: InviteWords): string {
  const link = w.linkUntil ? `The link works until ${w.linkUntil}.` : 'The link works for 14 days.'
  return w.accessUntil ? `${link} Your access runs until ${w.accessUntil}.` : link
}

/** What the app is, in two sentences. Both emails open with it. */
const WHAT_IT_IS =
  'What it is: one place for bunnies, donations, the Hop Shop, volunteer hours, events and BunFest. You only see the jobs you have been given.'

/**
 * The guide as PDF files, hosted on the website (public/docs). The emails link the welcome; the guide's pages link
 * both. Remade from /welcome/print whenever the guide or these emails change.
 */
export const WELCOME_PDF = 'https://ohrr-website.pages.dev/docs/Hop-Into-the-App-Welcome.pdf'
export const GUIDE_PDF = 'https://ohrr-website.pages.dev/docs/Hop-Into-the-App-Guide.pdf'

/** Both emails, near the end: the welcome guide for anyone who wants the whole picture (John, 2026-12-02). */
const FEEL_FOR_IT = `Want to get a feel for it all? Read our welcome guide (PDF):\n${WELCOME_PDF}`

/**
 * The app is in a beta test until the board approves it (John, 2026-12-02). Both emails say so, right after
 * what it is, and so do the Welcome page, the staff home screen and the printed guide. Written for someone who has
 * never heard the word: what a beta is, that it is separate from OHRR's real website and today's services, and what
 * to keep doing. "Separate", not "not connected": the app does read the bunny list from RescueGroups.org (read only).
 * Take this out (or change it) the day OHRR goes live, and reprint the guide.
 */
export const BETA_NOTE =
  'Please note: this is a beta, which means a test version of what we plan to use. It is separate from our real website (ohiohouserabbitrescue.org) and the services the rescue uses today. Nothing you do here changes them. For real rescue work, keep doing things the way you do now. We will go live when the board approves it.'

/**
 * The app and the website, for someone on a computer (John, 2026-12-02). Both emails end with it. The website's
 * staff area has the same guide and the same sign-in; the home-screen words are the guide's install card.
 */
const PHONE_OR_COMPUTER = [
  'PHONE OR COMPUTER?',
  'Both work: same sign-in, same guide.',
  `- Phone: the app, at ohrr-app.pages.dev. For a home-screen icon: Settings, then "Put OHRR on your phone."`,
  '- Computer: the website, at ohrr-website.pages.dev/staff.',
].join('\n')

const numbered = (steps: string[]) => steps.map((s, i) => `${i + 1}. ${s}`)
const signOff = (from?: string | null) => `${from?.trim() ? `${from.trim()}\n` : ''}Ohio House Rabbit Rescue`

/** The invite email: what the app is, then the first steps, plain text. */
export function inviteEmailBody(w: InviteWords): string {
  const hi = firstName(w.name)
  const steps = [
    `Tap or click this link:\n${w.link}`,
    'Make a password. Use this email address.',
    ...(SECOND_EMAIL_STEP ? ['A second email will come. Tap the link in it.'] : []),
    `Tap "Start the guide." Level 1, "Look around," takes about five minutes. Practice screens save nothing.`,
  ]
  return [
    `Hi${hi ? ` ${hi}` : ''},`,
    `You're invited to the Ohio House Rabbit Rescue team app.`,
    WHAT_IT_IS,
    BETA_NOTE,
    'FIRST STEPS (about 10 minutes)',
    ...numbered(steps),
    PHONE_OR_COMPUTER,
    FEEL_FOR_IT,
    'Stuck? Reply to this email.',
    signOff(w.from),
    smallPrint(w),
  ].join('\n\n')
}

/** A text message or a share: one or two lines and the link. */
export function inviteShortText(w: InviteWords): string {
  const hi = firstName(w.name)
  return `${hi ? `Hi ${hi}. ` : ''}You’re invited to the OHRR team app. Tap this link, then make a password with your email address: ${w.link}`
}

/**
 * What to tell someone whose invitation didn't go through, in plain words with what to do next. `raw` is the
 * message redeem_invite_code raised (update 55). `dead` = the code itself is finished, so stop offering it.
 */
export function inviteProblem(raw: string, signedInAs?: string | null): { text: string; dead: boolean; wrongEmail: boolean } {
  const as = signedInAs ? ` You are signed in as ${signedInAs}.` : ''
  if (/different email/i.test(raw))
    return {
      text: `This invitation was sent to a different email address.${as} Sign in with the email the invitation came to, or ask the person who invited you for a new one.`,
      dead: false,
      wrongEmail: true,
    }
  if (/expired/i.test(raw))
    return { text: 'This invitation has run out. They work for 14 days. Ask the person who invited you to send a new one.', dead: true, wrongEmail: false }
  if (/fully used/i.test(raw))
    return {
      text: `This invitation was already used.${as} If you used it before, sign in with the email it was sent to. If not, ask the person who invited you for a new one.`,
      dead: true,
      wrongEmail: false,
    }
  if (/invalid code/i.test(raw))
    return {
      text: 'We don’t know that invitation code. Open your invite email and tap the link in it again, or ask the person who invited you for a new one.',
      dead: true,
      wrongEmail: false,
    }
  if (/switched off/i.test(raw))
    return { text: 'Your access is on hold. Ask the person who invited you to switch it back on. You don’t need a new invitation.', dead: false, wrongEmail: false }
  if (/not authenticated/i.test(raw))
    return { text: 'Please sign in first, then tap the link in your invite email again.', dead: false, wrongEmail: false }
  if (/failed to fetch|network|load failed/i.test(raw))
    return { text: 'No connection just now. Check your Wi-Fi or signal, then try again.', dead: false, wrongEmail: false }
  return { text: raw, dead: false, wrongEmail: false }
}

/** A mailto: link that opens the sender's own mail app with the invite written. */
export function inviteMailto(email: string, w: InviteWords): string {
  return `mailto:${email}?subject=${encodeURIComponent(INVITE_SUBJECT)}&body=${encodeURIComponent(inviteEmailBody(w))}`
}

/* ---- First steps, for people already on the team (sent again from their card on the Team page) ---- */

export const FIRST_STEPS_SUBJECT = 'Your first steps in the OHRR app'

export interface FirstStepsWords {
  /** The guide's address in the app (…/staff/guide). Signed out, it asks them to sign in, then opens the guide. */
  link: string
  /** Who it is for, if known. */
  name?: string | null
  /** Who is sending it, if known. */
  from?: string | null
}

/** The first-steps email: no code and no password to make. They sign in and start the guide. */
export function firstStepsEmailBody(w: FirstStepsWords): string {
  const hi = firstName(w.name)
  const steps = [
    `Tap or click this link and sign in with this email address and your password:\n${w.link}\nForgot it? Tap "Forgot password?" there.`,
    'The guide opens. Tap "Start Level 1," or "Keep going" if you started before.',
    'Using the OHRR icon on your phone? Open it, go to Staff and tap "Start here."',
  ]
  return [
    `Hi${hi ? ` ${hi}` : ''},`,
    'Here is how to get started in the Ohio House Rabbit Rescue team app.',
    WHAT_IT_IS,
    BETA_NOTE,
    'FIRST STEPS (about 10 minutes)',
    ...numbered(steps),
    PHONE_OR_COMPUTER,
    FEEL_FOR_IT,
    'Stuck? Reply to this email.',
    signOff(w.from),
  ].join('\n\n')
}

/** A text message or a share: one line and the link. */
export function firstStepsShortText(w: FirstStepsWords): string {
  const hi = firstName(w.name)
  return `${hi ? `Hi ${hi}. ` : ''}Your first steps in the OHRR team app: tap this link, sign in with your email and password, and the guide shows you around: ${w.link}`
}

/** A mailto: link that opens the sender's own mail app with the first-steps email written. */
export function firstStepsMailto(email: string, w: FirstStepsWords): string {
  return `mailto:${email}?subject=${encodeURIComponent(FIRST_STEPS_SUBJECT)}&body=${encodeURIComponent(firstStepsEmailBody(w))}`
}

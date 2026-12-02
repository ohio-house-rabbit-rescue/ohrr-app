// The Welcome page, before anyone signs in (unlisted, not indexed): what the guided start is, what's in it for
// you, and how to begin. It is the pitch for staff who have the app and may not be sure about it. Identical in
// the app and the website.
import { useEffect } from 'react'
import { Card } from '../../components/ui'
import { JOIN, PRINT_PATH, SIGN_IN, WELCOME_PHOTO } from './guideEnv'
import { BETA_NOTE } from '../../lib/inviteText'
import { GUIDE_PDF, MONEY_POINTS, PROGRAM_NAME, PROMISES, START, WELCOME_PDF, WINS } from './walkthrough'
import { DevicesCard, GuidePage, InstallCard, ORANGE_BTN, OUTLINE_BTN } from './guideUi'

function Go({ to, className, children }: { to: { href: string; external: boolean }; className: string; children: React.ReactNode }) {
  // A plain link works in both places, and the website's join page lives on the app.
  return (
    <a href={to.href} className={className} {...(to.external ? { rel: 'noopener' } : {})}>
      {children}
    </a>
  )
}

export default function Welcome() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    const before = document.title
    document.title = `${PROGRAM_NAME} · OHRR`
    return () => {
      meta.remove()
      document.title = before
    }
  }, [])

  return (
    <GuidePage outside>
      <img src={WELCOME_PHOTO} alt="A rescued rabbit at Ohio House Rabbit Rescue" className="h-56 w-full rounded-3xl object-cover" />
      <div className="space-y-2 px-1">
        <h1 className="font-display text-3xl font-black leading-tight text-ink">{PROGRAM_NAME}</h1>
        <p className="text-lg leading-relaxed text-slate-600">
          A friendly, step-by-step walk through the OHRR staff app. Short levels, five to fifteen minutes each, at your own pace, and you can start the moment you’re on the team.
        </p>
      </div>

      {/* The same words as the team emails (lib/inviteText.ts). */}
      <p className="rounded-2xl border-2 border-brand-orange/50 bg-brand-orange-50/60 px-4 py-3 text-base font-semibold leading-relaxed text-ink">{BETA_NOTE}</p>

      <div className="flex flex-wrap gap-3">
        <Go to={JOIN} className={ORANGE_BTN}>
          I have my invitation
        </Go>
        <Go to={SIGN_IN} className={OUTLINE_BTN}>
          I already have an account
        </Go>
      </div>

      <p className="px-1 text-base leading-relaxed text-slate-600">
        Got an invite link in an email or a text? Just open that link: your invite code is already in it. The button above is for typing the code in yourself.
      </p>

      <DevicesCard />
      <InstallCard />

      <Card className="space-y-3">
        <h2 className="font-display text-xl font-black text-ink">What’s in it for you</h2>
        <ul className="space-y-2">
          {WINS.map((w) => (
            <li key={w} className="flex gap-2 text-base leading-relaxed text-slate-700">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-orange" aria-hidden="true" />
              {w}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="space-y-3">
        <h2 className="font-display text-xl font-black text-ink">Three promises</h2>
        <ol className="space-y-3">
          {PROMISES.map((p, i) => (
            <li key={p.title}>
              <p className="font-display text-lg font-extrabold text-ink">
                {i + 1}. {p.title}
              </p>
              <p className="text-base leading-relaxed text-slate-600">{p.text}</p>
            </li>
          ))}
        </ol>
      </Card>

      <Card className="space-y-3 border-brand-blue/20 bg-brand-blue-50/50">
        <h2 className="font-display text-xl font-black text-ink">About the money parts</h2>
        <p className="text-base leading-relaxed text-slate-600">Lots of people feel nervous here, so in plain words, and they come late in the guide:</p>
        <ul className="space-y-2">
          {MONEY_POINTS.map((p) => (
            <li key={p.title} className="text-base leading-relaxed text-slate-700">
              <span className="font-bold text-ink">{p.title}.</span> {p.text}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="space-y-3">
        <h2 className="font-display text-xl font-black text-ink">Getting started</h2>
        <ol className="space-y-3">
          {START.map((s, i) => (
            <li key={s} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue-50 font-black text-brand-blue-dark" aria-hidden="true">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
        <Go to={JOIN} className={ORANGE_BTN}>
          I have my invitation
        </Go>
      </Card>

      <Card className="space-y-2">
        <h2 className="font-display text-xl font-black text-ink">Prefer to read it on paper or as a file?</h2>
        <p className="text-base leading-relaxed text-slate-600">The guide as a PDF, to read on any screen, save or print:</p>
        <div className="flex flex-col gap-1">
          <a href={WELCOME_PDF} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center text-base font-bold text-brand-blue underline underline-offset-2">
            This welcome (PDF)
          </a>
          <a href={GUIDE_PDF} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center text-base font-bold text-brand-blue underline underline-offset-2">
            The whole guide, with the team emails (PDF)
          </a>
        </div>
        <p className="text-sm leading-relaxed text-slate-500">
          Or print straight from the page:{' '}
          <a href={`${PRINT_PATH}?part=welcome`} className="font-bold text-brand-blue underline underline-offset-2">
            this welcome
          </a>{' '}
          or{' '}
          <a href={PRINT_PATH} className="font-bold text-brand-blue underline underline-offset-2">
            the whole guide
          </a>
          .
        </p>
      </Card>
    </GuidePage>
  )
}

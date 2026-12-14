'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { submitEnquiry, type EnquiryState } from '@/app/(frontend)/actions'

type Props = {
  type: 'demo' | 'contact'
  /** Number printed in red at the top of the leaf. */
  serial?: string
  title?: string
  note?: string
  /** Compact = the hero version: school, name, phone only. */
  compact?: boolean
}

export function EnquiryForm({ type, serial = '000001', title, note, compact = false }: Props) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, null)
  const heading = title ?? (type === 'demo' ? 'Demo request' : 'Message')
  const headingId = `leaf-${type}-${serial}`

  return (
    <div className="leaf-stack">
      <section className="leaf" aria-labelledby={headingId}>
        <div className="leaf-stub" aria-hidden="true">
          <span>SMARTFEES · Nº {serial}</span>
        </div>
        <div className="leaf-body">
          <div className="leaf-head">
            <h2 className="leaf-title" id={headingId}>
              {heading}
            </h2>
            <span className="serial">Nº {serial}</span>
          </div>

          {state?.ok ? (
            <div className="received" role="status">
              <span className="stamp">Received</span>
              <p>{state.message}</p>
            </div>
          ) : (
            <>
              {note && <p className="leaf-note">{note}</p>}
              <form className="fill" action={action}>
                <input type="hidden" name="type" value={type} />
                <label className="hp" aria-hidden="true">
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
                {type === 'demo' && (
                  <label>
                    School
                    <input name="organisation" required placeholder="Name of your school" />
                  </label>
                )}
                <div className="row-2">
                  <label>
                    Your name
                    <input name="name" required autoComplete="name" />
                  </label>
                  {type === 'demo' && !compact ? (
                    <label>
                      Your role
                      <input name="role" placeholder="e.g. Bursar" />
                    </label>
                  ) : (
                    <label>
                      Phone
                      <input name="phone" type="tel" required autoComplete="tel" placeholder="+265" />
                    </label>
                  )}
                </div>
                {(type === 'contact' || !compact) && (
                  <div className="row-2">
                    {type === 'demo' ? (
                      <label>
                        Phone
                        <input name="phone" type="tel" required autoComplete="tel" placeholder="+265" />
                      </label>
                    ) : (
                      <label>
                        Email (optional)
                        <input name="email" type="email" autoComplete="email" />
                      </label>
                    )}
                    {type === 'demo' ? (
                      <label>
                        District
                        <input name="district" />
                      </label>
                    ) : (
                      <span />
                    )}
                  </div>
                )}
                {!compact && (
                  <label>
                    {type === 'demo' ? 'Anything we should know' : 'Your message'}
                    <textarea name="message" rows={3} required={type === 'contact'} />
                  </label>
                )}
                {state && !state.ok && (
                  <p className="form-error" role="alert">
                    {state.message}
                  </p>
                )}
                <p className="form-privacy">
                  We use these details only to reply to you. See our{' '}
                  <Link href="/privacy">Privacy notice</Link>.
                </p>
                <button className="button" type="submit" disabled={pending}>
                  {pending ? 'Sending…' : type === 'demo' ? 'Request a demo' : 'Send message'}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

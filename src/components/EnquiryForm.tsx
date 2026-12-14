'use client'

import { useActionState } from 'react'

import { submitEnquiry, type EnquiryState } from '@/app/(frontend)/actions'

export function EnquiryForm({ type }: { type: 'demo' | 'contact' }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, null)

  if (state?.ok) return <p className="notice">{state.message}</p>

  return (
    <form className="stack" action={action}>
      <input type="hidden" name="type" value={type} />
      <label className="hp" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      {type === 'demo' && (
        <>
          <label>
            School name
            <input name="organisation" required />
          </label>
          <label>
            Your role
            <input name="role" placeholder="e.g. Bursar, Head teacher, Proprietor" />
          </label>
          <label>
            District
            <input name="district" />
          </label>
        </>
      )}
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Message
        <textarea name="message" rows={4} />
      </label>
      {state && !state.ok && <p role="alert">{state.message}</p>}
      <button className="button" type="submit" disabled={pending}>
        {pending ? 'Sending…' : type === 'demo' ? 'Request a demo' : 'Send message'}
      </button>
    </form>
  )
}

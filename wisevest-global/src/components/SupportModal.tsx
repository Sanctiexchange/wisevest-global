import { useState } from 'react'
import { CheckCircle2, HelpCircle, Send } from 'lucide-react'
import { ApiError, support } from '../api'
import { Button, Field, Modal } from './ui'

const SUPPORT_TOPICS = [
  'Account and profile',
  'Identity verification',
  'Deposit or withdrawal',
  'Investment',
  'Other',
] as const

export default function SupportModal() {
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [requestId, setRequestId] = useState('')

  const close = () => {
    setOpen(false)
    setTopic('')
    setMessage('')
    setError('')
    setRequestId('')
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const request = await support.createRequest(topic, message)
      setRequestId(request.id)
    } catch (issue) {
      setError(issue instanceof ApiError ? issue.message : 'Could not submit your support request.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Help and support"
        onClick={() => setOpen(true)}
        className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-5 z-[80] flex h-12 items-center gap-2 rounded-full bg-lime px-4 font-semibold text-emerald shadow-elevated transition hover:scale-105 md:bottom-6"
      >
        <HelpCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden text-sm sm:inline">Support</span>
      </button>

      <Modal open={open} onClose={close}>
        {requestId ? (
          <div className="text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-neon text-white">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-bold">Request submitted</h2>
            <p className="mt-2 text-sm text-muted">Your message has been logged in your support history.</p>
            <p className="mt-2 font-mono text-xs text-muted">Reference: {requestId}</p>
            <Button block onClick={close}>Done</Button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold">Help &amp; Support</h2>
            <p className="mt-1 text-sm text-muted">Tell us what you need help with and our investor operations team will follow up.</p>
            <form className="mt-2" onSubmit={(event) => { void submit(event) }}>
              <Field label="Topic" htmlFor="support-topic">
                <select
                  id="support-topic"
                  className="input"
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  required
                >
                  <option value="">Choose a topic</option>
                  {SUPPORT_TOPICS.map((item) => <option key={item}>{item}</option>)}
                </select>
              </Field>
              <Field label="How can we help?" htmlFor="support-message" error={error}>
                <textarea
                  id="support-message"
                  className="input min-h-28 resize-y"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={1000}
                  minLength={10}
                  placeholder="Describe the issue (at least 10 characters)"
                  required
                />
              </Field>
              <div className="fine text-right">{message.length}/1000</div>
              <div className="mt-3 flex justify-end gap-2">
                <Button type="button" variant="ghost" className="!px-4 !py-2 text-sm" onClick={close}>Cancel</Button>
                <Button type="submit" className="!px-4 !py-2 text-sm" loading={busy}>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Send request
                </Button>
              </div>
              <p className="fine mt-3">Prototype mode: requests are stored locally and are not dispatched externally.</p>
            </form>
          </>
        )}
      </Modal>
    </>
  )
}

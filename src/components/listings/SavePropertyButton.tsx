import { useState } from 'react'
import { removeSavedProperty, saveProperty } from '../../server/saved-properties'

type SavePropertyButtonProps = {
  propertyId: string
  initiallySaved: boolean
}

const failureMessage =
  'We could not update your shortlist. Nothing was changed. Please try again.'

export function SavePropertyButton({
  propertyId,
  initiallySaved,
}: SavePropertyButtonProps) {
  const [saved, setSaved] = useState(initiallySaved)
  const [pending, setPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function onClick() {
    if (pending || !propertyId) return
    setPending(true)
    setErrorMessage('')
    try {
      if (saved) {
        const result = await removeSavedProperty({ data: { propertyId } })
        if (!result.ok) {
          setErrorMessage(failureMessage)
          return
        }
        setSaved(false)
      } else {
        const result = await saveProperty({ data: { propertyId } })
        if (!result.ok) {
          setErrorMessage(failureMessage)
          return
        }
        setSaved(true)
      }
    } catch {
      setErrorMessage(failureMessage)
    } finally {
      setPending(false)
    }
  }

  let label = saved ? 'Saved — Remove' : 'Save'
  if (pending) {
    label = saved ? 'Removing…' : 'Saving…'
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        aria-pressed={saved}
        aria-busy={pending}
      >
        {label}
      </button>
      {errorMessage ? <p role="alert">{errorMessage}</p> : null}
    </div>
  )
}

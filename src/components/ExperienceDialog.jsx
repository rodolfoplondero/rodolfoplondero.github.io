import { useEffect, useRef } from 'react'
import { useLanguage } from '../language'

// Native <dialog>: showModal() brings the focus trap, Esc to close, the inert
// background and the focus return to the button that opened it.
export default function ExperienceDialog({ item, onClose }) {
  const { t } = useLanguage()
  const ref = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    // By default focus goes to the close button at the end, which would open
    // long entries already scrolled to the bottom on small screens.
    titleRef.current.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // The dialog is removed only after its fade-out. Where the browser cannot
  // animate the closing, there is nothing to wait for and it goes at once.
  const handleClose = () => {
    const animations = ref.current.getAnimations({ subtree: true })
    Promise.allSettled(animations.map((animation) => animation.finished)).then(onClose)
  }

  // The dialog has no padding of its own, so a click that lands on the element
  // itself is always a click on the backdrop.
  const handleClick = (event) => {
    if (event.target === ref.current) ref.current.close()
  }

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="experience-dialog-title"
      onClose={handleClose}
      onClick={handleClick}
    >
      <div className="dialog__body">
        <p className="dialog__period">{item.period}</p>
        <h3 id="experience-dialog-title" ref={titleRef} tabIndex={-1}>
          {item.role}
        </h3>
        <p className="dialog__place">
          {item.company} · {item.context}
        </p>
        <ul className="dialog__details">
          {item.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <button type="button" className="btn btn--ghost" onClick={() => ref.current.close()}>
          {t.ui.close}
        </button>
      </div>
    </dialog>
  )
}

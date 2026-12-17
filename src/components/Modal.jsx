import { useEffect } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'

// Shared pop-up: closes on the × button, the Escape key or a click on the dark backdrop.
export default function Modal({ onClose, labelledBy, children }) {
  const { t } = useLang()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal show" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modalbox" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
        <button type="button" className="close" aria-label={t({ ms: 'Tutup', en: 'Close' })} onClick={onClose}>×</button>
        {children}
      </div>
    </div>
  )
}

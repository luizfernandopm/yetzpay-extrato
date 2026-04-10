import { useEffect, useRef, useState } from 'react'
import Receipt from './Receipt'
import './BottomSheet.css'

/* ─── Icons ─── */
const IconClose = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M18 6L6 18M6 6l12 12" stroke="#999" strokeWidth="2.2" strokeLinecap="round"/>
  </svg>
)

const IconDownload = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="7 10 12 15 17 10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
  </svg>
)

const IconShare = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="2.2" fill="none"/>
    <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="2.2" fill="none"/>
    <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="2.2" fill="none"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
  </svg>
)

const IconSpinner = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="spinner-icon">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="40 20" strokeLinecap="round"/>
  </svg>
)

/* ─── Component ─── */
export default function BottomSheet({ onClose, onToast }) {
  const sheetRef    = useRef(null)
  const contentRef  = useRef(null)

  // Drag state
  const dragStart   = useRef(null)
  const currentY    = useRef(0)
  const [dragging, setDragging]   = useState(false)
  const [translateY, setTranslateY] = useState(0)

  // Action loading states
  const [downloading, setDownloading] = useState(false)
  const [sharing, setSharing]         = useState(false)

  /* ── Lock body scroll while sheet is open ── */
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  /* ── Keyboard: Escape closes ── */
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  /* ── Animated close ── */
  const handleClose = () => {
    sheetRef.current?.classList.add('sheet--closing')
    setTimeout(onClose, 280)
  }

  /* ─────────────── DRAG HANDLERS ─────────────── */
  const onDragStart = (e) => {
    dragStart.current = e.type === 'touchstart'
      ? e.touches[0].clientY
      : e.clientY
    currentY.current = 0
    setDragging(true)
  }

  const onDragMove = (e) => {
    if (dragStart.current === null) return
    const y = e.type === 'touchmove'
      ? e.touches[0].clientY
      : e.clientY
    const delta = Math.max(0, y - dragStart.current) // only allow drag DOWN
    currentY.current = delta
    setTranslateY(delta)
  }

  const onDragEnd = () => {
    setDragging(false)
    if (currentY.current > 100) {
      handleClose()
    } else {
      setTranslateY(0) // snap back
    }
    dragStart.current = null
  }

  /* ─────────────── ACTIONS ─────────────── */
  const handleDownload = async () => {
    setDownloading(true)
    await new Promise(r => setTimeout(r, 1800))
    setDownloading(false)
    onToast('✓ PDF salvo em Downloads')
  }

  const handleShare = async () => {
    setSharing(true)
    await new Promise(r => setTimeout(r, 600))
    setSharing(false)

    const shareData = {
      title: 'Comprovante YetzPay',
      text: 'Comprovante de PIX Enviado – R$ 1.500,00\nData: 10/11/2025 – 09:01:20\nAutenticação: E9B4F2A1-3C87-4D2E-B5A6-0F1234567890',
      url: window.location.href,
    }

    if (navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        if (err.name !== 'AbortError') onToast('Erro ao compartilhar')
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(shareData.text)
        onToast('✓ Copiado para a área de transferência')
      } catch {
        onToast('Compartilhamento não suportado neste navegador')
      }
    }
  }

  /* ─────────────── RENDER ─────────────── */
  return (
    <div className="sheet-root">

      {/* Overlay */}
      <div
        className="sheet-overlay"
        onClick={handleClose}
        aria-label="Fechar comprovante"
      />

      {/* Sheet panel */}
      <div
        ref={sheetRef}
        className="sheet-panel"
        style={{
          transform: `translateY(${translateY}px)`,
          transition: dragging ? 'none' : 'transform 0.32s cubic-bezier(0.32,0.72,0,1)',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Comprovante de pagamento"
      >

        {/* ── Drag handle (touch + mouse) ── */}
        <div
          className="sheet-handle-area"
          onMouseDown={onDragStart}
          onMouseMove={dragging ? onDragMove : undefined}
          onMouseUp={onDragEnd}
          onMouseLeave={dragging ? onDragEnd : undefined}
          onTouchStart={onDragStart}
          onTouchMove={onDragMove}
          onTouchEnd={onDragEnd}
        >
          <div className="sheet-handle-pill" />
        </div>

        {/* ── Title bar ── */}
        <div className="sheet-titlebar">
          <div style={{ width: 32 }} />
          <span className="sheet-title">COMPROVANTE</span>
          <button className="sheet-close-btn" onClick={handleClose} aria-label="Fechar">
            <IconClose />
          </button>
        </div>

        {/* ── Scrollable receipt area ── */}
        <div className="sheet-body" ref={contentRef}>
          <Receipt />
        </div>

        {/* ── Action footer ── */}
        <div className="sheet-footer">
          <button
            className="sheet-btn sheet-btn--secondary"
            onClick={handleDownload}
            disabled={downloading || sharing}
          >
            {downloading
              ? <><IconSpinner /> Salvando…</>
              : <><IconDownload /> Baixar PDF</>
            }
          </button>
          <button
            className="sheet-btn sheet-btn--primary"
            onClick={handleShare}
            disabled={sharing || downloading}
          >
            {sharing
              ? <><IconSpinner /> Abrindo…</>
              : <><IconShare /> Compartilhar</>
            }
          </button>
        </div>

      </div>
    </div>
  )
}

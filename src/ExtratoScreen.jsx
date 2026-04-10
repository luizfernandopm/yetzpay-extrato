import { useState } from 'react'
import BottomSheet from './BottomSheet'
import './ExtratoScreen.css'

/* ─── SVG Icons ─── */
const LogoYPay = () => (
  <svg width="86" height="36" viewBox="0 0 200 72" fill="none">
    <path d="M22 12 L36 38" stroke="#3DB54A" strokeWidth="7" strokeLinecap="round"/>
    <path d="M50 12 L36 38" stroke="#3DB54A" strokeWidth="7" strokeLinecap="round"/>
    <path d="M36 38 L36 58" stroke="#3DB54A" strokeWidth="7" strokeLinecap="round"/>
    <ellipse cx="36" cy="36" rx="30" ry="30" stroke="#3DB54A" strokeWidth="5" fill="none"/>
    <text x="78" y="52" fontFamily="Montserrat,Arial,sans-serif" fontWeight="900" fontSize="36" fill="#3DB54A">PAY</text>
  </svg>
)

const IconBell = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2z" fill="#777"/>
    <path d="M18 16V11c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5S10.5 3.17 10.5 4v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="#777"/>
  </svg>
)

const IconMenu = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="5.5" width="18" height="2" rx="1" fill="#333"/>
    <rect x="3" y="11" width="18" height="2" rx="1" fill="#333"/>
    <rect x="3" y="16.5" width="18" height="2" rx="1" fill="#333"/>
  </svg>
)

const IconChevronLeft = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M15 18l-6-6 6-6" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const IconFilter = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" stroke="#3DB54A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
)

const IconChevronUp = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M18 15l-6-6-6 6" stroke="#3DB54A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const IconArrowDown = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <polygon points="7,14 0,0 14,0" fill="#F07A18"/>
  </svg>
)

const IconArrowUp = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <polygon points="7,0 14,14 0,14" fill="#3DB54A"/>
  </svg>
)

const IconReceipt = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M14 2H6a2 2 0 00-2 2v16l3-2 2 2 2-2 2 2 2-2 3 2V4a2 2 0 00-2-2z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <line x1="9" y1="9" x2="15" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <line x1="9" y1="13" x2="13" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
)

const IconSpinnerSmall = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="receipt-btn-spinner">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="40 20" strokeLinecap="round"/>
  </svg>
)

/* ─── Data ─── */
const MONTHS = [
  'Jan. 2022', 'Fev. 2022', 'Mar. 2022', 'Abr. 2022',
  'Mai. 2022', 'Jun. 2022', 'Jul. 2022', 'Ago. 2022',
]

const TRANSACTIONS = [
  {
    id: 1,
    groupDate: '29.08.2025 - 09:01:20',
    items: [
      {
        type: 'out',
        title: 'PIX ENVIADO',
        date: '10.11.2025 - 09:01:20',
        amount: '- R$ 1.500,00',
      },
      {
        type: 'out',
        title: 'TAXA DE OPERAÇÃO',
        date: '10.11.2025 - 09:01:20',
        amount: '- R$ 10,00',
      },
    ],
    hasReceipt: true,
  },
  {
    id: 2,
    groupDate: '29.08.2025 - 09:01:20',
    items: [
      {
        type: 'in',
        title: 'ENTRADA DE CRÉDITO NA CARTEIRA - RECARGA JOÃO',
        date: '07.11.2025 - 17:03:49',
        amount: 'R$ 4.075,00',
      },
    ],
    hasReceipt: false,
  },
  {
    id: 3,
    groupDate: '29.08.2025 - 09:01:20',
    items: [
      {
        type: 'out',
        title: 'RESGATE PARA O CARTÃO FINAL 7543',
        date: '10.11.2025 - 09:01:20',
        amount: '- R$ 4.075,00',
      },
    ],
    hasReceipt: false,
  },
  {
    id: 4,
    groupDate: '29.08.2025 - 09:01:20',
    items: [
      {
        type: 'in',
        title: 'ENTRADA DE CRÉDITO NA CARTEIRA - RECARGA JOÃO',
        date: '07.11.2025 - 17:03:49',
        amount: 'R$ 4.075,00',
      },
    ],
    hasReceipt: false,
  },
]

/* ─── Component ─── */
export default function ExtratoScreen() {
  const [activeMonth, setActiveMonth]   = useState(1) // Fev. 2022
  const [toast, setToast]               = useState(null)
  const [loadingReceipt, setLoadingReceipt] = useState(false)
  const [sheetOpen, setSheetOpen]       = useState(false)

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2800)
  }

  const handleVerComprovante = async () => {
    if (loadingReceipt) return
    setLoadingReceipt(true)
    // Simula fetch do PDF (~1.4s)
    await new Promise(r => setTimeout(r, 1400))
    setLoadingReceipt(false)
    setSheetOpen(true)
  }

  return (
    <div className="extrato-root">

      {/* ── TOP BAR ── */}
      <header className="topbar">
        <LogoYPay />
        <div className="topbar-actions">
          <button className="icon-btn notif-btn" aria-label="Notificações">
            <IconBell />
            <span className="notif-dot" />
          </button>
          <button className="icon-btn" aria-label="Menu">
            <IconMenu />
          </button>
        </div>
      </header>

      {/* ── SUB HEADER ── */}
      <div className="sub-header">
        <button className="icon-btn back-btn" aria-label="Voltar">
          <IconChevronLeft />
        </button>
        <h1 className="page-title">EXTRATO DA CARTEIRA</h1>
        <div className="sub-header-spacer" />
      </div>

      {/* ── SCROLLABLE CONTENT ── */}
      <div className="content">

        {/* ── MONTH TABS ── */}
        <div className="months-scroll-wrap">
          <div className="months-row">
            {MONTHS.map((m, i) => (
              <button
                key={i}
                className={`month-tab ${activeMonth === i ? 'month-tab--active' : ''}`}
                onClick={() => setActiveMonth(i)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* ── FILTER BAR ── */}
        <div className="filter-bar">
          <button className="filter-left" onClick={() => showToast('Filtros em breve')}>
            <IconFilter />
            <span className="filter-text">Filtro</span>
          </button>
          <button className="filter-right" onClick={() => showToast('Ordenação em breve')}>
            <span className="sort-label">Orderar por </span>
            <span className="sort-value">Mais recente</span>
            <IconChevronUp />
          </button>
        </div>

        {/* ── TRANSACTION CARDS ── */}
        <div className="cards-list">
          {TRANSACTIONS.map((group) => (
            <div key={group.id} className="tx-card">
              <div className="tx-group-date">{group.groupDate}</div>

              {group.items.map((item, idx) => (
                <div key={idx} className="tx-item">
                  <div className="tx-item-row">
                    <div className="tx-item-left">
                      <span className="tx-arrow">
                        {item.type === 'in' ? <IconArrowUp /> : <IconArrowDown />}
                      </span>
                      <div className="tx-info">
                        <span className="tx-title">{item.title}</span>
                        <span className="tx-date">{item.date}</span>
                      </div>
                    </div>
                    <span className={`tx-amount ${item.type === 'in' ? 'tx-amount--in' : 'tx-amount--out'}`}>
                      {item.amount}
                    </span>
                  </div>
                </div>
              ))}

              {group.hasReceipt && (
                <>
                  <div className="tx-divider" />
                  <button
                    className={`receipt-btn ${loadingReceipt ? 'receipt-btn--loading' : ''}`}
                    onClick={handleVerComprovante}
                    disabled={loadingReceipt}
                  >
                    {loadingReceipt
                      ? <><IconSpinnerSmall /><span>Carregando…</span></>
                      : <><IconReceipt /><span>Ver comprovante</span></>
                    }
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* ── TOAST ── */}
      {toast && <div className="toast">{toast}</div>}

      {/* ── BOTTOM SHEET ── */}
      {sheetOpen && (
        <BottomSheet
          onClose={() => setSheetOpen(false)}
          onToast={showToast}
        />
      )}
    </div>
  )
}

import './Receipt.css'

const IconCheck = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const IconLock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="11" width="14" height="10" rx="2" stroke="#3DB54A" strokeWidth="2" fill="none"/>
    <path d="M8 11V7a4 4 0 018 0v4" stroke="#3DB54A" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="16" r="1.5" fill="#3DB54A"/>
  </svg>
)

export default function Receipt() {
  return (
    <div className="receipt">

      {/* ── Header ── */}
      <div className="receipt-header">
        <svg width="68" height="28" viewBox="0 0 200 72" fill="none">
          <path d="M22 12 L36 38" stroke="#3DB54A" strokeWidth="7" strokeLinecap="round"/>
          <path d="M50 12 L36 38" stroke="#3DB54A" strokeWidth="7" strokeLinecap="round"/>
          <path d="M36 38 L36 58" stroke="#3DB54A" strokeWidth="7" strokeLinecap="round"/>
          <ellipse cx="36" cy="36" rx="30" ry="30" stroke="#3DB54A" strokeWidth="5" fill="none"/>
          <text x="78" y="52" fontFamily="Montserrat,Arial,sans-serif" fontWeight="900" fontSize="36" fill="#3DB54A">PAY</text>
        </svg>
        <span className="receipt-header-label">Comprovante de Pagamento</span>
      </div>

      {/* ── Status badge ── */}
      <div className="receipt-status-wrap">
        <div className="receipt-status-circle">
          <IconCheck />
        </div>
        <span className="receipt-status-label">Concluído</span>
      </div>

      {/* ── Total amount ── */}
      <div className="receipt-amount-wrap">
        <span className="receipt-amount-label">Valor total debitado</span>
        <span className="receipt-amount">- R$ 1.510,00</span>
        <span className="receipt-amount-sub">R$ 1.500,00 + R$ 10,00 taxa de operação</span>
      </div>

      <div className="receipt-divider-dashed" />

      {/* ── Details ── */}
      <div className="receipt-details">

        <div className="receipt-row">
          <span className="receipt-row-label">Tipo</span>
          <span className="receipt-row-value">PIX Enviado</span>
        </div>

        <div className="receipt-row">
          <span className="receipt-row-label">Data / Hora</span>
          <span className="receipt-row-value">10/11/2025 – 09:01:20</span>
        </div>

        <div className="receipt-row">
          <span className="receipt-row-label">Beneficiário</span>
          <span className="receipt-row-value">Maria Aparecida S.</span>
        </div>

        <div className="receipt-row">
          <span className="receipt-row-label">CPF Beneficiário</span>
          <span className="receipt-row-value">***.456.789-**</span>
        </div>

        <div className="receipt-row">
          <span className="receipt-row-label">Chave PIX</span>
          <span className="receipt-row-value receipt-row-value--mono">maria@email.com</span>
        </div>

        <div className="receipt-row">
          <span className="receipt-row-label">Instituição</span>
          <span className="receipt-row-value">YetzPay Pagamentos</span>
        </div>

        <div className="receipt-row receipt-row--highlight">
          <span className="receipt-row-label">Taxa de operação</span>
          <span className="receipt-row-value receipt-row-value--orange">- R$ 10,00</span>
        </div>

      </div>

      <div className="receipt-divider-dashed" />

      {/* ── Auth code ── */}
      <div className="receipt-auth-wrap">
        <span className="receipt-auth-label">Código de autenticação</span>
        <span className="receipt-auth-code">E9B4F2A1-3C87-4D2E-B5A6-0F1234567890</span>
      </div>

      {/* ── Footer ── */}
      <div className="receipt-footer">
        <IconLock />
        <span>Transação protegida e autenticada pela YetzPay</span>
      </div>

      <div className="receipt-generated">
        Gerado em 10/11/2025 às 09:01:22
      </div>

    </div>
  )
}

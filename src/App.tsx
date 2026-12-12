import { useState, type SubmitEvent } from 'react'
import generatePayload from 'promptpay-qr'
import { QRCodeSVG } from 'qrcode.react'
import { validateAmount, validateRecipient, normalizeRecipient } from './validation'

export default function App() {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [payload, setPayload] = useState('')
  const normalizedRecipient = normalizeRecipient(recipient)

  const recipientError = validateRecipient(normalizedRecipient)
  const amountError = validateAmount(amount)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    if (recipientError || amountError) return

    setPayload(generatePayload(normalizedRecipient, { amount: Number(amount) }))
  }

  return (
    <main>
      <header>PromptPay <span>QR Generator</span></header>
      <form onSubmit={handleSubmit} onChange={() => setPayload('')} autoComplete="off">
        <h1>สร้าง QR รับเงิน</h1>
        <label htmlFor="recipient">เลขพร้อมเพย์</label>
        <input
          id="recipient"
          inputMode="numeric"
          placeholder="เบอร์มือถือ หรือเลขบัตรประชาชน"
          value={recipient}
          onChange={event => setRecipient(event.target.value)}
          aria-invalid={submitted && !!recipientError}
          aria-describedby="recipient-error"
        />
        <small id="recipient-error" role="alert">{submitted && recipientError}</small>

        <label htmlFor="amount">จำนวนเงิน (บาท)</label>
        <input
          id="amount"
          inputMode="decimal"
          placeholder="0.00"
          value={amount}
          onChange={event => setAmount(event.target.value)}
          aria-invalid={submitted && !!amountError}
          aria-describedby="amount-error"
        />
        <small id="amount-error" role="alert">{submitted && amountError}</small>
        <button type="submit">สร้าง QR Code</button>
      </form>

      {payload && (
        <section aria-label="QR พร้อมเพย์">
          <QRCodeSVG value={payload} size={256} marginSize={4} title="สแกนเพื่อโอนเงิน" />
          <strong>{Number(amount).toFixed(2)} บาท</strong>
        </section>
      )}
    </main>
  )
}

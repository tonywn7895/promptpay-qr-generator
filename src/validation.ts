export function validateRecipient(value: string) {
  if (!value) return 'กรุณากรอกเลขพร้อมเพย์'
  if (/^0[689]\d{8}$/.test(value)) return ''
  if (!/^[1-8]\d{12}$/.test(value)) {
    return 'ใช้เบอร์มือถือ 10 หลัก หรือเลขบัตรประชาชน 13 หลัก เฉพาะตัวเลข'
  }

  // เลขหลักสุดท้ายใช้ตรวจสอบ 12 หลักแรก
  let sum = 0
  for (let i = 0; i < 12; i++) {
    sum += Number(value[i]) * (13 - i)
  }
  const checkDigit = (11 - (sum % 11)) % 10
  return checkDigit === Number(value[12]) ? '' : 'ตรวจสอบเลขบัตรประชาชนอีกครั้ง'
}

export function validateAmount(value: string) {
  if (!value) return 'กรุณากรอกจำนวนเงิน'
  if (value.startsWith('-')) return 'จำนวนเงินต้องมากกว่า 0 บาท'
  if (!/^\d+(\.\d{1,2})?$/.test(value)) {
    return 'ใช้ตัวเลขและทศนิยมไม่เกิน 2 ตำแหน่ง เช่น 1250.50'
  }
  const amount = Number(value)
  if (amount <= 0) return 'จำนวนเงินต้องมากกว่า 0 บาท'
  if (amount >= 10_000_000_000) return 'กรอกจำนวนเงินไม่เกิน 10 หลักก่อนจุดทศนิยม'
  return ''
}

export function normalizeRecipient(value: string): string {
  const cleaned = value.trim()

  const phonePattern = /^\d{3}([- ])\d{3}\1\d{4}$/
  const idPattern = /^\d-\d{4}-\d{5}-\d{2}-\d$/

  if (phonePattern.test(cleaned) || idPattern.test(cleaned)) {
    return cleaned.replace(/[- ]/g, '')
  }
  return cleaned
}

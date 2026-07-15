const AUTH_KEY = 'tapstack_demo_auth'
const PHONE_KEY = 'tapstack_demo_phone'

export function isLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === '1'
}

export function loginDemo(phone?: string) {
  sessionStorage.setItem(AUTH_KEY, '1')
  if (phone) {
    sessionStorage.setItem(PHONE_KEY, phone)
  }
}

export function logoutDemo() {
  sessionStorage.removeItem(AUTH_KEY)
  sessionStorage.removeItem(PHONE_KEY)
}

export function getDemoPhone() {
  return sessionStorage.getItem(PHONE_KEY)
}

/** Demo OTP — any 6-digit code works; hint shown in UI as 123456 */
export const DEMO_OTP = '123456'

export function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10
}

export function formatPhoneDisplay(phone: string) {
  const digits = phone.replace(/\D/g, '').slice(-10)
  if (digits.length < 10) return phone
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

const AUTH_KEY = 'tapstack_demo_auth'

export function isLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === '1'
}

export function loginDemo() {
  sessionStorage.setItem(AUTH_KEY, '1')
}

export function logoutDemo() {
  sessionStorage.removeItem(AUTH_KEY)
}

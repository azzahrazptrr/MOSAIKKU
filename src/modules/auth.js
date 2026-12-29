import { supabase } from '../supabase.js'

export function initAuth({ onAuthChange }) {
  const accountBtn = document.querySelector('#accountBtn')
  const authModal = document.querySelector('#authModal')
  const closeAuthModal = document.querySelector('#closeAuthModal')
  const authFormWrap = document.querySelector('#authFormWrap')
  const accountInfoWrap = document.querySelector('#accountInfoWrap')
  const authTitle = document.querySelector('#authTitle')
  const authSubtitle = document.querySelector('#authSubtitle')
  const authForm = document.querySelector('#authForm')
  const authEmail = document.querySelector('#authEmail')
  const authPassword = document.querySelector('#authPassword')
  const authSubmitBtn = document.querySelector('#authSubmitBtn')
  const authMessage = document.querySelector('#authMessage')
  const authSwitchText = document.querySelector('#authSwitchText')
  const authSwitchBtn = document.querySelector('#authSwitchBtn')
  const accountEmail = document.querySelector('#accountEmail')
  const logoutBtn = document.querySelector('#logoutBtn')

  let currentUser = null
  let isSignUpMode = false

  function openAuthModal(message = '') {
    authMessage.textContent = message
    if (currentUser) {
      authFormWrap.hidden = true
      accountInfoWrap.hidden = false
      accountEmail.textContent = currentUser.email
    } else {
      authFormWrap.hidden = false
      accountInfoWrap.hidden = true
    }
    authModal.hidden = false
  }

  function closeModal() {
    authModal.hidden = true
    authMessage.textContent = ''
  }

  function updateAuthModeUI() {
    authTitle.textContent = isSignUpMode ? 'Create Account' : 'Welcome Back!'
    authSubtitle.textContent = isSignUpMode
      ? 'Sign up to start building your pixel gallery.'
      : 'Log in to save and manage your pixel creations.'
    authSubmitBtn.textContent = isSignUpMode ? 'Sign Up' : 'Log In'
    authSwitchText.textContent = isSignUpMode
      ? 'Already have an account?'
      : "Don't have an account?"
    authSwitchBtn.textContent = isSignUpMode ? 'Log In' : 'Sign Up'
    authMessage.textContent = ''
  }

  function updateUserUI(user) {
    currentUser = user
    if (user) {
      const shortName = user.email.split('@')[0]
      accountBtn.textContent = `♡ ${shortName}`
    } else {
      accountBtn.textContent = 'My Account'
    }
  }

  accountBtn.addEventListener('click', () => openAuthModal())
  closeAuthModal.addEventListener('click', closeModal)
  authModal.addEventListener('click', (event) => {
    if (event.target === authModal) closeModal()
  })

  authSwitchBtn.addEventListener('click', () => {
    isSignUpMode = !isSignUpMode
    updateAuthModeUI()
  })

  authForm.addEventListener('submit', async (event) => {
    event.preventDefault()
    const email = authEmail.value.trim()
    const password = authPassword.value

    authSubmitBtn.disabled = true
    authMessage.textContent = isSignUpMode ? 'Creating account...' : 'Logging in...'

    try {
      if (isSignUpMode) {
        const { data, error } = await supabase.auth.signUp({ email, password })
        if (error) throw error

        if (!data.session) {
          authMessage.textContent =
            'Account created! Please check your email to confirm, then log in.'
        } else {
          authForm.reset()
          closeModal()
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error

        authForm.reset()
        closeModal()
      }
    } catch (error) {
      authMessage.textContent = error.message
    } finally {
      authSubmitBtn.disabled = false
    }
  })

  logoutBtn.addEventListener('click', async () => {
    await supabase.auth.signOut()
    closeModal()
  })

  supabase.auth.getSession().then(({ data: { session } }) => {
    updateUserUI(session?.user ?? null)
    if (onAuthChange) onAuthChange(currentUser)
  })

  supabase.auth.onAuthStateChange((_event, session) => {
    updateUserUI(session?.user ?? null)
    setTimeout(() => {
      if (onAuthChange) onAuthChange(currentUser)
    }, 0)
  })

  return {
    getCurrentUser: () => currentUser,
    openAuthModal
  }
}

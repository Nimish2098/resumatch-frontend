import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { IconEye, IconEyeOff, IconLock, IconMail, IconUser } from '@tabler/icons-react'

type AuthPageProps = {
  onSubmit: (payload: { email: string; password: string; name?: string }) => Promise<void> | void
}

export default function AuthPage({ onSubmit }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({})

  const changeMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode)
    setErrors({})
  }

  const validate = () => {
    const nextErrors: { name?: string; email?: string; password?: string } = {}

    if (mode === 'register' && name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    const minPasswordLength = mode === 'register' ? 8 : 6
    if (password.length < minPasswordLength) {
      nextErrors.password = `Password must contain at least ${minPasswordLength} characters.`
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const onFormSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return

    await onSubmit({
      name: mode === 'register' ? name.trim() : undefined,
      email,
      password,
    })
  }

  const isRegistering = mode === 'register'

  return (
    <div className="auth-layout">
      <section className={`auth-panel${isRegistering ? ' auth-panel-register' : ''}`}>
        {isRegistering ? <span className="auth-plan-badge">Free Account</span> : null}
        <h1>{isRegistering ? 'Create your account' : 'Welcome back'}</h1>
        <p className="auth-description">
          {isRegistering
            ? 'Start scoring resumes and tracking applications in seconds.'
            : 'Sign in to view your resume scores and tracked applications.'}
        </p>

        <form onSubmit={(event) => void onFormSubmit(event)} className="stack-form auth-form" noValidate>
          {isRegistering ? (
            <label className="auth-field">
              <span>Full name</span>
              <div className="auth-input-wrap">
                <IconUser size={18} aria-hidden="true" />
                <input
                  type="text"
                  autoComplete="name"
                  placeholder="Maya Lin"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                />
              </div>
              {errors.name ? <small>{errors.name}</small> : null}
            </label>
          ) : null}

          <label className="auth-field">
            <span>Email address</span>
            <div className="auth-input-wrap">
              <IconMail size={18} aria-hidden="true" />
              <input
                type="email"
                autoComplete="email"
                placeholder="maya.lin@vervecv.io"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(errors.email)}
              />
            </div>
            {errors.email ? <small>{errors.email}</small> : null}
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className="auth-input-wrap">
              <IconLock size={18} aria-hidden="true" />
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete={isRegistering ? 'new-password' : 'current-password'}
                placeholder={isRegistering ? 'At least 8 characters' : 'Enter your password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(errors.password)}
              />
              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}
              </button>
            </div>
            {errors.password ? <small>{errors.password}</small> : null}
          </label>

          <button type="submit" className="auth-submit neo-button neo-primary">
            {isRegistering ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <p className="auth-switch">
          {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => changeMode(isRegistering ? 'login' : 'register')}
          >
            {isRegistering ? 'Sign in' : 'Create one'}
          </button>
        </p>
      </section>
    </div>
  )
}

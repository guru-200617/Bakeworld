import React, { useState } from 'react'
import { ShieldCheck, Eye, EyeOff } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

const ADMIN_EMAIL = 'gurumoorthyz7273@gmail.com'
const LEGACY_ADMIN_EMAIL = 'gurumoorthyz7273@gamil.com'
const ADMIN_PASSWORD = 'guru@123'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const submit = (event) => {
    event.preventDefault()
    const submittedEmail = email.trim().toLowerCase()
    if ((submittedEmail === ADMIN_EMAIL || submittedEmail === LEGACY_ADMIN_EMAIL)  && password === ADMIN_PASSWORD ) {
      sessionStorage.setItem('rcw-admin-session', 'authenticated')
      navigate(location.state?.from || '/admin', { replace: true })
      return
    }
    setError('Invalid admin email or password.')
  }

  return <div className="page-shell admin-login-shell">
    <form className="admin-login-card" onSubmit={submit}>
      <div className="admin-login-icon"><ShieldCheck /></div>
      <span className="admin-login-label">STORE MANAGEMENT</span>
      <h1>Admin Login</h1>
      <p>Sign in to manage Rithu’s Cake World.</p>
      <label>Email address
        <input type="email" value={email} onChange={(event) => {setEmail(event.target.value);setError('')}} placeholder="Enter admin email" required autoComplete="username" />
      </label>
      <label>Password
        <div className="admin-password-field">
          <input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => {setPassword(event.target.value);setError('')}} placeholder="Enter password" required autoComplete="current-password" />
          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
            {showPassword ? <EyeOff /> : <Eye />}
          </button>
        </div>
      </label>
      {error && <div className="admin-login-error" role="alert">{error}</div>}
      <button className="gold-button full" type="submit">SIGN IN</button>
    </form>
  </div>
}

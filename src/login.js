import React, { useState } from 'react';
import { registerUser, loginUser } from './storage';
export default function Login({ register = false }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try { await (register ? registerUser(data) : loginUser(data)); window.location.href = '/'; }
    catch (e) { setError(e.message); setBusy(false); }
  }
  return <div className="auth-container card">
    <h2>{register ? 'Create an account' : 'Welcome back'}</h2>
    <form onSubmit={submit}>
      <div className="form-group"><label htmlFor="username">Username</label><input id="username" name="username" className="form-control" required autoComplete="username" /></div>
      {register && <div className="form-group"><label htmlFor="email">Email</label><input id="email" name="email" type="email" className="form-control" required /></div>}
      <div className="form-group"><label htmlFor="password">Password</label><input id="password" name="password" type="password" className="form-control" required minLength={register ? 8 : undefined} autoComplete={register ? 'new-password' : 'current-password'} /></div>
      {error && <p role="alert">{error}</p>}
      <button disabled={busy} className="btn btn-secondary btn-block" type="submit">{register ? 'Register' : 'Login'}</button>
      <p><a href={register ? '/login' : '/register'}>{register ? 'Already registered? Login' : 'New here? Register instead'}</a></p>
    </form>
  </div>;
}

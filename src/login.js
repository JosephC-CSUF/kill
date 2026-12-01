import React from 'react';

export default function Login(){
  return (
      <div className="auth-container card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontWeight: 800 }}>Welcome back</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Sign in to continue to DIT</p>
          </div>

          <form method="post">
              <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <input type="text" name="username" id="username" className="form-control" required autofocus />
              </div>
              <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input type="password" name="password" id="password" className="form-control" required />
              </div>
              <button type="submit" className="btn btn-secondary btn-block" style={{ marginTop: '1rem' }}>Login</button>

              <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>New here? <a href="/register" style={{ color: 'var(--orange)', fontWeight: 600 }}>Register instead</a></p>
              </div>
          </form>
      </div>
  )};
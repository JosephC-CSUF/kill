import React from 'react';

export default function Register(){
  return (
        <div className="auth-container card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontWeight: 800 }}>Welcome</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Register to continue to DIT</p>
              {/* <div className="error-msg">{{ error }}</div> */}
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
              <div className="form-group">
                  <label htmlFor="password">Password again</label>
                  <input type="password" name="password2" id="password2" className="form-control" required />
              </div>
              <button type="submit" className="btn btn-secondary btn-block" style={{ marginTop: '1rem' }}>Register</button>

              <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Already have an account? <a href="/login.js" style={{ color: 'var(--orange)', fontWeight: 600 }}>Jump to Login</a></p>
              </div>
          </form>
      </div>
  );
}

import React, { useState } from 'react';
import { loginUser } from './storage';
import './App.css';

export default function Login({ setUser, showRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const user = await loginUser(username, password);

      setUser(user);

    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className="auth-container card">

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontWeight: 800 }}>
          Welcome back
        </h2>

        <p style={{ color: 'var(--text-secondary)' }}>
          Sign in to continue to DIT
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="username">Username</label>

          <input
            type="text"
            name="username"
            id="username"
            className="form-control"
            value={username}
            onChange={event => setUsername(event.target.value)}
            required
            autoFocus
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>

          <input
            type="password"
            name="password"
            id="password"
            className="form-control"
            value={password}
            onChange={event => setPassword(event.target.value)}
            required
          />
        </div>

        {error && (
          <p className="error-msg">{error}</p>
        )}

        <button
          type="submit"
          className="btn btn-secondary btn-block"
          style={{ marginTop: '1rem' }}
        >
          Login
        </button>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>

          <p style={{ color: 'var(--text-secondary)' }}>
            New here?
          </p>

          <button
            type="button"
            className="btn btn-primary"
            onClick={showRegister}
          >
            Register instead
          </button>

        </div>

      </form>

    </div>
  );
}
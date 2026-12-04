import React, { useState } from 'react';
import { registerUser } from './storage';
import './App.css';

export default function Register({ showLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (password !== password2) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await registerUser(username, password);

      setSuccess('Account created successfully!');

      setUsername('');
      setPassword('');
      setPassword2('');

    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className="auth-container card">

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>

        <h2 style={{ fontWeight: 800 }}>
          Welcome
        </h2>

        <p style={{ color: 'var(--text-secondary)' }}>
          Register to continue to DIT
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
            minLength={8}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password2">Password again</label>

          <input
            type="password"
            name="password2"
            id="password2"
            className="form-control"
            value={password2}
            onChange={event => setPassword2(event.target.value)}
            required
          />
        </div>

        {error && (
          <p className="error-msg">{error}</p>
        )}

        {success && (
          <p className="success-msg">{success}</p>
        )}

        <button
          type="submit"
          className="btn btn-secondary btn-block"
          style={{ marginTop: '1rem' }}
        >
          Register
        </button>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>

          <p style={{ color: 'var(--text-secondary)' }}>
            Already have an account?
          </p>

          <button
            type="button"
            className="btn btn-primary"
            onClick={showLogin}
          >
            Jump to Login
          </button>

        </div>

      </form>

    </div>
  );
}
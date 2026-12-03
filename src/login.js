import React from 'react';
import { useState} from 'react';
import PropTypes from 'prop-types';
import "./App.css";

async function loginUser(credentials) {
    return fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(credentials)
    })
    .then(data => data.json)
}


export default function Login( {setToken} ) {
const [username, setUsername] = useState();
const [password, setPassword] = useState();

const handleSubmit = async e => {
    e.preventDefault();
    const token = await loginUser({
        username,
        password
    });
    setToken(token);
}

  return (
      <div className="auth-container card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontWeight: 800 }}>Welcome back</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Sign in to continue to DIT</p>
          </div>

          <form onSubmit={setToken}>
              <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <input type="text" name="username" onChange={e => setUsername(e.target.value)} id="username" className="form-control" required autofocus />
              </div>
              <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input type="password" name="password" onChange={e => setPassword(e.target.value)} id="password" className="form-control" required />
              </div>
              <button type="submit" className="btn btn-secondary btn-block" style={{ marginTop: '1rem' }}>Login</button>
              

              <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>New here? <a href="/register.js" style={{ color: 'var(--orange)', fontWeight: 600 }}>Register instead</a></p>
              </div>
          </form>
      </div>
  )};

  Login.propTypes = {
    setToken: PropTypes.func.isRequired
  }
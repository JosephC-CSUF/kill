import React from 'react';
import { useState, useEffect } from "react";
import "./App.css";

const Login =({onLogin})=>{
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Perform login logic here
        if (username === "user" && password === "password") {
            onLogin(true);
        } else {
            alert("Invalid username or password");
        }

    };
/*
function Pathing() {
  const [activePath, setActivePath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setActivePath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

}*/

/*export default function Login(){*/
  return (
      <div className="auth-container card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontWeight: 800 }}>Welcome back</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Sign in to continue to DIT</p>
          </div>

          <form onSubmit={handleSubmit}>
              <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <input type="text" name="username" onChange={(e) => setUsername(e.target.value)}/*id="username" className="form-control" required autofocus*/ />
                
              </div>
              <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input type="password" name="password" onChange={(e) => setPassword(e.target.value)}/* id="password" className="form-control" required*/ />
              </div>
              <button type="submit" className="btn btn-secondary btn-block" style={{ marginTop: '1rem' }}>Login</button>

              <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>New here? <a href="/register.js" style={{ color: 'var(--orange)', fontWeight: 600 }}>Register instead</a></p>
              </div>
          </form>
      </div>
  )};

  export default Login;
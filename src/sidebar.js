import React from "react"
import { useState, useEffect } from "react";
import "./App.css";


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

}

export default function Sidebar() {
        return (
          <div>
            <meta charSet="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>{'{'}% block title %{'}'}DIT{'{'}% endblock %{'}'}</title>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin />
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
            <link rel="stylesheet" href="{{ url_for('static', filename='styles.css') }}" />
            <div className="app-layout">
              {/* Sidebar */}
              <aside className="sidebar">
                <div className="sidebar-header">
                  <div className="logomark">
                    <span className="logo-text">DIT</span>
                    <span className="logo-subtext">TRACK. EXPLORE. AMPLIFY.</span>
                  </div>
                </div>
                <nav className="sidebar-nav">
                  <a href="/" className="nav-item {% if request.path == '/' %}active{% endif %}">
                    <Pathing path="home" />
                    <span>HOME</span>
                  </a>
                  <a href="/explore" className="nav-item {% if request.path == '/explore' %}active{% endif %}">
                    <Pathing path="explore" />
                    <span>EXPLORE</span>
                  </a>
                  <a href="/replies" className="nav-item">
                    <Pathing path="replies" />
                    <span>REPLIES</span>
                  </a>
                  <a href="{% if 'username' in session %}/@{{ session.username }}{% else %}/register{% endif %}" className="nav-item {% if '/@' in request.path and '/followers' not in request.path and '/following' not in request.path %}active{% endif %}">
                    <Pathing path="user" />
                    <span>PROFILE</span>
                  </a>
                  <a href="/settings" className="nav-item {% if '/settings' in request.path %}active{% endif %}">
                    <Pathing path="settings" />
                    <span>SETTINGS</span>
                  </a>
                  <a href="/login" className="nav-item" style={{marginTop: 'auto'}}>
                    <Pathing path="login" />
                    {Pathing() === '/login' ? 'active' : ''}
                    <span>LOGIN</span>
                  </a>
                </nav>
                <div className="sidebar-footer">
                  <a href="/" className="btn btn-primary btn-block btn-lg">SEND'DIT</a>
                </div>
              </aside>
              {/* Main Content */}
              <main className="main-content">
                <header className="main-header">
                  <h1>HOME</h1>
                </header>
                <div className="content-scroll">
                </div>
              </main>
            </div>
          </div>
        );
      };
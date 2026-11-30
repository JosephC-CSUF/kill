import React from 'react';
import { createContext } from 'react';



function App() {
  return (
    <div className="App">
      what if I kill you?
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
                <i data-lucide="home" />
                <span>HOME</span>
              </a>
              <a href="/explore" className="nav-item {% if request.path == '/explore' %}active{% endif %}">
                <i data-lucide="compass" />
                <span>EXPLORE</span>
              </a>
              <a href="/replies" className="nav-item">
                <i data-lucide="bell" />
                <span>REPLIES</span>
              </a>
              <a href="{% if 'username' in session %}/@{{ session.username }}{% else %}/register{% endif %}" className="nav-item {% if '/@' in request.path and '/followers' not in request.path and '/following' not in request.path %}active{% endif %}">
                <i data-lucide="user" />
                <span>PROFILE</span>
              </a>
              <a href="/settings" className="nav-item {% if '/settings' in request.path %}active{% endif %}">
                <i data-lucide="settings" />
                <span>SETTINGS</span>
              </a>
              {'{'}% if request.path != '/login' and 'username' in session %{'}'}
              <a href="/logout" className="nav-item" style={{marginTop: 'auto'}}>
                <i data-lucide="log-out" />
                <span>LOGOUT</span>
              </a>
              {'{'}% endif %{'}'}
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
              {'{'}% block content %{'}'}
              {'{'}% endblock %{'}'}
            </div>
          </main>
        </div>
      </div>
    );
  }
});


export default App;

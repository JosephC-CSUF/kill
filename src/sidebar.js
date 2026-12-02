import React from 'react';

export default function Sidebar({ children, title = 'HOME', user, logout }) {
  const pathname = window.location.pathname;
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logomark">
            <span className="logo-text">DIT</span>
            <span className="logo-subtext">TRACK. EXPLORE. AMPLIFY.</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <a href="/" className={`nav-item${pathname === '/' ? ' active' : ''}`}><i data-lucide="home" /><span>HOME</span></a>
          <a href="/explore" className={`nav-item${pathname === '/explore' ? ' active' : ''}`}><i data-lucide="compass" /><span>EXPLORE</span></a>
          <a href="/replies" className={`nav-item${pathname === '/replies' ? ' active' : ''}`}><i data-lucide="bell" /><span>REPLIES</span></a>
          <a href="/profile" className={`nav-item${pathname === '/profile' ? ' active' : ''}`}><i data-lucide="user" /><span>PROFILE</span></a>
          <a href="/settings" className={`nav-item${pathname === '/settings' ? ' active' : ''}`}><i data-lucide="settings" /><span>SETTINGS</span></a>
        </nav>
        <div className="sidebar-footer">
          {user ? <><p>@{user.username}</p><button className="btn btn-secondary" onClick={logout}>LOGOUT</button></> : <a className="nav-item" href="/login">LOGIN / REGISTER</a>}
          <a href="/" className="btn btn-primary btn-block btn-lg">SEND'DIT</a>
        </div>
      </aside>
      <main className="main-content">
        <header className="main-header"><h1>{title}</h1></header>
        <div className="content-scroll">{children}</div>
      </main>
    </div>
  );
}

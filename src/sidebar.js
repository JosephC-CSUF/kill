import React from 'react';
import './App.css';

export default function Sidebar({ page, setPage, handleLogout }) {
  return (
    <aside className="sidebar">

      <div className="sidebar-header">

        <div className="logomark">
          <span className="logo-text">DIT</span>

          <span className="logo-subtext">
            TRACK. EXPLORE. AMPLIFY.
          </span>
        </div>

      </div>

      <nav className="sidebar-nav">

        <button
          type="button"
          className={page === 'HOME' ? 'nav-item active' : 'nav-item'}
          onClick={() => setPage('HOME')}
        >
          HOME
        </button>

        <button
          type="button"
          className={page === 'EXPLORE' ? 'nav-item active' : 'nav-item'}
          onClick={() => setPage('EXPLORE')}
        >
          EXPLORE
        </button>

        <button
          type="button"
          className={page === 'REPLIES' ? 'nav-item active' : 'nav-item'}
          onClick={() => setPage('REPLIES')}
        >
          REPLIES
        </button>

        <button
          type="button"
          className={page === 'PROFILE' ? 'nav-item active' : 'nav-item'}
          onClick={() => setPage('PROFILE')}
        >
          PROFILE
        </button>

        <button
          type="button"
          className={page === 'SETTINGS' ? 'nav-item active' : 'nav-item'}
          onClick={() => setPage('SETTINGS')}
        >
          SETTINGS
        </button>

        <button
          type="button"
          className="nav-item"
          onClick={handleLogout}
          style={{ marginTop: 'auto' }}
        >
          LOGOUT
        </button>

      </nav>

      <div className="sidebar-footer">

        <button
          type="button"
          className="btn btn-primary btn-block btn-lg"
          onClick={() => setPage('HOME')}
        >
          SEND'DIT
        </button>

      </div>

    </aside>
  );
}
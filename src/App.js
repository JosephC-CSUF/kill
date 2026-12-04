import React, { useState } from 'react';
import './App.css';

import Feed from './feed';
import Login from './login';
import Register from './register';
import Sidebar from './sidebar';

import { currentUser, logoutUser } from './storage';

export default function App() {
  const [user, setUser] = useState(currentUser);
  const [page, setPage] = useState('HOME');
  const [showRegister, setShowRegister] = useState(false);

  function handleLogout() {
    logoutUser();
    setUser(null);
    setPage('HOME');
    setShowRegister(false);
  }

  if (!user) {
    if (showRegister) {
      return (
        <Register
          showLogin={() => setShowRegister(false)}
        />
      );
    }

    return (
      <Login
        setUser={setUser}
        showRegister={() => setShowRegister(true)}
      />
    );
  }

  return (
    <div className="app-layout">

      <Sidebar
        page={page}
        setPage={setPage}
        handleLogout={handleLogout}
      />

      <main className="main-content">

        <header className="main-header">
          <h1>{page}</h1>
        </header>

        <div className="content-scroll">

          {page === 'HOME' && (
            <Feed user={user} />
          )}

          {page !== 'HOME' && (
            <div className="empty-state">
              <p>{page} is not implemented yet.</p>
            </div>
          )}

        </div>

      </main>

    </div>
  );
}
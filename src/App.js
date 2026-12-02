import './App.css';
import React, {useState} from 'react';
import Feed from './feed.js';
import Login from './login.js';
import Register from './register.js';

import Sidebar from './sidebar.js';

const App = () => {
  const [activePath, setActivePath] = useState(null);
  const handlePathChange = (path) => {
    setActivePath(path);
  };
  return (
    <div className="app">
      <Sidebar activePath={activePath} onPathChange={handlePathChange} />
      <div className="content">
        {activePath === '/login' && <Feed />}
        {activePath === '/register' && <Register />}
        {activePath === '/' && <Login />}
      </div>
    </div>
  );
}
export default App;
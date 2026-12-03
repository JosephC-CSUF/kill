import './App.css';
import React, {useState} from 'react';
import Feed from './feed.js';
import Login from './login.js';
import Register from './register.js';

import Sidebar from './sidebar.js';


const App = () => {
  const [url] = useState(window.location.href);

  switch (url) {
    case "http://localhost:3000/feed.js":
      return (
        <div className="app">
            <Login />
        </div>
      );
    case "http://localhost:3000/login.js":
      return (
        <div className="app">
          <Login />
        </div>
      );
    case "http://localhost:3000/register.js":
      return (
        <div className="app">
          <Register />
        </div>
      );
    default:
      return (
        <div className="app">
          <Sidebar />
          <Feed />
        </div>
      );
  }
}

export default App;
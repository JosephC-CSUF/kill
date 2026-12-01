import React from "react";
import ReactDOM from "react-dom/client";
import './App.css';
import Feed from './feed.js';
import App from "./App";
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
    <div main-content>
      <Feed />
      <div>This is where posts go</div>
    </div>
  </React.StrictMode>
);

reportWebVitals();

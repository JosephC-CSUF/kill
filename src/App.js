import {useState} from 'react';
import './App.css';
import Sidebar from './sidebar';
import Feed from './feed';
import Login from './login';
import Explore from './explore';
import Replies from './replies';
import Profile from './profile';
import Settings from './settings';
import {currentUser, logoutUser} from './storage';
export default function App() {
  const [user,setUser] = useState(currentUser);
  const path = window.location.pathname;
  const refresh = () => setUser(currentUser());
  function logout() {logoutUser(); window.location.href='/login';}
  let title='HOME', page=<Feed user={user}/>;
  if (path === '/login' || path === '/register') {title=path.slice(1).toUpperCase(); page=<Login register={path === '/register'}/>;}
  else if (path === '/explore') {title='EXPLORE'; page=<Explore user={user}/>;}
  else if (['/replies','/profile','/settings'].includes(path)) {
    title=path.slice(1).toUpperCase();
    if (!user) page=<p className="settings-container">Please <a href="/login">log in</a> to continue.</p>;
    else if (path === '/replies') page=<Replies user={user}/>;
    else if (path === '/profile') page=<Profile user={user} refresh={refresh}/>;
    else page=<Settings user={user} refresh={refresh} logout={logout}/>;
  }
  return <div className={user?.theme === 'dark' ? 'dit-dark' : ''}><Sidebar title={title} user={user} logout={logout}>{page}</Sidebar></div>;
}

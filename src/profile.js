import {useState} from 'react';
import {getPosts, getReplies, updateAccount} from './storage';
import PostCard from './postcard';
export default function Profile({user, refresh}) {
  const [bio,setBio] = useState(user.bio); const [avatar,setAvatar] = useState(user.avatar); const [message,setMessage] = useState('');
  const posts = getPosts().filter(p => p.user_id === user.id);
  async function submit(e) { e.preventDefault(); try {await updateAccount({bio,avatar}); refresh(); setMessage('Profile saved.');} catch(e) {setMessage(e.message);} }
  return <><div className="profile-header"><div className="profile-banner"/><div className="profile-info">{user.avatar && <div className="profile-avatar-large"><img src={user.avatar} alt="Profile"/></div>}<h2 className="profile-displayname">@{user.username}</h2><p>{user.bio}</p><p>{posts.length} posts · {getReplies().filter(r => r.userId === user.id).length} replies</p>{user.createdAt && <p>Joined {new Date(user.createdAt).toLocaleDateString()}</p>}<form onSubmit={submit}><label>Biography<textarea className="form-control" value={bio} onChange={e => setBio(e.target.value)}/></label><label>Profile picture URL<input type="url" className="form-control" value={avatar} onChange={e => setAvatar(e.target.value)}/></label><button className="btn btn-primary">Save profile</button></form><p role="status">{message}</p></div></div>{posts.map(p => <PostCard key={p.id} post={p} user={user}/>)}</>;
}

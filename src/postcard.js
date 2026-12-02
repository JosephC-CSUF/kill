import {useState} from 'react';
import {getUsers, getReplies, createReply, deleteReply} from './storage';
export default function PostCard({post, user}) {
  const [replies, setReplies] = useState(() => getReplies().filter(r => r.postId === post.id));
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const users = getUsers();
  function refresh() { setReplies(getReplies().filter(r => r.postId === post.id)); }
  function submit(e) { e.preventDefault(); try { createReply(post.id, text); refresh(); setText(''); setError(''); } catch(e) { setError(e.message); } }
  return <article className="post-card"><div className="post-content">
    <div className="post-header"><span className="post-name">{users.find(u => u.id === post.user_id)?.username || post.username}</span><span className="post-time">{new Date(post.created_at).toLocaleString()}</span></div>
    <p className="post-text">{post.text}</p>{post.image && <div className="post-media"><img src={post.image} alt="Post attachment" /></div>}
    <div className="reply-composer"><strong>{replies.length} replies</strong>
    {replies.map(r => <div key={r.id}><p><strong>{users.find(u => u.id === r.userId)?.username}</strong>: {r.text}</p>{user?.id === r.userId && <button className="btn btn-secondary" onClick={() => {try {deleteReply(r.id); refresh();} catch(e) {setError(e.message);}}}>Delete reply</button>}</div>)}
    {user && <form onSubmit={submit}><label>Reply<textarea className="form-control" value={text} onChange={e => setText(e.target.value)} required /></label><button className="btn btn-primary">Reply</button></form>}{error && <p role="alert">{error}</p>}</div>
  </div></article>;
}

import {useState} from 'react';
import {getPosts, getUsers, getReplies} from './storage';
import PostCard from './postcard';
export default function Explore({user}) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('recent');
  const users = getUsers(); const replies = getReplies();
  const posts = getPosts().filter(p => (p.text + ' ' + (users.find(u => u.id === p.user_id)?.username || p.username)).toLowerCase().includes(search.toLowerCase()));
  if (sort === 'popular') posts.sort((a,b) => replies.filter(r => r.postId === b.id).length - replies.filter(r => r.postId === a.id).length);
  return <div className="settings-container"><label>Search posts or usernames<input className="form-control" value={search} onChange={e => setSearch(e.target.value)} /></label><label>Sort<select className="form-control" value={sort} onChange={e => setSort(e.target.value)}><option value="recent">Recent</option><option value="popular">Popular (most replies)</option></select></label>{posts.length ? posts.map(p => <PostCard key={p.id} post={p} user={user}/>) : <p>No matching posts.</p>}</div>;
}

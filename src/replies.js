import {getPosts, getReplies} from './storage';
import PostCard from './postcard';
export default function Replies({user}) {
  const replies = getReplies();
  const posts = getPosts().filter(p => replies.some(r => r.postId === p.id && (r.userId === user.id || p.user_id === user.id)));
  return <div className="feed-section"><h2>Your conversations</h2>{posts.length ? posts.map(p => <PostCard key={p.id} post={p} user={user}/>) : <p>No replies yet.</p>}</div>;
}

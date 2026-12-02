import React, { useRef, useState } from 'react';

import PostCard from './postcard';
import { getPosts, createPost } from './storage';

export default function Feed({ user }) {
  const [posts, setPosts] = useState(getPosts);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [showImageUrl, setShowImageUrl] = useState(false);
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const fileInput = useRef(null);

  function selectFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/png','image/jpeg','image/gif','image/webp'].includes(file.type) || file.size > 2000000) {
      setMessage('Choose a PNG, JPEG, GIF or WebP under 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPreview(String(reader.result || ''));
    reader.readAsDataURL(file);
  }

  function clearImagePreview() {
    setPreview('');
    setImageUrl('');
    if (fileInput.current) fileInput.current.value = '';
  }

  async function submitPost(event) {
    event.preventDefault();
    if (!text.trim()) {
      setMessage('PLEASE FILL OUT THIS FIELD');
      return;
    }
    if (!user) { setMessage('Please log in to post.'); return; }
    setBusy(true);
    try {
      const post = createPost({ text, image: preview || imageUrl });
      setPosts(previous => [post, ...previous]);
      setText(''); clearImagePreview(); setMessage('');
    } catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }

  return (
    <>
      <div className="composer-section">
        <div className="composer-wrapper">
          <div className="composer-avatar" aria-label="User avatar" />
          <div className="composer-body">
            <form id="compose-form" onSubmit={submitPost} noValidate>
              <div style={{ position: 'relative' }}>
                <textarea name="text" id="composer-text" className="composer-input" placeholder="Trumpet your thoughts..." autoFocus rows={2} value={text} onChange={(event) => setText(event.target.value)} />
                {message && <div role="status" id="custom-tooltip" style={{ marginTop: '0.5rem', fontWeight: 700 }}>{message}</div>}
              </div>
              <input type="hidden" name="anon" value="false" readOnly />
              {(preview || imageUrl) && (
                <div id="image-preview-container" style={{ position: 'relative', marginTop: '0.5rem' }}>
                  <img id="image-preview" src={preview || imageUrl} alt="Post preview" style={{ width: '100%', borderRadius: '8px', border: '2px solid var(--navy)', maxHeight: '250px', objectFit: 'contain' }} />
                  <button type="button" onClick={clearImagePreview} aria-label="Clear image preview" style={{ position: 'absolute', top: 8, right: 8 }}>×</button>
                </div>
              )}
              <div className="composer-actions">
                <div className="composer-tools">
                  <button type="button" className="tool-btn" title="Image URL" onClick={() => setShowImageUrl(!showImageUrl)}>Link</button>
                  <button type="button" className="tool-btn" title="Upload Image" onClick={() => fileInput.current?.click()}>Image</button>
                </div>
                <button type="submit" disabled={busy} id="senddit-btn" className="btn btn-primary">SEND'DIT</button>
              </div>
              {showImageUrl && <input type="url" name="image_url" id="image-url-input" className="composer-input" placeholder="Paste image URL here..." value={imageUrl} onChange={(event) => { setImageUrl(event.target.value); setPreview(''); }} style={{ minHeight: 40, marginTop: '0.75rem', fontSize: '0.95rem', padding: '0.5rem 1rem' }} />}
              <input type="file" name="image_file" id="image-file-input" accept="image/*" ref={fileInput} onChange={selectFile} style={{ display: 'none' }} />
            </form>
          </div>
        </div>
      </div>
      <div className="feed-section">
        {posts.length === 0 && <div className="empty-state"><p>No posts yet. Be the first to say something!</p></div>}
        {posts.map(post => <PostCard key={post.id} post={post} user={user} />)}
      </div>
    </>
  );
}

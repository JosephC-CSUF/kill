import React, { useState, useRef } from 'react';
import { getPosts, createPost } from './storage';
import './App.css';

export default function Feed({ user }) {
  const [posts, setPosts] = useState(getPosts);
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [showImageUrl, setShowImageUrl] = useState(false);
  const [error, setError] = useState('');

  const fileInput = useRef(null);

  // Upload an image
  function uploadImage(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      setError('Please select an image.');
      return;
    }

    if (file.size > 2000000) {
      setError('Image must be smaller than 2 MB.');
      return;
    }

    const reader = new FileReader();

    reader.onload = function () {
      setImage(reader.result);
      setImageUrl('');
      setError('');
    };

    reader.onerror = function () {
      setError('Unable to read the image.');
    };

    reader.readAsDataURL(file);
  }

  // Remove the image
  function clearImagePreview() {
    setImage('');
    setImageUrl('');

    if (fileInput.current) {
      fileInput.current.value = '';
    }
  }

  // Submit a post
  function handleSubmit(event) {
    event.preventDefault();

    if (!text.trim()) {
      setError('PLEASE FILL OUT THIS FIELD');
      return;
    }

    try {
      createPost(text, image || imageUrl);

      setPosts(getPosts());
      setText('');
      setError('');

      clearImagePreview();

    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>

      {/* Composer */}
      <div className="composer-section">

        <div className="composer-wrapper">

          <div className="composer-avatar">
            <strong>{user.username.charAt(0).toUpperCase()}</strong>
          </div>

          <div className="composer-body">

            <form id="compose-form" onSubmit={handleSubmit}>

              <textarea
                name="text"
                id="composer-text"
                className="composer-input"
                placeholder="Trumpet your thoughts..."
                rows={2}
                value={text}
                onChange={event => setText(event.target.value)}
              />

              {error && (
                <p className="error-msg">{error}</p>
              )}

              {/* Image preview */}
              {(image || imageUrl) && (
                <div
                  id="image-preview-container"
                  style={{
                    position: 'relative',
                    marginTop: '0.5rem'
                  }}
                >

                  <img
                    src={image || imageUrl}
                    alt="Post preview"
                    style={{
                      width: '100%',
                      borderRadius: '8px',
                      border: '2px solid var(--navy)',
                      maxHeight: '250px',
                      objectFit: 'contain',
                      background: '#000'
                    }}
                  />

                  <button
                    type="button"
                    onClick={clearImagePreview}
                    aria-label="Remove image"
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'rgba(0,0,0,0.6)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '28px',
                      height: '28px',
                      cursor: 'pointer'
                    }}
                  >
                    X
                  </button>

                </div>
              )}

              {/* Composer actions */}
              <div className="composer-actions">

                <div className="composer-tools">

                  <button
                    type="button"
                    className="tool-btn"
                    title="Image URL"
                    onClick={() => setShowImageUrl(!showImageUrl)}
                  >
                    Link
                  </button>

                  <button
                    type="button"
                    className="tool-btn"
                    title="Upload Image"
                    onClick={() => fileInput.current.click()}
                  >
                    Image
                  </button>

                </div>

                <button
                  type="submit"
                  id="senddit-btn"
                  className="btn btn-primary"
                >
                  SEND'DIT
                </button>

              </div>

              {/* Image URL */}
              {showImageUrl && (
                <input
                  type="url"
                  name="image_url"
                  id="image-url-input"
                  className="composer-input"
                  placeholder="Paste image URL here..."
                  value={imageUrl}
                  onChange={event => {
                    setImageUrl(event.target.value);
                    setImage('');
                    fileInput.current.value = '';
                  }}
                  style={{
                    minHeight: '40px',
                    marginTop: '0.75rem',
                    fontSize: '0.95rem',
                    padding: '0.5rem 1rem'
                  }}
                />
              )}

              {/* Image upload */}
              <input
                type="file"
                name="image_file"
                id="image-file-input"
                accept="image/*"
                ref={fileInput}
                onChange={uploadImage}
                style={{ display: 'none' }}
              />

            </form>

          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="feed-section">

        {posts.length === 0 && (
          <div className="empty-state">
            <p>
              No posts yet. Be the first to say something!
            </p>
          </div>
        )}

        {posts.map(post => (
          <article className="post-card" key={post.id}>

            <div className="post-avatar">
              <strong>
                {post.username.charAt(0).toUpperCase()}
              </strong>
            </div>

            <div className="post-content">

              <div className="post-header">

                <span className="post-name">
                  {post.username}
                </span>

                <span className="post-handle">
                  @{post.username}
                </span>

                <span className="post-dot">·</span>

                <span className="post-time">
                  {new Date(post.created_at).toLocaleString()}
                </span>

              </div>

              <div className="post-text">
                {post.text}
              </div>

              {post.image && (
                <div className="post-media">
                  <img
                    src={post.image}
                    alt="Post attachment"
                  />
                </div>
              )}

            </div>

          </article>
        ))}

      </div>

    </div>
  );
}
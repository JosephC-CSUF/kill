import React from 'react';

  export default function feed() {
    return (
      <div>
        {/* Hello world */}
        <div className="awesome" style={{border: '1px solid red'}}>
          <label htmlFor="name">Enter your na{'{'}% extends 'base.html' %{'}'}
            {'{'}% block title %{'}'} DIT - Feed {'{'}% endblock %{'}'}
            {'{'}% block content %{'}'}
            {/* Composer */}
            <div className="composer-section">
              <div className="composer-wrapper">
                <div className="composer-avatar">
                  <img src="{{ userPFP }}" alt="Avatar" />
                </div>
                <div className="composer-body">
                  <form action="/create" method="POST" id="compose-form" noValidate>
                    <div style={{position: 'relative'}}>
                      <textarea name="text" id="composer-text" className="composer-input" placeholder="Trumpet your thoughts..." autofocus rows={2} defaultValue={""} />
                      <div id="custom-tooltip" style={{display: 'none', position: 'absolute', bottom: '80px', left: '15px', background: '#fff', border: '2px solid var(--navy)', padding: '0.5rem 1rem', color: 'var(--navy)', fontWeight: 800, fontSize: '0.85rem', boxShadow: '4px 4px 0px 0px var(--orange)', zIndex: 10}}>
                        <i data-lucide="alert-circle" style={{width: '16px', height: '16px', marginRight: '5px', verticalAlign: 'sub'}} /> PLEASE FILL
                        OUT THIS FIELD
                      </div>
                    </div>
                    {/* Anonymous toggle for backend compatibility hidden but default false */}
                    <input type="hidden" name="anon" defaultValue />
                    <div id="image-preview-container" style={{display: 'none', position: 'relative', marginTop: '0.5rem'}}>
                      <img id="image-preview" src style={{width: '100%', borderRadius: '8px', border: '2px solid var(--navy)', maxHeight: '250px', objectFit: 'contain', background: '#000'}} />
                      <button type="button" onclick="clearImagePreview()" style={{position: 'absolute', top: '8px', right: '8px', background: 'rgba(0,0,0,0.6)', color: 'white', border: 'none', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><i data-lucide="x" style={{width: '16px', height: '16px'}} /></button>
                    </div>
                    <div className="composer-actions">
                      <div className="composer-tools">
                        <button type="button" className="tool-btn" title="Image URL" onclick="const el = document.getElementById('image-url-input'); el.style.display = el.style.display === 'none' ? 'block' : 'none';"><i data-lucide="link" /></button>
                        <button type="button" className="tool-btn" title="Upload Image" onclick="document.getElementById('image-file-input').click();"><i data-lucide="image" /></button>
                      </div>
                      <button type="button" id="senddit-btn" className="btn btn-primary">SEND'DIT</button>
                    </div>
                    <input type="url" name="image_url" id="image-url-input" className="composer-input" placeholder="Paste image URL here..." style={{display: 'none', minHeight: '40px', marginTop: '0.75rem', fontSize: '0.95rem', padding: '0.5rem 1rem'}} />
                    <input type="file" name="image_file" id="image-file-input" accept="image/*" style={{display: 'none'}} />
                  </form>
                </div>
              </div>
            </div>
            <div className="feed-section">
              {'{'}% for post in posts %{'}'}
              <article className="post-card">
                <div className="post-avatar">
                  <a href="/@{{ post.owner_username }}">
                    <img src="{{ post.owner_pfp }}" alt="Avatar" />
                  </a>
                </div>
                <div className="post-content">
                  <div className="post-header">
                    <a href="/@{{ post.owner_username }}" className="post-name-link">
                      <span className="post-name">{'{'}{'{'} post.owner_displayname {'}'}{'}'}</span>
                    </a>
                    <span className="post-handle">@{'{'}{'{'} post.owner_username {'}'}{'}'}</span>
                    <span className="post-dot">·</span>
                    <a href="/@{{ post.owner_username }}/{{ post.snowflake }}" className="post-time">View</a>
                    {'{'}% if post.reply_to %{'}'}
                    <span className="post-replying-to" style={{marginLeft: 'auto'}}>Replying to #{'{'}{'{'} post.reply_to {'}'}{'}'}</span>
                    {'{'}% endif %{'}'}
                  </div>
                  <a href="/@{{ post.owner_username }}/{{ post.snowflake }}" style={{textDecoration: 'none', color: 'inherit'}}>
                    <div className="post-text">{'{'}{'{'} post.text {'}'}{'}'}</div>
                  </a>
                  {'{'}% if post.image and post.image != 'None' and post.image != '' %{'}'}
                  <div className="post-media">
                    <img src="{{ post.image }}" alt="Post attachment" onerror="this.style.display='none'" />
                  </div>
                  {'{'}% endif %{'}'}
                  <div className="post-actions">
                    <div className="action-item">
                      <a href="/@{{ post.owner_username }}/{{ post.snowflake }}" className="action-btn" style={{color: 'inherit'}}><i className="icon" data-lucide="message-square" /></a>
                      <span className="action-count">{'{'}{'{'} get_replies(post.snowflake) {'}'}{'}'}</span>
                    </div>
                    <div className="action-item">
                      <button type="button" className="action-btn"><i className="icon" data-lucide="repeat" /></button>
                      <span className="action-count">0</span>
                    </div>
                    <div className="action-item like-toggle-{{ post.snowflake }} {% if check_liked(post.snowflake) %}active-orange{% endif %}">
                      <button type="button" className="action-btn" onclick="toggleLike({{ post.snowflake }})"><i className="icon" data-lucide="triangle" /></button>
                      <span className="action-count" id="likes-{{ post.snowflake }}">{'{'}{'{'} get_likes(post.snowflake) {'}'}{'}'}</span>
                    </div>
                    <div className="action-item">
                      <button type="button" className="action-btn"><i className="icon" data-lucide="share-2" /></button>
                    </div>
                  </div>
                </div>
              </article>
              {'{'}% else %{'}'}
              <div className="empty-state">
                <p>No posts yet. Be the first to say something!</p>
              </div>
              {'{'}% endfor %{'}'}
            </div>
            {/* AJAX Post Submission + Flashy Animation (no page reload) */}
            {/* Easter Egg Gravity Physics */}
            <div id="easter-egg-btn" onclick="openClicker()">
              <i data-lucide="zap" />
            </div>
            {'{'}% endblock %{'}'}me: </label>
          <input type="text" id="name" />
        </div>
        <p>Enter your HTML here</p>
      </div>
    );
  };

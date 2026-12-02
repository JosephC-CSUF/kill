// Classroom-only browser storage. Not a secure authentication boundary.
const USERS = 'dit.users';
const POSTS = 'dit.posts';
const SESSION = 'dit.user';
const read = key => JSON.parse(localStorage.getItem(key) || '[]');
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
async function passwordHash(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: encoder.encode(salt), iterations: 600000, hash: 'SHA-256' }, key, 256);
  return hex(new Uint8Array(bits));
}
export function currentUser() {
  const user = read(USERS).find(u => u.id === sessionStorage.getItem(SESSION));
  return user ? { id: user.id, username: user.username, email: user.email, bio: user.bio || '', avatar: user.avatar || '', theme: user.theme || 'light', createdAt: user.createdAt } : null;
}
export async function registerUser({ username, email, password }) {
  username = username.trim(); email = email.trim().toLowerCase();
  if (!username || !email || password.length < 8) throw new Error('Enter a username, email and password of at least 8 characters.');
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await passwordHash(password, salt);
  const users = read(USERS);
  if (users.some(u => u.username.toLowerCase() === username.toLowerCase() || u.email === email)) throw new Error('Username or email already exists.');
  const id = crypto.randomUUID();
  save(USERS, [...users, { id, username, email, salt, hash, createdAt: new Date().toISOString() }]);
  sessionStorage.setItem(SESSION, id);
}
export async function loginUser({ username, password }) {
  const user = read(USERS).find(u => u.username.toLowerCase() === username.trim().toLowerCase());
  if (!user || await passwordHash(password, user.salt) !== user.hash) throw new Error('Invalid username or password.');
  sessionStorage.setItem(SESSION, user.id);
}
export function logoutUser() { sessionStorage.removeItem(SESSION); }
export function getPosts() { return read(POSTS); }
export function createPost({ text, image }) {
  const user = currentUser();
  if (!user) throw new Error('Please log in to post.');
  if (!text.trim()) throw new Error('Enter post text.');
  const post = { id: crypto.randomUUID(), username: user.username, user_id: user.id, text: text.trim(), image, created_at: new Date().toISOString() };
  save(POSTS, [post, ...getPosts()]);
  return post;
}

const REPLIES = 'dit.replies';
export function getReplies() { return read(REPLIES); }
export function getUsers() { return read(USERS).map(({salt, hash, ...user}) => user); }
function requireUser() { const user = currentUser(); if (!user) throw new Error('Please log in first.'); return user; }
export function createReply(postId, text) {
  const user = requireUser();
  if (!getPosts().some(p => p.id === postId) || !text.trim()) throw new Error('Enter a reply to an existing post.');
  save(REPLIES, [...getReplies(), {id: crypto.randomUUID(), postId, userId: user.id, text: text.trim(), createdAt: new Date().toISOString()}]);
}
export function deleteReply(id) {
  const user = requireUser();
  save(REPLIES, getReplies().filter(r => r.id !== id || r.userId !== user.id));
}
export async function updateAccount(changes) {
  const user = requireUser();
  const users = read(USERS);
  const record = users.find(u => u.id === user.id);
  const next = {...record};
  for (const key of ['username','email','bio','avatar','theme']) if (changes[key] !== undefined) next[key] = changes[key].trim();
  next.email = next.email.toLowerCase();
  if (!next.username || !next.email) throw new Error('Username and email are required.');
  if (users.some(u => u.id !== user.id && (u.username.toLowerCase() === next.username.toLowerCase() || u.email === next.email))) throw new Error('Username or email already exists.');
  if (changes.password) {
    if (changes.password.length < 8 || await passwordHash(changes.currentPassword || '', record.salt) !== record.hash) throw new Error('Check your current password and use at least 8 characters for the new password.');
    next.salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    next.hash = await passwordHash(changes.password, next.salt);
  }
  save(USERS, read(USERS).map(u => u.id === user.id ? next : u));
}
export function deleteAccount() {
  const user = requireUser();
  const ids = getPosts().filter(p => p.user_id === user.id).map(p => p.id);
  save(REPLIES, getReplies().filter(r => r.userId !== user.id && !ids.includes(r.postId)));
  save(POSTS, getPosts().filter(p => p.user_id !== user.id));
  save(USERS, read(USERS).filter(u => u.id !== user.id));
  logoutUser();
}

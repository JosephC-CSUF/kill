const USERS = 'dit.users';
const POSTS = 'dit.posts';
const SESSION = 'dit.user';

function read(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Hash a password using the browser's Web Crypto API
async function hashPassword(password, salt) {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: encoder.encode(salt),
      iterations: 600000,
      hash: 'SHA-256'
    },
    key,
    256
  );

  return Array.from(new Uint8Array(hash))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('');
}

// Register an account
export async function registerUser(username, password) {
  username = username.trim();

  if (!username || password.length < 8) {
    throw new Error(
      'Enter a username and a password of at least 8 characters.'
    );
  }

  const salt = crypto.randomUUID();
  const passwordHash = await hashPassword(password, salt);

  const users = read(USERS);

  const existingUser = users.find(
    user => user.username.toLowerCase() === username.toLowerCase()
  );

  if (existingUser) {
    throw new Error('Username already exists.');
  }

  const newUser = {
    id: crypto.randomUUID(),
    username: username,
    passwordHash: passwordHash,
    salt: salt,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  save(USERS, users);
}

// Log in
export async function loginUser(username, password) {
  const users = read(USERS);

  const user = users.find(
    user => user.username.toLowerCase() === username.trim().toLowerCase()
  );

  if (!user) {
    throw new Error('Invalid username or password.');
  }

  const enteredHash = await hashPassword(password, user.salt);

  if (enteredHash !== user.passwordHash) {
    throw new Error('Invalid username or password.');
  }

  sessionStorage.setItem(SESSION, user.id);

  return {
    id: user.id,
    username: user.username
  };
}

// Retrieve the logged-in user
export function currentUser() {
  const userId = sessionStorage.getItem(SESSION);

  const user = read(USERS).find(
    user => user.id === userId
  );

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    username: user.username
  };
}

// Log out
export function logoutUser() {
  sessionStorage.removeItem(SESSION);
}

// Retrieve all posts
export function getPosts() {
  return read(POSTS);
}

// Create a post
export function createPost(text, image = '') {
  const user = currentUser();

  if (!user) {
    throw new Error('You must log in first.');
  }

  if (!text.trim()) {
    throw new Error('Please enter some text.');
  }

  const newPost = {
    id: crypto.randomUUID(),
    user_id: user.id,
    username: user.username,
    text: text.trim(),
    image: image,
    created_at: new Date().toISOString()
  };

  const posts = getPosts();

  posts.unshift(newPost);

  save(POSTS, posts);

  return newPost;
}
// ----------------- POSTS -----------------
function getPosts() {
  return JSON.parse(localStorage.getItem("posts")) || [];
}

function savePosts(posts) {
  localStorage.setItem("posts", JSON.stringify(posts));
}

function createPost(e) {
  e.preventDefault();

  const user = getLoggedInUser();
  if(!user){
    alert("Please login first to create a post!");
    window.location.href = "login.html";
    return;
  }

  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const author = user.username;

  const posts = getPosts();

  const newPost = {
    id: Date.now(),
    title,
    content,
    author
  };

  posts.unshift(newPost);
  savePosts(posts);

  alert("Post created!");
  window.location.href = "index.html";
}
const nav = document.getElementById("navLinks");
const user = getLoggedInUser();

if(user){
  nav.innerHTML = `
    <span>Welcome, ${user.username}</span>
    <a href="create.html">Create Post</a>
    <a href="#" onclick="logout()">Logout</a>
  `;
} else {
  nav.innerHTML = `
    <a href="login.html">Login</a>
    <a href="register.html">Register</a>
  `;
}


function deletePost(id) {
  const posts = getPosts();
  const updated = posts.filter(p => p.id !== id);
  savePosts(updated);
  location.reload();
}

// ----------------- USERS -----------------
function getRegisteredUser() {
  return JSON.parse(localStorage.getItem("registeredUser"));
}

function getLoggedInUser() {
  return JSON.parse(localStorage.getItem("loggedInUser"));
}

function register(e) {
  e.preventDefault();
  const user = {
    username: document.getElementById("username").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };
  localStorage.setItem("registeredUser", JSON.stringify(user));
  alert("Registration successful!");
  window.location.href = "login.html";
}

function login(e) {
  e.preventDefault();
  const regUser = getRegisteredUser();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if(!regUser){
    alert("No registered user found. Please register first.");
    return;
  }

  if(regUser.email === email && regUser.password === password){
    localStorage.setItem("loggedInUser", JSON.stringify(regUser));
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials");
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

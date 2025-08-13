// Registration Logic
function register() {
  const username = document.getElementById('signupUsername').value.trim();
  const password = document.getElementById('signupPassword').value.trim();
  const confirmPassword = document.getElementById('confirmPassword').value.trim();
  const message = document.getElementById('signupMessage');

  if (!username || !password || !confirmPassword) {
    message.innerText = "Please fill all fields.";
    return;
  }

  if (password !== confirmPassword) {
    message.innerText = "Passwords do not match.";
    return;
  }

  if (localStorage.getItem(username)) {
    message.innerText = "Username already exists.";
    return;
  }

  localStorage.setItem(username, password);
  message.style.color = "green";
  message.innerText = "Registration successful! Redirecting...";
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);
}

// Login Logic
function login() {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const message = document.getElementById('loginMessage');

  if (!username || !password) {
    message.innerText = "Please enter both fields.";
    return;
  }

  const storedPassword = localStorage.getItem(username);

  if (storedPassword === password) {
    message.style.color = "green";
    message.innerText = "Login successful! Redirecting...";
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1500);
  } else {
    message.innerText = "Invalid username or password.";
  }
}

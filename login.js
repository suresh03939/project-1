document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // prevent page reload

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("Please fill in both fields.");
  } else {
    alert("Login successful (demo only).");
  }
});

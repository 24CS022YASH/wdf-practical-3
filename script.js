document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from submitting directly

  // Get form field values
  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const address = document.getElementById("address").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');

  // Basic validation checks
  if (!name || !email || !password || !confirmPassword || !address || !gender) {
    alert("Please fill in all fields.");
    return;
  }

  // Email validation (basic pattern)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // Password match check
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  // Password length check
  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    return;
  }

  // Final success message (You can replace this with actual form submission or backend code)
  alert("Registration successful!");

  // Optionally, reset form
  document.getElementById("registrationForm").reset();
});

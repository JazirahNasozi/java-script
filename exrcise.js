const form = document.getElementById('registrationForm');

// Toggle eye icons
const togglePassword = document.getElementById('togglePassword');
const password = document.getElementById('password');

togglePassword.addEventListener('click', () => {
  const type = password.type === 'password' ? 'text' : 'password';
  password.type = type;
  togglePassword.classList.toggle('fa-eye-slash');
});

const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
const confirmPassword = document.getElementById('confirmPassword');

toggleConfirmPassword.addEventListener('click', () => {
  const type = confirmPassword.type === 'password' ? 'text' : 'password';
  confirmPassword.type = type;
  toggleConfirmPassword.classList.toggle('fa-eye-slash');
});

// Form validation
form.addEventListener('submit', function(e) {
  e.preventDefault();

  let isValid = true;

  // Clear previous errors
  document.querySelectorAll('.error').forEach(el => el.textContent = '');
  document.querySelectorAll('input').forEach(el => el.classList.remove('error-input'));

  const fullname = document.getElementById('fullname');
  const email = document.getElementById('email');
  const username = document.getElementById('username');

  // Validation checks
  if (fullname.value.trim() === "") {
    document.getElementById('fullnameError').textContent = "Full name is required.";
    fullname.classList.add('error-input');
    console.error("❌ Full name is missing.");
    isValid = false;
  }

  if (email.value.trim() === "") {
    document.getElementById('emailError').textContent = "Email is required.";
    email.classList.add('error-input');
    console.error("❌ Email is missing.");
    isValid = false;
  }

  if (username.value.trim() === "") {
    document.getElementById('usernameError').textContent = "Username is required.";
    username.classList.add('error-input');
    console.error("❌ Username is missing.");
    isValid = false;
  }

  if (password.value.length < 8) {
    document.getElementById('passwordError').textContent = "Password must be at least 8 characters.";
    password.classList.add('error-input');
    console.error("❌ Password too short.");
    isValid = false;
  }

  if (confirmPassword.value !== password.value) {
    document.getElementById('confirmPasswordError').textContent = "Passwords do not match.";
    confirmPassword.classList.add('error-input');
    console.error("❌ Confirm password does not match.");
    isValid = false;
  }

  // If valid, log data
  if (isValid) {
    console.log("✅ Form Submitted Successfully!");
    console.log("Full Name:", fullname.value);
    console.log("Email:", email.value);
    console.log("Username:", username.value);
    console.log("Password:", password.value);

    alert("Registration Successful! (Check console for details)");
    form.reset();
  }
});

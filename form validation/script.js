document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault()
  let isValid = true
  document.querySelectorAll(".error").forEach(el => el.textContent = "")
  const name = document.getElementById("name").value.trim()
  const email = document.getElementById("email").value.trim()
  const password = document.getElementById("password").value.trim()
  const confirmPassword = document.getElementById("confirmPassword").value.trim()
  const message = document.getElementById("message").value.trim()

  if (name === "") { setError("name", "Name is required"); isValid = false }
  if (email === "") { setError("email", "Email is required"); isValid = false }
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setError("email", "Enter a valid email address"); isValid = false }
  if (password === "") { setError("password", "Password is required"); isValid = false }
  else if (password.length < 6) { setError("password", "Password must be at least 6 characters"); isValid = false }
  if (confirmPassword === "") { setError("confirmPassword", "Please confirm your password"); isValid = false }
  else if (password !== confirmPassword) { setError("confirmPassword", "Passwords do not match"); isValid = false }
  if (message === "") { setError("message", "Message cannot be empty"); isValid = false }

  if (isValid) {
    document.getElementById("successMessage").textContent = "Form submitted successfully 🎉"
    this.reset()
  } else {
    document.getElementById("successMessage").textContent = ""
  }
})

function setError(id, message) {
  const inputField = document.getElementById(id)
  const errorElement = inputField.parentElement.querySelector(".error")
  errorElement.textContent = message
}

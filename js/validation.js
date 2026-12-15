// validation.js - checks the contact form before sending

const contactForm = document.getElementById("contactForm");
const contactError = document.getElementById("contactError");
const contactSuccess = document.getElementById("contactSuccess");

// A simple email check: text, @, text, dot, text
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  contactError.textContent = "";
  contactSuccess.textContent = "";

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (fullName.length < 3) {
    contactError.textContent = "Full name must have at least 3 letters.";
    return;
  }
  if (!isValidEmail(email)) {
    contactError.textContent = "Please type a correct email address.";
    return;
  }
  if (subject.length < 3) {
    contactError.textContent = "Subject must have at least 3 letters.";
    return;
  }
  if (message.length < 10) {
    contactError.textContent = "Message must have at least 10 letters.";
    return;
  }

  // Save the message in the browser (prototype, no server)
  const saved = JSON.parse(localStorage.getItem("ims_messages") || "[]");
  saved.push({ fullName: fullName, email: email, subject: subject, message: message });
  localStorage.setItem("ims_messages", JSON.stringify(saved));

  contactSuccess.textContent = "Thank you! Your message was sent.";
  contactForm.reset();
});

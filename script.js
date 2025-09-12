const about = document.querySelector(".aboutMe");
const wrapper = document.querySelector(".about-me-wrapper");
const socialLinks = document.querySelectorAll(".quick-links a");
const send_btn = document.querySelector(".send_btn");

socialLinks.forEach((link) => {
  link.addEventListener("click", (e) => e.stopPropagation());
});

about.addEventListener("click", () => {
  about.classList.toggle("expanded");
  about.classList.toggle("collapsed");
  wrapper.classList.toggle("collapsed");
});

const PUBLIC_key = "vLkfHsiAw88Izmbct";
const serviceID = "service_nui7n5a";
const templateID = "template_qhco2m6";

emailjs.init({ publicKey: PUBLIC_key });

const nameField = document.querySelector(".name-field");
const emailField = document.querySelector(".email-field");
const messageField = document.querySelector(".about-field");

function checkFormValidity() {
  const isValid =
    nameField.value.trim() !== "" &&
    emailField.value.trim() !== "" &&
    messageField.value.trim() !== "";

  send_btn.disabled = !isValid;
}

if (nameField && emailField && messageField) {
  nameField.addEventListener("input", checkFormValidity);
  emailField.addEventListener("input", checkFormValidity);
  messageField.addEventListener("input", checkFormValidity);

  checkFormValidity();
}

send_btn.addEventListener("click", (e) => {
  e.preventDefault();

  if (!nameField || !emailField || !messageField) {
    alert("Form fields not found!");
    return;
  }

  send_btn.disabled = true;
  send_btn.textContent = "Sending...";

  const templateParams = {
    name: nameField.value,
    email: emailField.value,
    message: messageField.value,
  };

  emailjs
    .send(serviceID, templateID, templateParams, { publicKey: PUBLIC_key })
    .then(() => {
      alert("Email sent successfully!");
      nameField.value = "";
      emailField.value = "";
      messageField.value = "";
      checkFormValidity();
    })
    .catch(() => {
      alert("Failed to send email. Please try again.");
    })
    .finally(() => {
      send_btn.textContent = "Send";
    });
});

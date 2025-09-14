const about = document.querySelector(".aboutMe");
const wrapper = document.querySelector(".about-me-wrapper");
const socialLinks = document.querySelectorAll(".quick-links a");
const send_btn = document.querySelector(".send_btn");

// observers
const education_section = document.querySelector("#Education");
const project_cards = document.querySelectorAll(".project-card");
const skills_icons = document.querySelectorAll(".skills-icons");
const contact_form = document.querySelector(".contact-wrapper");

// about me observer its own observer to always have animation when expanded or collapsed
const aboutObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (about.classList.contains("expanded")) {
          setTimeout(() => {
            wrapper.classList.add("animate-tilt");
          }, 300);
        } else if (about.classList.contains("collapsed")) {
          setTimeout(() => {
            wrapper.classList.add("animate-bounce");
          }, 300);
        }
      } else {
        wrapper.classList.remove("animate-tilt");
        wrapper.classList.remove("animate-bounce");
      }
    });
  },
  { threshold: 0.3 }
);

// General observer for the other elements
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add specific animations based on element type
        if (entry.target.classList.contains("project-card")) {
          entry.target.classList.add("animate-projects");
        }
        if (entry.target.classList.contains("skills-icons")) {
          entry.target.classList.add("pop");
        }
        if (entry.target.classList.contains("contact-wrapper")) {
          entry.target.classList.add("slide-in-left");
        }
        if (entry.target.id === "Education") {
          entry.target.classList.add("slide-up");
        }
      } else {
        entry.target.classList.remove("animate-projects");
        entry.target.classList.remove("pop");
        entry.target.classList.remove("slide-in-left");
        entry.target.classList.remove("slide-up");
      }
    });
  },
  { threshold: 0.3 }
);

// Observe elements
aboutObserver.observe(about);

if (education_section) {
  observer.observe(education_section);
}

project_cards.forEach((card) => {
  observer.observe(card);
});

skills_icons.forEach((icon) => {
  observer.observe(icon);
});

if (contact_form) {
  observer.observe(contact_form);
}

about.addEventListener("click", () => {
  about.classList.toggle("expanded");
  about.classList.toggle("collapsed");
  wrapper.classList.toggle("collapsed");

  // Handle animations based on state
  if (about.classList.contains("collapsed")) {
    wrapper.classList.remove("animate-tilt");
  } else {
    setTimeout(() => {
      wrapper.classList.add("animate-tilt");
    }, 500);
  }

  if (about.classList.contains("expanded")) {
    wrapper.classList.remove("animate-bounce");
  } else {
    setTimeout(() => {
      wrapper.classList.add("animate-bounce");
    }, 500);
  }
});

socialLinks.forEach((link) => {
  link.addEventListener("click", (e) => e.stopPropagation());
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

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    statusEl.classList.remove("success", "error");

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill in all fields before submitting.";
      statusEl.classList.add("error");
      return;
    }

    statusEl.textContent = `Thank you, ${name}! Your message has been sent. We'll get back to you soon.`;
    statusEl.classList.add("success");
    form.reset();
  });
});

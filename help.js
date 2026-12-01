const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const body = [
    `Name: ${fields.get("name")}`,
    `Reply email: ${fields.get("email")}`,
    "",
    fields.get("message"),
  ].join("\n").replace(/\r?\n/g, "\r\n");

  window.location.href = contactForm.action +
    "?subject=StudySpace%20contact&body=" + encodeURIComponent(body);
});

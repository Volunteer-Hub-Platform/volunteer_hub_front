"use strict";

// Feature 8: Contact Us
// Valid contact messages are stored by the backend.

const iconStylesheet = document.createElement("link");
iconStylesheet.setAttribute("rel", "stylesheet");
iconStylesheet.setAttribute("href", "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css");
document.head.appendChild(iconStylesheet);

// Advanced DOM construction helpers reduce unsafe innerHTML usage and improve reusability.
const createElement = (tagName, className = "", text = "") => {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};

const createIcon = (iconName, extraClassName = "") => {
  const icon = createElement("i", `bi ${iconName}${extraClassName ? ` ${extraClassName}` : ""}`);
  icon.setAttribute("aria-hidden", "true");
  return icon;
};

const createContactDetail = (iconName, label, value, href = "") => {
  const detail = createElement("div", "d-flex gap-3 mb-4");
  detail.append(createIcon(iconName, "text-primary fs-4"));

  const detailContent = createElement("div");
  detailContent.append(createElement("strong", "", label));
  detailContent.append(document.createElement("br"));

  const valueElement = href
    ? createElement("a", "text-muted", value)
    : createElement("span", "text-muted", value);

  if (href) valueElement.setAttribute("href", href);
  detailContent.append(valueElement);
  detail.append(detailContent);
  return detail;
};

const createFormField = ({
  id,
  label,
  columnClass,
  inputType = "text",
  rows,
  invalidMessage,
  autocomplete = "off"
}) => {
  const column = createElement("div", columnClass);
  const fieldLabel = createElement("label", "form-label", label);
  fieldLabel.setAttribute("for", id);

  const input = rows
    ? createElement("textarea", "form-control")
    : createElement("input", "form-control");

  input.id = id;
  input.name = id;

  if (rows) {
    input.rows = rows;
  } else {
    input.type = inputType;
  }

  if (autocomplete !== "off") input.setAttribute("autocomplete", autocomplete);

  const feedback = createElement("div", "invalid-feedback", invalidMessage);
  column.append(fieldLabel, input, feedback);
  return { column, input };
};

// Generate the contact information and frontend message form with DOM nodes.
const main = document.querySelector("main");
main.className = "container py-5";
main.replaceChildren();

const fragment = document.createDocumentFragment();

const backLink = createElement("a", "text-decoration-none d-inline-block mb-4", "");
backLink.setAttribute("href", "../index.html");
backLink.append(createIcon("bi-arrow-left"), document.createTextNode(" Back to Home"));

const header = createElement("header", "text-center mb-5");
header.append(
  createElement("p", "text-primary fw-bold text-uppercase small mb-1", "Get in touch"),
  createElement("h1", "fw-bold", "Contact Us")
);
const intro = createElement(
  "p",
  "text-muted mx-auto",
  "Have a question about volunteering or partnering with Volunteer Hub? Send us a message."
);
intro.style.maxWidth = "620px";
header.append(intro);

const contentRow = createElement("div", "row g-4");
const aside = createElement("aside", "col-lg-4");
const infoCard = createElement("div", "card border-0 shadow-sm h-100");
const infoBody = createElement("div", "card-body p-4");
infoBody.append(createElement("h2", "h5 mb-4", "Contact information"));
infoBody.append(
  createContactDetail("bi-envelope-fill", "Email", "hello@volunteerhub.org", "mailto:hello@volunteerhub.org"),
  createContactDetail("bi-telephone-fill", "Phone", "+855 12 345 678", "tel:+85512345678"),
  createContactDetail("bi-geo-alt-fill", "Location", "Phnom Penh, Cambodia")
);

infoBody.append(document.createElement("hr"));
infoBody.append(createElement("h3", "h6", "Follow us"));

const socialLinks = createElement("div", "d-flex gap-2 mt-3");
[
  ["bi-facebook", "Facebook"],
  ["bi-instagram", "Instagram"],
  ["bi-linkedin", "LinkedIn"]
].forEach(([iconName, label]) => {
  const socialLink = createElement("a", "btn btn-outline-primary btn-sm");
  socialLink.setAttribute("href", "#");
  socialLink.setAttribute("aria-label", label);
  socialLink.append(createIcon(iconName));
  socialLinks.append(socialLink);
});

infoBody.append(socialLinks);
infoCard.append(infoBody);
aside.append(infoCard);

const formColumn = createElement("div", "col-lg-8");
const formCard = createElement("div", "card border-0 shadow-sm");
const formBody = createElement("div", "card-body p-4 p-md-5");
formBody.append(createElement("h2", "h4 mb-4", "Send a message"));

const contactMessage = createElement("div", "alert d-none");
contactMessage.id = "contactMessage";
contactMessage.setAttribute("role", "alert");
contactMessage.setAttribute("aria-live", "polite");

const contactForm = createElement("form");
contactForm.id = "contactForm";
contactForm.noValidate = true;

const formGrid = createElement("div", "row g-3");
const fullNameField = createFormField({
  id: "fullName",
  label: "Full name",
  columnClass: "col-md-6",
  invalidMessage: "Please enter your full name.",
  autocomplete: "name"
});
const emailField = createFormField({
  id: "email",
  label: "Email",
  columnClass: "col-md-6",
  inputType: "email",
  invalidMessage: "Please enter a valid email address.",
  autocomplete: "email"
});
const subjectField = createFormField({
  id: "subject",
  label: "Subject",
  columnClass: "col-12",
  invalidMessage: "Please enter a subject."
});
const messageField = createFormField({
  id: "message",
  label: "Message",
  columnClass: "col-12",
  rows: 6,
  invalidMessage: "Please enter at least 10 characters."
});

formGrid.append(
  fullNameField.column,
  emailField.column,
  subjectField.column,
  messageField.column
);

const submitColumn = createElement("div", "col-12");
const submitButton = createElement("button", "btn btn-primary");
submitButton.id = "submitContactButton";
submitButton.type = "submit";
submitButton.append(createIcon("bi-send", "me-1"), document.createTextNode("Submit"));
submitColumn.append(submitButton);
formGrid.append(submitColumn);

contactForm.append(formGrid);
formBody.append(contactMessage, contactForm);
formCard.append(formBody);
formColumn.append(formCard);
contentRow.append(aside, formColumn);

fragment.append(backLink, header, contentRow);
main.append(fragment);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Displays a success or validation/storage error in the contact form.
const showContactMessage = (message, isError = false) => {
  const messageElement = document.querySelector("#contactMessage");
  messageElement.textContent = message;
  messageElement.className = `alert ${isError ? "alert-danger" : "alert-success"}`;
};

// Applies Bootstrap validation classes to a contact form field.
const setFieldValidity = (field, isValid) => {
  field.classList.toggle("is-invalid", !isValid);
  field.classList.toggle("is-valid", isValid);
};

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullNameInput = document.querySelector("#fullName");
  const emailInput = document.querySelector("#email");
  const subjectInput = document.querySelector("#subject");
  const messageInput = document.querySelector("#message");

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const subject = subjectInput.value.trim();
  const message = messageInput.value.trim();

  const nameValid = fullName.length >= 2;
  const emailValid = emailPattern.test(email);
  const subjectValid = subject.length >= 3;
  const messageValid = message.length >= 10;

  setFieldValidity(fullNameInput, nameValid);
  setFieldValidity(emailInput, emailValid);
  setFieldValidity(subjectInput, subjectValid);
  setFieldValidity(messageInput, messageValid);

  const formIsValid =
    nameValid && emailValid && subjectValid && messageValid;

  if (!formIsValid) {
    showContactMessage(
      "Please correct the highlighted fields before submitting.",
      true
    );
    return;
  }

  const submitButton = document.querySelector("#submitContactButton");
  submitButton.disabled = true;
  try {
    await window.VolunteerHubApi.request("/contact", {
      method: "POST",
      body: JSON.stringify({
      fullName,
      email,
      subject,
        message
      })
    });

    showContactMessage(
      "Thank you! Your message was sent successfully."
    );
    contactForm.reset();

    [fullNameInput, emailInput, subjectInput, messageInput].forEach((field) => {
      field.classList.remove("is-valid", "is-invalid");
    });
  } catch (error) {
    console.error("Could not save the contact message.", error);
    showContactMessage(error.message || "Your message could not be sent.", true);
  } finally {
    submitButton.disabled = false;
  }
});

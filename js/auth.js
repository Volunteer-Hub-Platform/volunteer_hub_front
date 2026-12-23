"use strict";

const api = window.VolunteerHubApi;
const isRegisterPage = window.location.pathname.toLowerCase().includes("register");
const main = document.querySelector("main");
const nextUrl = api.safeNextUrl(new URLSearchParams(window.location.search).get("next"));

const createElement = (tagName, className = "", text = "") => {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};

const row = createElement("div", "row justify-content-center");
const column = createElement("div", "col-md-8 col-lg-6");
const backLink = createElement("a", "text-decoration-none", "Back to Home");
backLink.href = "../index.html";

const card = createElement("section", "card border-0 shadow-sm mt-3");
const cardBody = createElement("div", "card-body p-4 p-md-5");
const title = createElement("h1", "h3 fw-bold mb-3", isRegisterPage ? "Create your account" : "Welcome back");
const intro = createElement(
  "p",
  "text-muted",
  isRegisterPage ? "Join Volunteer Hub to connect with your community." : "Sign in to continue to Volunteer Hub."
);
const message = createElement("div", "alert d-none");
message.id = "authMessage";
message.setAttribute("role", "alert");
message.setAttribute("aria-live", "polite");

const form = createElement("form", "d-grid gap-3");
form.id = "authForm";
form.noValidate = true;

const addField = ({ id, labelText, type = "text", required = true, autocomplete }) => {
  const wrapper = createElement("div");
  const label = createElement("label", "form-label", labelText);
  label.htmlFor = id;
  const input = createElement("input", "form-control");
  input.id = id;
  input.name = id;
  input.type = type;
  input.required = required;
  if (autocomplete) input.autocomplete = autocomplete;
  wrapper.append(label, input);
  form.append(wrapper);
  return input;
};

if (isRegisterPage) {
  addField({ id: "name", labelText: "Full name", autocomplete: "name" });
}

addField({ id: "email", labelText: "Email", type: "email", autocomplete: "email" });
addField({
  id: "password",
  labelText: "Password",
  type: "password",
  autocomplete: isRegisterPage ? "new-password" : "current-password"
});

let roleSelect;
let organizationFields;
if (isRegisterPage) {
  const roleWrapper = createElement("div");
  const roleLabel = createElement("label", "form-label", "Account type");
  roleLabel.htmlFor = "role";
  roleSelect = createElement("select", "form-select");
  roleSelect.id = "role";
  roleSelect.name = "role";
  [
    ["volunteer", "Volunteer"],
    ["ngo", "NGO"]
  ].forEach(([value, label]) => {
    const option = createElement("option", "", label);
    option.value = value;
    roleSelect.append(option);
  });
  roleWrapper.append(roleLabel, roleSelect);
  form.append(roleWrapper);

  organizationFields = createElement("div", "d-grid gap-3 d-none");
  const organizationLabel = createElement("label", "form-label", "Organization name");
  organizationLabel.htmlFor = "organizationName";
  const organizationInput = createElement("input", "form-control");
  organizationInput.id = "organizationName";
  organizationInput.name = "organizationName";
  organizationInput.required = false;
  organizationFields.append(organizationLabel, organizationInput);

  const locationLabel = createElement("label", "form-label", "Location");
  locationLabel.htmlFor = "location";
  const locationInput = createElement("input", "form-control");
  locationInput.id = "location";
  locationInput.name = "location";
  locationInput.autocomplete = "address-level2";
  organizationFields.append(locationLabel, locationInput);
  form.append(organizationFields);

  roleSelect.addEventListener("change", () => {
    const isNgo = roleSelect.value === "ngo";
    organizationFields.classList.toggle("d-none", !isNgo);
    organizationInput.required = isNgo;
    locationInput.required = isNgo;
  });
}

const submitButton = createElement(
  "button",
  "btn btn-primary w-100",
  isRegisterPage ? "Create Account" : "Log In"
);
submitButton.type = "submit";
form.append(submitButton);

const switchLink = createElement("p", "text-center mt-4 mb-0");
switchLink.append(
  document.createTextNode(isRegisterPage ? "Already have an account? " : "New to Volunteer Hub? ")
);
const switchAnchor = createElement("a", "text-decoration-none fw-semibold", isRegisterPage ? "Log in" : "Create an account");
switchAnchor.href = isRegisterPage
  ? `login.html${nextUrl ? `?next=${encodeURIComponent(nextUrl)}` : ""}`
  : `register.html${nextUrl ? `?next=${encodeURIComponent(nextUrl)}` : ""}`;
switchLink.append(switchAnchor);

cardBody.append(title, intro, message, form, switchLink);
card.append(cardBody);
column.append(backLink, card);
row.append(column);
main.replaceChildren(row);

document.title = `${isRegisterPage ? "Create Account" : "Log In"} | Volunteer Hub`;

const showMessage = (text, isError = true) => {
  message.textContent = text;
  message.className = `alert ${isError ? "alert-danger" : "alert-success"}`;
};

const redirectAfterAuth = (role) => {
  window.location.href = nextUrl || api.getDashboardUrl(role);
};

api.request("/auth/me")
  .then(({ user }) => redirectAfterAuth(user.role))
  .catch((error) => {
    if (error.status !== 401) showMessage(error.message);
  });

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.className = "alert d-none";
  submitButton.disabled = true;

  const body = {
    email: form.elements.email.value.trim(),
    password: form.elements.password.value
  };

  if (isRegisterPage) {
    body.name = form.elements.name.value.trim();
    body.role = roleSelect.value;
    if (body.role === "ngo") {
      body.organizationName = form.elements.organizationName.value.trim();
      body.location = form.elements.location.value.trim();
    }
  }

  try {
    const result = await api.request(
      isRegisterPage ? "/auth/register" : "/auth/login",
      { method: "POST", body: JSON.stringify(body) }
    );
    redirectAfterAuth(result.user.role);
  } catch (error) {
    showMessage(error.message);
  } finally {
    submitButton.disabled = false;
  }
});

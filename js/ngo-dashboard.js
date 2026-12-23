"use strict";

// Feature 7: NGO Dashboard. All activity and application data comes from the API.
let ngoProfile = { name: "NGO", email: "", location: "" };
let ngoActivities = [];
let applications = [];

// Add Bootstrap Icons dynamically so this JavaScript-only update can use icons.
const iconStylesheet = document.createElement("link");
iconStylesheet.setAttribute("rel", "stylesheet");
iconStylesheet.setAttribute("href", "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css");
document.head.appendChild(iconStylesheet);

const createElement = (tagName, className = "", text = "") => {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== "") element.textContent = text;
  return element;
};

const createIcon = (iconName, className = "") => {
  const icon = createElement("i", `bi ${iconName}${className ? ` ${className}` : ""}`);
  icon.setAttribute("aria-hidden", "true");
  return icon;
};

const formatDate = (dateString) => new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
}).format(new Date(`${dateString}T00:00:00`));

const main = document.querySelector("main");
main.className = "container-fluid px-0";
const createLink = (className, href, iconName, text) => {
  const link = createElement("a", className);
  link.href = href;
  link.append(createIcon(iconName), document.createTextNode(` ${text}`));
  return link;
};

const layout = createElement("div", "row g-0 min-vh-100");
const sidebar = createElement("aside", "col-lg-2 bg-dark text-white p-4");
const brandLink = createElement("a", "d-flex align-items-center gap-2 text-white fw-bold fs-5 text-decoration-none mb-5 ngo-sidebar-brand");
brandLink.href = "../index.html";
brandLink.setAttribute("aria-label", "Volunteer Hub home");
const brandLogo = createElement("img", "ngo-sidebar-logo");
brandLogo.src = "../images/ngo-brand-logo.png";
brandLogo.alt = "";
const brandText = createElement("span", "", "VolunteerHub");
brandLink.append(brandLogo, brandText);
const navigation = createElement("nav", "d-grid gap-2");
navigation.append(
  createLink("text-white text-decoration-none p-2 rounded bg-primary", "#overview", "bi-grid me-2", "Overview"),
  createLink("text-white-50 text-decoration-none p-2", "#activities", "bi-calendar-event me-2", "Activities"),
  createLink("text-white-50 text-decoration-none p-2", "../index.html", "bi-house me-2", "Home")
);
const logoutButton = createElement("button", "btn btn-outline-light mt-3", "Log out");
logoutButton.type = "button";
logoutButton.id = "logoutButton";
navigation.append(logoutButton);
sidebar.append(brandLink, navigation);

const dashboard = createElement("section", "col-lg-10 bg-light p-4 p-lg-5");
dashboard.id = "overview";
const pageHeader = createElement("header", "d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4");
const greeting = createElement("div");
greeting.append(
  createElement("p", "text-muted mb-1", "NGO Dashboard"),
  createElement("h1", "h3 mb-0", `Welcome, ${ngoProfile.name}`)
);
const openCreateButton = createElement("button", "btn btn-primary");
openCreateButton.id = "openCreateForm";
openCreateButton.type = "button";
openCreateButton.append(createIcon("bi-plus-circle", "me-1"), document.createTextNode("Create Activity"));
pageHeader.append(greeting, openCreateButton);

const profileCard = createElement("article", "card border-0 shadow-sm mb-4");
const profileCardBody = createElement("div", "card-body d-flex flex-wrap align-items-center gap-3");
const avatar = createElement(
  "div",
  "rounded-circle bg-primary text-white d-grid place-items-center fs-4 fw-bold",
  ngoProfile.name.charAt(0).toUpperCase()
);
avatar.style.width = "72px";
avatar.style.height = "72px";
avatar.style.placeItems = "center";
avatar.style.overflow = "hidden";
const profileDetails = createElement("div", "flex-grow-1");
profileDetails.append(
  createElement("span", "text-primary fw-bold small text-uppercase", "NGO profile"),
  createElement("h2", "h5 mb-1", ngoProfile.name),
  createElement("p", "text-muted mb-1", `${ngoProfile.email} · ${ngoProfile.location}`),
  createElement("p", "text-muted mb-1 ngo-profile-extra"),
  createElement("p", "text-muted mb-0 ngo-profile-description")
);
const editProfileButton = createElement("button", "btn btn-outline-primary ms-md-auto");
editProfileButton.type = "button";
editProfileButton.id = "editNgoProfile";
editProfileButton.append(createIcon("bi-pencil", "me-1"), document.createTextNode("Edit Profile"));
profileCardBody.append(avatar, profileDetails, editProfileButton);
profileCard.append(profileCardBody);

const profileModal = createElement("div", "ngo-profile-modal d-none");
profileModal.id = "ngoProfileModal";
profileModal.innerHTML = `
  <div class="ngo-profile-modal-backdrop"></div>
  <section class="ngo-profile-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="ngoProfileModalTitle">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h5 mb-0" id="ngoProfileModalTitle">Edit NGO Profile</h2>
      <button type="button" class="btn-close" id="closeNgoProfileModal" aria-label="Close"></button>
    </div>
    <div id="ngoProfileFormMessage" class="alert d-none" role="alert"></div>
    <form id="ngoProfileForm" class="row g-3" novalidate>
      <div class="col-12">
        <label class="form-label" for="ngoProfilePhoto">Organization photo</label>
        <input class="form-control" id="ngoProfilePhoto" type="file" accept="image/jpeg,image/png,image/webp">
        <div class="form-text">JPG, PNG, or WebP. Maximum 2 MB.</div>
      </div>
      <div class="col-md-6"><label class="form-label" for="ngoProfileName">Organization name</label><input class="form-control" id="ngoProfileName" required></div>
      <div class="col-md-6"><label class="form-label" for="ngoProfileLocation">Location</label><input class="form-control" id="ngoProfileLocation" required></div>
      <div class="col-md-6"><label class="form-label" for="ngoProfilePhone">Phone</label><input class="form-control" id="ngoProfilePhone" type="tel" maxlength="50"></div>
      <div class="col-md-6"><label class="form-label" for="ngoProfileWebsite">Website</label><input class="form-control" id="ngoProfileWebsite" type="url" maxlength="500"></div>
      <div class="col-12"><label class="form-label" for="ngoProfileDescription">About your organization</label><textarea class="form-control" id="ngoProfileDescription" rows="4" maxlength="1000"></textarea></div>
      <div class="col-12 d-flex justify-content-end gap-2">
        <button type="button" class="btn btn-outline-secondary" id="cancelNgoProfileModal">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Changes</button>
      </div>
    </form>
  </section>`;
document.body.append(profileModal);

const dashboardMessage = createElement("div", "alert d-none");
dashboardMessage.setAttribute("role", "alert");
dashboardMessage.setAttribute("aria-live", "polite");

const statisticsRow = createElement("div", "row g-3 mb-4");
[
  ["Published activities", "publishedCount"],
  ["Registered volunteers", "volunteerCount"]
].forEach(([label, id]) => {
  const column = createElement("div", "col-md-6");
  const card = createElement("article", "card border-0 shadow-sm");
  const body = createElement("div", "card-body");
  const value = createElement("h2", "mb-0", "0");
  value.id = id;
  body.append(createElement("span", "text-muted", label), value);
  card.append(body);
  column.append(card);
  statisticsRow.append(column);
});

const createFormField = (id, labelText, columnClass, inputType = "text", isTextarea = false) => {
  const column = createElement("div", columnClass);
  const label = createElement("label", "form-label", labelText);
  label.htmlFor = id;
  const input = createElement(isTextarea ? "textarea" : "input", "form-control");
  input.id = id;
  if (isTextarea) input.rows = 3;
  else input.type = inputType;
  input.required = true;
  column.append(label, input);
  return column;
};

const formSection = createElement("section", "card border-0 shadow-sm mb-4 d-none");
formSection.id = "activityFormSection";
const formCardBody = createElement("div", "card-body");
const formHeader = createElement("div", "d-flex justify-content-between align-items-center");
const formTitle = createElement("h2", "h5", "Create Activity");
formTitle.id = "activityFormTitle";
const closeFormButton = createElement("button", "btn-close");
closeFormButton.id = "closeActivityForm";
closeFormButton.type = "button";
closeFormButton.setAttribute("aria-label", "Close form");
formHeader.append(formTitle, closeFormButton);

const formMessage = createElement("div", "alert d-none mt-3");
formMessage.id = "formMessage";
formMessage.setAttribute("role", "alert");
const activityForm = createElement("form", "row g-3");
activityForm.id = "activityForm";
activityForm.noValidate = true;
const hiddenId = createElement("input");
hiddenId.id = "activityId";
hiddenId.type = "hidden";
activityForm.append(
  hiddenId,
  createFormField("activityTitle", "Title", "col-md-6"),
  createFormField("activityCategory", "Category", "col-md-6"),
  createFormField("activityDate", "Date", "col-md-4", "date"),
  createFormField("activityLocation", "Location", "col-md-4"),
  createFormField("activityVolunteerCount", "Volunteers needed", "col-md-4", "number")
);
const volunteerCountInput = activityForm.querySelector("#activityVolunteerCount");
volunteerCountInput.min = "1";
const descriptionColumn = createFormField(
  "activityDescription",
  "Description",
  "col-12",
  "text",
  true
);
activityForm.append(descriptionColumn);
const submitColumn = createElement("div", "col-12");
const saveButton = createElement("button", "btn btn-primary", "Save Activity");
saveButton.type = "submit";
submitColumn.append(saveButton);
activityForm.append(submitColumn);
formCardBody.append(formHeader, formMessage, activityForm);
formSection.append(formCardBody);

const activitiesSection = createElement("section", "card border-0 shadow-sm");
activitiesSection.id = "activities";
const activitiesBody = createElement("div", "card-body");
const activityListHeading = createElement("h2", "h5 mb-3", "Your Activities");
const activityList = createElement("div");
activityList.id = "activityList";
activitiesBody.append(activityListHeading, activityList);
activitiesSection.append(activitiesBody);

dashboard.append(pageHeader, dashboardMessage, profileCard, statisticsRow, formSection, activitiesSection);
layout.append(sidebar, dashboard);
main.replaceChildren(layout);

const updateStatistics = () => {
  document.querySelector("#publishedCount").textContent =
    ngoActivities.filter((activity) => activity.status === "published").length;
  const volunteerTotal = applications.filter(
    (application) => ["pending", "approved"].includes(application.status)
  ).length;
  document.querySelector("#volunteerCount").textContent = volunteerTotal;
};

const createActionButton = (className, iconName, text, activityId) => {
  const button = createElement("button", className);
  button.type = "button";
  button.dataset.id = activityId;
  button.append(createIcon(iconName), document.createTextNode(` ${text}`));
  return button;
};

const createVolunteerList = (activity) => {
  const list = createElement("div", "volunteer-list mt-3");
  list.dataset.id = activity.id;
  list.hidden = true;
  const activityApplications = applications.filter(
    (application) => String(application.activityId) === String(activity.id)
  );

  if (activityApplications.length === 0) {
    list.append(createElement("p", "text-muted mb-0", "No volunteers registered."));
    return list;
  }

  const responsiveTable = createElement("div", "table-responsive");
  const table = createElement("table", "table align-middle mb-0");
  const tableHead = createElement("thead");
  const headingRow = createElement("tr");
  headingRow.append(
    createElement("th", "", "Volunteer"),
    createElement("th", "", "Hours"),
    createElement("th", "", "Registration status")
  );
  tableHead.append(headingRow);

  const tableBody = createElement("tbody");
  activityApplications.forEach((application) => {
    const row = createElement("tr");
    const nameCell = createElement("td", "", application.volunteerName);
    const hoursCell = createElement("td");
    const hoursInput = createElement("input", "form-control form-control-sm volunteer-hours");
    hoursInput.type = "number";
    hoursInput.min = "0";
    hoursInput.max = "24";
    hoursInput.step = "1";
    hoursInput.value = application.volunteerHours ?? 0;
    hoursInput.dataset.applicationId = application.id;
    hoursInput.setAttribute("aria-label", `Volunteer hours for ${application.volunteerName}`);
    hoursCell.append(hoursInput);
    const statusCell = createElement("td");
    const statusSelect = createElement("select", "form-select form-select-sm volunteer-status");
    statusSelect.dataset.applicationId = application.id;
    statusSelect.setAttribute("aria-label", `Status for ${application.volunteerName}`);
    ["pending", "approved", "rejected", "completed"].forEach((status) => {
      const option = createElement("option", "", status.charAt(0).toUpperCase() + status.slice(1));
      option.value = status;
      option.selected = status === application.status;
      statusSelect.append(option);
    });
    statusCell.append(statusSelect);
    row.append(nameCell, hoursCell, statusCell);
    tableBody.append(row);
  });

  table.append(tableHead, tableBody);
  responsiveTable.append(table);
  list.append(responsiveTable);
  return list;
};

// Generates one published activity card, including edit/delete and volunteer controls.
const createActivityCard = (activity) => {
  const card = createElement("article", "border rounded p-3 mb-3");
  card.dataset.id = activity.id;
  const summaryRow = createElement("div", "d-flex flex-wrap justify-content-between gap-3");
  const details = createElement("div");
  const categoryBadge = createElement("span", "badge text-bg-primary", activity.category);
  details.append(categoryBadge);
  if (activity.status !== "published") {
    details.append(createElement("span", "badge text-bg-secondary ms-2", activity.status));
  }
  details.append(
    createElement("h3", "h5 mt-2 mb-1", activity.title),
    createElement("p", "text-muted mb-1", `${activity.location} · ${formatDate(activity.date)}`),
    createElement("p", "small mb-0", activity.description)
  );

  const actions = createElement("div", "d-flex align-content-start flex-wrap gap-2");
  const editButton = createActionButton(
    "btn btn-sm btn-outline-primary edit-activity",
    "bi-pencil",
    "Edit",
    activity.id
  );
  const deleteButton = createActionButton(
    "btn btn-sm btn-outline-danger delete-activity",
    "bi-trash",
    "Cancel",
    activity.id
  );
  if (activity.status !== "published") {
    editButton.disabled = true;
    deleteButton.disabled = true;
  }
  const volunteerButton = createActionButton(
    "btn btn-sm btn-outline-secondary toggle-volunteers",
    "bi-people",
    `Volunteers (${applications.filter(
      (application) => String(application.activityId) === String(activity.id)
    ).length})`,
    activity.id
  );
  volunteerButton.setAttribute("aria-expanded", "false");
  actions.append(editButton, deleteButton, volunteerButton);
  summaryRow.append(details, actions);
  card.append(summaryRow, createVolunteerList(activity));
  return card;
};

// Renders the activity collection or an empty-state message.
const renderActivities = () => {
  const activityList = document.querySelector("#activityList");

  if (ngoActivities.length === 0) {
    activityList.replaceChildren(
      createElement("p", "text-muted mb-0", "No activities published yet.")
    );
  } else {
    const fragment = document.createDocumentFragment();
    ngoActivities.forEach((activity) => fragment.append(createActivityCard(activity)));
    activityList.replaceChildren(fragment);
  }

  updateStatistics();
};

const refreshData = async () => {
  const [profileResult, activityResult, applicationResult] = await Promise.all([
    window.VolunteerHubApi.request("/profile"),
    window.VolunteerHubApi.request("/activities/ngo/mine"),
    window.VolunteerHubApi.request("/ngo/applications")
  ]);
  ngoProfile = {
    name: profileResult.organization?.name || profileResult.user.name,
    email: profileResult.user.email,
    location: profileResult.organization?.location || profileResult.user.location || "Not provided",
    phone: profileResult.organization?.phone || "",
    website: profileResult.organization?.website || "",
    description: profileResult.organization?.description || "",
    photoUrl: profileResult.organization?.photo_url || ""
  };
  ngoActivities = activityResult.activities;
  applications = applicationResult.applications;
  greeting.querySelector("h1").textContent = `Welcome, ${ngoProfile.name}`;
  if (ngoProfile.photoUrl) {
    avatar.innerHTML = "";
    const photo = document.createElement("img");
    photo.src = ngoProfile.photoUrl;
    photo.alt = `${ngoProfile.name} profile photo`;
    photo.style.width = "100%";
    photo.style.height = "100%";
    photo.style.objectFit = "cover";
    avatar.append(photo);
  } else {
    avatar.textContent = ngoProfile.name.charAt(0).toUpperCase();
  }
  profileDetails.querySelector("h2").textContent = ngoProfile.name;
  profileDetails.querySelector("p").textContent = `${ngoProfile.email} · ${ngoProfile.location}`;
  const extra = profileDetails.querySelector(".ngo-profile-extra");
  extra.textContent = [ngoProfile.phone, ngoProfile.website].filter(Boolean).join(" · ");
  extra.classList.toggle("d-none", !extra.textContent);
  const description = profileDetails.querySelector(".ngo-profile-description");
  description.textContent = ngoProfile.description;
  description.classList.toggle("d-none", !ngoProfile.description);
  dashboardMessage.className = "alert d-none";
  renderActivities();
};

const closeNgoProfileModal = () => {
  profileModal.classList.add("d-none");
  document.body.classList.remove("ngo-profile-modal-open");
};

document.querySelector("#editNgoProfile").addEventListener("click", () => {
  document.querySelector("#ngoProfileName").value = ngoProfile.name || "";
  document.querySelector("#ngoProfileLocation").value = ngoProfile.location === "Not provided" ? "" : ngoProfile.location;
  document.querySelector("#ngoProfilePhone").value = ngoProfile.phone || "";
  document.querySelector("#ngoProfileWebsite").value = ngoProfile.website || "";
  document.querySelector("#ngoProfileDescription").value = ngoProfile.description || "";
  document.querySelector("#ngoProfilePhoto").value = "";
  document.querySelector("#ngoProfileFormMessage").className = "alert d-none";
  profileModal.classList.remove("d-none");
  document.body.classList.add("ngo-profile-modal-open");
});

document.querySelector("#closeNgoProfileModal").addEventListener("click", closeNgoProfileModal);
document.querySelector("#cancelNgoProfileModal").addEventListener("click", closeNgoProfileModal);
profileModal.querySelector(".ngo-profile-modal-backdrop").addEventListener("click", closeNgoProfileModal);

document.querySelector("#ngoProfileForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData();
  formData.append("name", document.querySelector("#ngoProfileName").value.trim());
  formData.append("location", document.querySelector("#ngoProfileLocation").value.trim());
  formData.append("phone", document.querySelector("#ngoProfilePhone").value.trim());
  formData.append("website", document.querySelector("#ngoProfileWebsite").value.trim());
  formData.append("description", document.querySelector("#ngoProfileDescription").value.trim());
  const photo = document.querySelector("#ngoProfilePhoto").files[0];
  if (photo) formData.append("photo", photo);

  const submitButton = event.currentTarget.querySelector('[type="submit"]');
  const message = document.querySelector("#ngoProfileFormMessage");
  submitButton.disabled = true;
  try {
    await window.VolunteerHubApi.request("/profile", { method: "PATCH", body: formData });
    await refreshData();
    message.textContent = "Profile updated successfully.";
    message.className = "alert alert-success";
    window.setTimeout(closeNgoProfileModal, 600);
  } catch (error) {
    message.textContent = error.message;
    message.className = "alert alert-danger";
  } finally {
    submitButton.disabled = false;
  }
});

// Displays a success or validation message inside the activity form.
const showFormMessage = (message, isError = false) => {
  const messageElement = document.querySelector("#formMessage");
  messageElement.textContent = message;
  messageElement.className = `alert mt-3 ${isError ? "alert-danger" : "alert-success"}`;
};

// Opens the create/edit form and copies an existing activity into its fields.
const openActivityForm = (activity = null) => {
  const formSection = document.querySelector("#activityFormSection");
  formSection.classList.remove("d-none");
  document.querySelector("#activityFormTitle").textContent =
    activity ? "Edit Activity" : "Create Activity";
  document.querySelector("#formMessage").className = "alert d-none mt-3";

  document.querySelector("#activityId").value = activity ? activity.id : "";
  document.querySelector("#activityTitle").value = activity ? activity.title : "";
  document.querySelector("#activityCategory").value = activity ? activity.category : "";
  document.querySelector("#activityDate").value = activity ? activity.date : "";
  document.querySelector("#activityLocation").value = activity ? activity.location : "";
  document.querySelector("#activityVolunteerCount").value = activity ? activity.volunteersNeeded : "";
  document.querySelector("#activityDescription").value = activity ? activity.description : "";
  formSection.scrollIntoView({ behavior: "smooth", block: "start" });
};

document.querySelector("#openCreateForm").addEventListener("click", () => openActivityForm());

document.querySelector("#closeActivityForm").addEventListener("click", () => {
  document.querySelector("#activityFormSection").classList.add("d-none");
});

document.querySelector("#activityForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const idValue = document.querySelector("#activityId").value;
  const title = document.querySelector("#activityTitle").value.trim();
  const category = document.querySelector("#activityCategory").value.trim();
  const date = document.querySelector("#activityDate").value;
  const location = document.querySelector("#activityLocation").value.trim();
  const volunteersNeeded = Number(document.querySelector("#activityVolunteerCount").value);
  const description = document.querySelector("#activityDescription").value.trim();

  if (!title || !category || !date || !location || !description || volunteersNeeded < 1) {
    showFormMessage("Please complete every field and enter at least 1 volunteer.", true);
    return;
  }

  const payload = { title, category, date, location, volunteersNeeded, description };
  const submitButton = document.querySelector("#activityForm button[type='submit']");
  submitButton.disabled = true;
  try {
    await window.VolunteerHubApi.request(
      idValue ? `/activities/${encodeURIComponent(idValue)}` : "/activities",
      { method: idValue ? "PATCH" : "POST", body: JSON.stringify(payload) }
    );
    await refreshData();
    showFormMessage(idValue ? "Activity updated successfully." : "Activity created successfully.");
    window.setTimeout(() => {
      document.querySelector("#activityFormSection").classList.add("d-none");
    }, 500);
  } catch (error) {
    showFormMessage(error.message, true);
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#activityList").addEventListener("click", async (event) => {
  const editButton = event.target.closest(".edit-activity");
  const deleteButton = event.target.closest(".delete-activity");
  const volunteerButton = event.target.closest(".toggle-volunteers");

  if (editButton) {
    const activity = ngoActivities.find(
      (item) => String(item.id) === editButton.dataset.id
    );
    if (activity) openActivityForm(activity);
  }

  if (deleteButton) {
    const activityId = deleteButton.dataset.id;
    const activity = ngoActivities.find((item) => String(item.id) === activityId);

    if (activity && window.confirm(`Cancel "${activity.title}"?`)) {
      try {
        await window.VolunteerHubApi.request(
          `/activities/${encodeURIComponent(activityId)}`,
          { method: "DELETE" }
        );
        await refreshData();
      } catch (error) {
        dashboardMessage.textContent = error.message;
        dashboardMessage.className = "alert alert-danger";
      }
    }
  }

  if (volunteerButton) {
    const volunteerList = document.querySelector(
      `.volunteer-list[data-id="${volunteerButton.dataset.id}"]`
    );
    if (!volunteerList) return;

    volunteerList.hidden = !volunteerList.hidden;
    volunteerButton.setAttribute("aria-expanded", String(!volunteerList.hidden));
  }
});

document.querySelector("#activityList").addEventListener("change", async (event) => {
  const control = event.target.closest(".volunteer-status, .volunteer-hours");
  if (!control) return;
  const row = control.closest("tr");
  const statusSelect = row.querySelector(".volunteer-status");
  const hoursInput = row.querySelector(".volunteer-hours");
  const applicationId = statusSelect.dataset.applicationId;
  const volunteerHours = Number(hoursInput.value);
  if (!Number.isInteger(volunteerHours) || volunteerHours < 0 || volunteerHours > 24) {
    dashboardMessage.textContent = "Volunteer hours must be a whole number from 0 to 24.";
    dashboardMessage.className = "alert alert-danger";
    return;
  }

  try {
    await window.VolunteerHubApi.request(
      `/ngo/applications/${encodeURIComponent(applicationId)}`,
      {
        method: "PATCH",
        body: JSON.stringify({ status: statusSelect.value, volunteerHours })
      }
    );
    await refreshData();
  } catch (error) {
    dashboardMessage.textContent = error.message;
    dashboardMessage.className = "alert alert-danger";
  }
});

logoutButton.addEventListener("click", async () => {
  try {
    await window.VolunteerHubApi.request("/auth/logout", { method: "POST" });
    window.location.href = "../index.html";
  } catch (error) {
    dashboardMessage.textContent = error.message;
    dashboardMessage.className = "alert alert-danger";
  }
});

const loadDashboard = async () => {
  try {
    const { user } = await window.VolunteerHubApi.request("/auth/me");
    if (user.role !== "ngo") {
      window.location.href = window.VolunteerHubApi.getDashboardUrl(user.role);
      return;
    }
    await refreshData();
  } catch (error) {
    if (error.status === 401) {
      const next = `${window.location.pathname}${window.location.search}`;
      window.location.href = `login.html?next=${encodeURIComponent(next)}`;
      return;
    }
    dashboardMessage.textContent = error.message;
    dashboardMessage.className = "alert alert-danger";
  }
};

loadDashboard();


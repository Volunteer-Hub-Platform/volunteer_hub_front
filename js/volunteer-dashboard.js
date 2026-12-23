"use strict";

const TODAY = new Date();
let profile;
let registrations = [];

/**
 * Converts a full name into a short, uppercase avatar label.
 * @param {string} name - The volunteer's full name.
 * @returns {string} Initials containing no more than two characters.
 */
const getInitials = (name) => name
  .split(" ")
  .filter(Boolean)
  .map((part) => part[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

/**
 * Formats an ISO date for display in the dashboard.
 * A local start time prevents the date from shifting across time zones.
 * @param {string} dateString - An activity date in YYYY-MM-DD format.
 * @returns {string} A human-readable date such as "Jan 18, 2027".
 */
const formatDate = (dateString) => new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
}).format(new Date(`${dateString}T00:00:00`));

/**
 * Checks whether a registration belongs in the upcoming activities section.
 * @param {object} registration - A volunteer registration record.
 * @returns {boolean} True when the activity is current/future and not cancelled.
 */
const isUpcoming = (registration) => {
  const activityDate = new Date(`${registration.date}T23:59:59`);
  return activityDate >= TODAY
    && !["cancelled", "rejected", "completed"].includes(registration.status.toLowerCase());
};

// Maps an activity status to the matching CSS class for a status badge.
const statusClass = (status) => `status-${status.toLowerCase()}`;
const displayStatus = (status) => status.charAt(0).toUpperCase() + status.slice(1);

const createElement = (tagName, className = "", text = "") => {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== "") element.textContent = text;
  return element;
};

// Writes profile details and initials into the dashboard and header elements.
const renderProfile = () => {
  const initials = getInitials(profile.name);
  document.querySelector("#welcomeMessage").textContent = `Welcome back, ${profile.name.split(" ")[0]}!`;
  document.querySelector("#profileName").textContent = profile.name;
  document.querySelector("#profileEmail").textContent = profile.email;
  document.querySelector("#profileLocation").textContent = profile.location || "Not provided";
  document.querySelector("#profileInitials").textContent = initials;
  document.querySelector("#headerInitials").textContent = initials;

  [
    [document.querySelector("#profilePhoto"), document.querySelector("#profileInitials")],
    [document.querySelector("#headerProfilePhoto"), document.querySelector("#headerInitials")]
  ].forEach(([image, initialsElement]) => {
    if (profile.photo_url) {
      image.src = profile.photo_url;
      image.hidden = false;
      initialsElement.hidden = true;
    } else {
      image.hidden = true;
      image.removeAttribute("src");
      initialsElement.hidden = false;
    }
  });

  [["#profilePhone", profile.phone], ["#profileInterests", profile.interests]].forEach(([selector, value]) => {
    const element = document.querySelector(selector);
    element.classList.toggle("d-none", !value);
    element.querySelector("span").textContent = value || "";
  });
  const bioElement = document.querySelector("#profileBio");
  bioElement.classList.toggle("d-none", !profile.bio);
  bioElement.textContent = profile.bio || "";
};

// Calculates registration totals and the total completed volunteer hours.
const renderStatistics = () => {
  const upcoming = registrations.filter(isUpcoming);
  const completed = registrations.filter((registration) => registration.status === "completed");
  const completedHours = completed.reduce(
    (total, registration) => total + Number(registration.volunteerHours || 0),
    0
  );

  document.querySelector("#totalRegistrations").textContent = registrations.length;
  document.querySelector("#upcomingCount").textContent = upcoming.length;
  document.querySelector("#completedCount").textContent = completed.length;
  document.querySelector("#impactHours").textContent = `${completedHours}h`;
};

// Builds upcoming activity cards sorted from the nearest date to the furthest.
const renderUpcoming = () => {
  const container = document.querySelector("#upcomingActivities");
  const upcoming = registrations
    .filter(isUpcoming)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  // Show a clear empty state when the volunteer has no future registrations.
  if (upcoming.length === 0) {
    container.replaceChildren(
      createElement("div", "empty-dashboard", "No upcoming registrations yet.")
    );
    return;
  }

  const fragment = document.createDocumentFragment();
  upcoming.forEach((registration) => {
    const date = new Date(`${registration.date}T00:00:00`);
    const card = createElement("article", "registration-card");
    const dateBadge = createElement("div", "date-badge");
    dateBadge.append(
      createElement("strong", "", date.getDate()),
      createElement("span", "", date.toLocaleString("en-US", { month: "short" }))
    );

    const details = createElement("div");
    details.append(
      createElement("h3", "", registration.title),
      createElement("p", "", `${registration.ngo} · ${registration.location}`)
    );

    const status = createElement(
      "span",
      `status-badge ${statusClass(registration.status)}`,
      displayStatus(registration.status)
    );
    card.append(dateBadge, details, status);
    fragment.append(card);
  });
  container.replaceChildren(fragment);
};

// Builds the registration history table with the newest activity shown first.
const renderHistory = () => {
  const tableBody = document.querySelector("#registrationHistory");

  // Display an empty table row instead of an unlabeled, blank table.
  if (registrations.length === 0) {
    const row = createElement("tr");
    const cell = createElement("td", "text-center py-4 text-muted", "No registration history.");
    cell.colSpan = 4;
    row.append(cell);
    tableBody.replaceChildren(row);
    return;
  }

  // Copy before sorting so the original saved registration array remains unchanged.
  const fragment = document.createDocumentFragment();
  registrations
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach((registration) => {
      const row = createElement("tr");
      const titleCell = createElement("td");
      titleCell.append(createElement("strong", "", registration.title));
      const ngoCell = createElement("td", "", registration.ngo);
      const dateCell = createElement("td", "", formatDate(registration.date));
      const statusCell = createElement("td");
      statusCell.append(createElement(
        "span",
        `status-badge ${statusClass(registration.status)}`,
        displayStatus(registration.status)
      ));
      row.append(titleCell, ngoCell, dateCell, statusCell);
      fragment.append(row);
    });
  tableBody.replaceChildren(fragment);
};

// Copies the current saved profile values into the edit-profile form fields.
const populateProfileForm = () => {
  document.querySelector("#profileNameInput").value = profile.name;
  document.querySelector("#profileEmailInput").value = profile.email;
  document.querySelector("#profileLocationInput").value = profile.location || "";
  document.querySelector("#profilePhoneInput").value = profile.phone || "";
  document.querySelector("#profileInterestsInput").value = profile.interests || "";
  document.querySelector("#profileBioInput").value = profile.bio || "";
};

// Displays a success or validation error message inside the profile modal.
const showProfileMessage = (message, isError = false) => {
  const messageElement = document.querySelector("#profileFormMessage");
  messageElement.textContent = message;
  messageElement.className = `alert ${isError ? "alert-danger" : "alert-success"}`;
};

document.querySelector("#profileForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.querySelector("#profileNameInput").value.trim();
  const location = document.querySelector("#profileLocationInput").value.trim();
  const phone = document.querySelector("#profilePhoneInput").value.trim();
  const interests = document.querySelector("#profileInterestsInput").value.trim();
  const bio = document.querySelector("#profileBioInput").value.trim();
  const photo = document.querySelector("#profilePhotoInput").files[0];
  const formData = new FormData();
  formData.append("name", name);
  formData.append("location", location);
  formData.append("phone", phone);
  formData.append("interests", interests);
  formData.append("bio", bio);
  if (photo) formData.append("photo", photo);
  const submitButton = event.currentTarget.querySelector('[type="submit"]');
  submitButton.disabled = true;
  try {
    const result = await window.VolunteerHubApi.request("/profile", {
      method: "PATCH",
      body: formData
    });
    profile = result.user;
    renderProfile();
    showProfileMessage("Profile updated successfully.");
    window.setTimeout(() => {
      bootstrap.Modal.getOrCreateInstance(document.querySelector("#profileModal")).hide();
    }, 600);
  } catch (error) {
    showProfileMessage(error.message, true);
  } finally {
    submitButton.disabled = false;
  }
});

// Populate the form and hide old messages each time Edit Profile is opened.
document.querySelector("#editProfileButton").addEventListener("click", () => {
  populateProfileForm();
  document.querySelector("#profileFormMessage").className = "alert d-none";
});

const logoutModal = new bootstrap.Modal(document.querySelector("#logoutModal"));

// Ask before returning to the home page.
document.querySelector("#logoutButton").addEventListener("click", () => logoutModal.show());

document.querySelector("#confirmLogout").addEventListener("click", async () => {
  try {
    await window.VolunteerHubApi.request("/auth/logout", { method: "POST" });
    logoutModal.hide();
    window.location.href = "../index.html";
  } catch (error) {
    window.alert(error.message);
  }
});

// Toggle the mobile sidebar and synchronize its aria-expanded accessibility state.
document.querySelector("#sidebarToggle").addEventListener("click", (event) => {
  const sidebar = document.querySelector("#dashboardSidebar");
  const isOpen = sidebar.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile sidebar after a navigation item is selected.
document.querySelectorAll(".sidebar-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#dashboardSidebar").classList.remove("open");
  });
});

const loadDashboard = async () => {
  try {
    const { user } = await window.VolunteerHubApi.request("/auth/me");
    if (user.role !== "volunteer") {
      window.location.href = window.VolunteerHubApi.getDashboardUrl(user.role);
      return;
    }

    const [profileResult, applicationResult] = await Promise.all([
      window.VolunteerHubApi.request("/profile"),
      window.VolunteerHubApi.request("/applications/me")
    ]);
    profile = profileResult.user;
    registrations = applicationResult.applications;
    renderProfile();
    renderStatistics();
    renderUpcoming();
    renderHistory();
  } catch (error) {
    if (error.status === 401) {
      const next = `${window.location.pathname}${window.location.search}`;
      window.location.href = `login.html?next=${encodeURIComponent(next)}`;
      return;
    }
    document.querySelector("#upcomingActivities").textContent = error.message;
  }
};

loadDashboard();

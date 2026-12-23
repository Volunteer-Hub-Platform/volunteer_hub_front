"use strict";

const api = window.VolunteerHubApi;
const adminMessage = document.querySelector("#adminMessage");
const tableContainer = document.querySelector("#tableContainer");
const tableStatus = document.querySelector("#tableStatus");
const sectionTitle = document.querySelector("#sectionTitle");
const sectionDescription = document.querySelector("#sectionDescription");
const searchInput = document.querySelector("#searchInput");
const filterRow = document.querySelector("#filterRow");
let activeTab = "users";

const sections = {
  users: {
    title: "Users",
    description: "Find accounts and manage access.",
    endpoint: "/admin/users",
    key: "users"
  },
  organizations: {
    title: "Organizations",
    description: "Review organization profiles and verify trusted NGOs.",
    endpoint: "/admin/organizations",
    key: "organizations"
  },
  activities: {
    title: "Activities",
    description: "Review published opportunities and update listing status.",
    endpoint: "/admin/activities",
    key: "activities"
  },
  applications: {
    title: "Applications",
    description: "Review volunteer applications and recorded service hours.",
    endpoint: "/admin/applications",
    key: "applications"
  },
  messages: {
    title: "Contact messages",
    description: "Read messages submitted through the public contact form.",
    endpoint: "/admin/messages",
    key: "messages"
  }
};

const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.valueOf())
    ? escapeHtml(value)
    : escapeHtml(new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date));
};

const statusPill = (status, label = status) =>
  `<span class="status-pill ${escapeHtml(status)}">${escapeHtml(label)}</span>`;

const statusSelect = (name, value, options) => `
  <select class="form-select form-select-sm" aria-label="${escapeHtml(name)}">
    ${options.map((option) => `<option value="${escapeHtml(option)}"${option === value ? " selected" : ""}>${escapeHtml(option)}</option>`).join("")}
  </select>`;

const showMessage = (text, isError = false) => {
  adminMessage.textContent = text;
  adminMessage.className = `alert ${isError ? "alert-danger" : "alert-success"}`;
};

const clearMessage = () => {
  adminMessage.textContent = "";
  adminMessage.className = "alert d-none";
};

const setTable = (headers, rows, emptyText) => {
  if (!rows.length) {
    tableContainer.innerHTML = `<p class="text-muted p-3 mb-0">${escapeHtml(emptyText)}</p>`;
    return;
  }
  tableContainer.innerHTML = `
    <table class="table table-hover align-middle mb-0">
      <thead><tr>${headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("")}</tr></thead>
      <tbody>${rows.join("")}</tbody>
    </table>`;
};

const renderUsers = (users) => setTable(
  ["Account", "Role", "Organization", "Location", "Access", "Action"],
  users.map((user) => `
    <tr>
      <td><strong>${escapeHtml(user.name)}</strong><div class="small text-muted">${escapeHtml(user.email)}</div></td>
      <td>${escapeHtml(user.role)}</td>
      <td>${escapeHtml(user.organizationName || "—")}</td>
      <td>${escapeHtml(user.location || "—")}</td>
      <td>${statusPill(user.isActive ? "active" : "inactive", user.isActive ? "Active" : "Disabled")}</td>
      <td><button class="btn btn-sm ${user.isActive ? "btn-outline-danger" : "btn-outline-success"}"
        type="button" data-action="toggle-user" data-id="${escapeHtml(user.id)}"
        data-active="${user.isActive}" ${user.isCurrentUser ? "disabled title=\"You cannot deactivate your own account\"" : ""}>
        ${user.isCurrentUser ? "Current account" : user.isActive ? "Deactivate" : "Reactivate"}</button></td>
    </tr>`),
  "No accounts match your search."
);

const renderOrganizations = (organizations) => setTable(
  ["Organization", "Account owner", "Location", "Activities", "Verification", "Action"],
  organizations.map((organization) => `
    <tr>
      <td><strong>${escapeHtml(organization.name)}</strong>
        <div class="small text-muted">${escapeHtml(organization.website || "")}</div></td>
      <td>${escapeHtml(organization.ownerName)}<div class="small text-muted">${escapeHtml(organization.ownerEmail)}</div></td>
      <td>${escapeHtml(organization.location || "—")}</td>
      <td>${escapeHtml(organization.publishedActivityCount)} published <span class="text-muted">/ ${escapeHtml(organization.activityCount)} total</span></td>
      <td>${statusPill(organization.isVerified ? "verified" : "pending", organization.isVerified ? "Verified" : "Unverified")}</td>
      <td><button class="btn btn-sm ${organization.isVerified ? "btn-outline-secondary" : "btn-outline-primary"}"
        type="button" data-action="toggle-organization" data-id="${escapeHtml(organization.id)}"
        data-verified="${organization.isVerified}">${organization.isVerified ? "Remove verification" : "Verify NGO"}</button></td>
    </tr>`),
  "No organizations match your search."
);

const renderActivities = (activities) => setTable(
  ["Activity", "Organization", "Date and location", "Volunteers", "Status", "Update"],
  activities.map((activity) => `
    <tr>
      <td><strong>${escapeHtml(activity.title)}</strong><div class="small text-muted">${escapeHtml(activity.category)}</div></td>
      <td>${escapeHtml(activity.ngo)}</td>
      <td>${formatDate(activity.date)}<div class="small text-muted">${escapeHtml(activity.location)}</div></td>
      <td>${escapeHtml(activity.registeredCount)} / ${escapeHtml(activity.volunteersNeeded)}</td>
      <td>${statusPill(activity.status)}</td>
      <td><div class="d-flex align-items-center gap-2">
        ${statusSelect(`Activity ${activity.id} status`, activity.status, ["published", "cancelled", "completed"])}
        <button class="btn btn-sm btn-primary" type="button" data-action="save-activity"
          data-id="${escapeHtml(activity.id)}">Save</button>
      </div></td>
    </tr>`),
  "No activities match your search."
);

const renderApplications = (applications) => setTable(
  ["Volunteer", "Activity", "Organization", "Applied", "Status", "Hours", "Update"],
  applications.map((application) => `
    <tr>
      <td><strong>${escapeHtml(application.volunteerName)}</strong><div class="small text-muted">${escapeHtml(application.volunteerEmail)}</div></td>
      <td>${escapeHtml(application.activityTitle)}</td>
      <td>${escapeHtml(application.ngo)}</td>
      <td>${formatDate(application.createdAt)}</td>
      <td>${statusSelect(`Application ${application.id} status`, application.status, ["pending", "approved", "rejected", "cancelled", "completed"])}</td>
      <td><input class="form-control form-control-sm" type="number" min="0" max="24"
        value="${escapeHtml(application.volunteerHours)}" aria-label="Volunteer hours"></td>
      <td><button class="btn btn-sm btn-primary" type="button" data-action="save-application"
        data-id="${escapeHtml(application.id)}">Save</button></td>
    </tr>`),
  "No applications match your search."
);

const renderMessages = (messages) => setTable(
  ["From", "Message", "Received", "Status", "Action"],
  messages.map((message) => `
    <tr>
      <td><strong>${escapeHtml(message.fullName)}</strong><div class="small text-muted">${escapeHtml(message.email)}</div></td>
      <td class="message-preview"><strong>${escapeHtml(message.subject)}</strong>
        <div class="small text-muted">${escapeHtml(message.message)}</div></td>
      <td>${formatDate(message.createdAt)}</td>
      <td>${statusPill(message.isHandled ? "handled" : "unhandled", message.isHandled ? "Handled" : "New")}</td>
      <td><button class="btn btn-sm ${message.isHandled ? "btn-outline-secondary" : "btn-outline-primary"}"
        type="button" data-action="toggle-message" data-id="${escapeHtml(message.id)}"
        data-handled="${message.isHandled}">${message.isHandled ? "Reopen" : "Mark handled"}</button></td>
    </tr>`),
  "No contact messages match your search."
);

const addFilters = () => {
  const filterOptions = {
    users: ["role", [["", "All account types"], ["volunteer", "Volunteers"], ["ngo", "NGOs"], ["admin", "Admins"]]],
    activities: ["status", [["", "All activity statuses"], ["published", "Published"], ["cancelled", "Cancelled"], ["completed", "Completed"]]],
    applications: ["status", [["", "All application statuses"], ["pending", "Pending"], ["approved", "Approved"], ["rejected", "Rejected"], ["cancelled", "Cancelled"], ["completed", "Completed"]]],
    messages: ["status", [["", "All messages"], ["unhandled", "New / unhandled"], ["handled", "Handled"]]]
  };
  const filter = filterOptions[activeTab];
  if (!filter) {
    filterRow.replaceChildren();
    return;
  }
  const [name, options] = filter;
  filterRow.innerHTML = `
    <label class="visually-hidden" for="sectionFilter">Filter ${escapeHtml(activeTab)}</label>
    <select id="sectionFilter" class="form-select form-select-sm admin-filter">
      ${options.map(([value, label]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join("")}
    </select>`;
  document.querySelector("#sectionFilter").addEventListener("change", loadSection);
  document.querySelector("#sectionFilter").dataset.filterName = name;
};

const loadSection = async () => {
  clearMessage();
  const section = sections[activeTab];
  const params = new URLSearchParams();
  const query = searchInput.value.trim();
  if (query) params.set("q", query);
  const filter = document.querySelector("#sectionFilter");
  if (filter?.value) params.set(filter.dataset.filterName, filter.value);
  tableStatus.textContent = "Loading…";
  tableContainer.innerHTML = '<p class="text-muted p-3 mb-0">Loading data…</p>';
  try {
    const suffix = params.toString() ? `?${params}` : "";
    const result = await api.request(`${section.endpoint}${suffix}`);
    const rows = result[section.key];
    ({
      users: renderUsers,
      organizations: renderOrganizations,
      activities: renderActivities,
      applications: renderApplications,
      messages: renderMessages
    })[activeTab](rows);
    tableStatus.textContent = `${rows.length} record${rows.length === 1 ? "" : "s"} shown (up to 300).`;
  } catch (error) {
    tableStatus.textContent = "";
    tableContainer.innerHTML = `<p class="text-danger p-3 mb-0">${escapeHtml(error.message)}</p>`;
  }
};

const renderOverview = (overview) => {
  const cards = [
    ["Total accounts", overview.users.total, "bi-people", "users"],
    ["Volunteers", overview.users.volunteers, "bi-person-heart", "users"],
    ["NGOs", overview.organizations.total, "bi-building", "organizations"],
    ["Verified NGOs", overview.organizations.verified, "bi-patch-check", "organizations"],
    ["Published activities", overview.activities.published, "bi-calendar-check", "activities"],
    ["Pending applications", overview.applications.pending, "bi-person-exclamation", "applications"],
    ["New messages", overview.messages.unread, "bi-envelope-exclamation", "messages"]
  ];
  document.querySelector("#overviewCards").innerHTML = cards.map(([label, value, icon, tab]) => `
    <div class="col-6 col-lg-3">
      <div class="metric-card" role="button" tabindex="0" data-go-tab="${tab}" aria-label="Open ${label}">
        <div class="d-flex align-items-center justify-content-between gap-2">
          <div><span class="metric-label">${escapeHtml(label)}</span><strong class="metric-value">${escapeHtml(value)}</strong></div>
          <span class="metric-icon"><i class="bi ${icon}" aria-hidden="true"></i></span>
        </div>
      </div>
    </div>`).join("");
};

const loadOverview = async () => {
  const { overview } = await api.request("/admin/overview");
  renderOverview(overview);
};

const openTab = async (tab) => {
  if (!sections[tab]) return;
  activeTab = tab;
  document.querySelectorAll(".admin-tab").forEach((button) => {
    const isActive = button.dataset.tab === tab;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-current", isActive ? "page" : "false");
  });
  sectionTitle.textContent = sections[tab].title;
  sectionDescription.textContent = sections[tab].description;
  addFilters();
  await loadSection();
};

const refreshData = async () => {
  clearMessage();
  try {
    await Promise.all([loadOverview(), loadSection()]);
  } catch (error) {
    showMessage(error.message, true);
  }
};

const handleAction = async (button) => {
  const id = button.dataset.id;
  const row = button.closest("tr");
  button.disabled = true;
  clearMessage();
  try {
    if (button.dataset.action === "toggle-user") {
      const isActive = button.dataset.active !== "true";
      await api.request(`/admin/users/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive })
      });
    } else if (button.dataset.action === "toggle-organization") {
      const isVerified = button.dataset.verified !== "true";
      await api.request(`/admin/organizations/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({ isVerified })
      });
    } else if (button.dataset.action === "save-activity") {
      const status = row.querySelector("select").value;
      await api.request(`/admin/activities/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });
    } else if (button.dataset.action === "save-application") {
      const status = row.querySelector("select").value;
      const volunteerHours = Number(row.querySelector('input[type="number"]').value);
      if (!Number.isInteger(volunteerHours) || volunteerHours < 0 || volunteerHours > 24) {
        throw new Error("Volunteer hours must be a whole number from 0 to 24.");
      }
      await api.request(`/admin/applications/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({ status, volunteerHours })
      });
    } else if (button.dataset.action === "toggle-message") {
      const isHandled = button.dataset.handled !== "true";
      await api.request(`/admin/messages/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({ isHandled })
      });
    }
    showMessage("Changes saved.");
    await Promise.all([loadOverview(), loadSection()]);
  } catch (error) {
    showMessage(error.message, true);
  } finally {
    button.disabled = false;
  }
};

document.querySelector("#adminTabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-tab]");
  if (button) openTab(button.dataset.tab);
});

document.querySelector("#overviewCards").addEventListener("click", (event) => {
  const card = event.target.closest("[data-go-tab]");
  if (card) openTab(card.dataset.goTab);
});

document.querySelector("#overviewCards").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-go-tab]");
  if (!card) return;
  event.preventDefault();
  openTab(card.dataset.goTab);
});

tableContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button);
});

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  loadSection();
});

document.querySelector("#refreshButton").addEventListener("click", refreshData);

document.querySelector("#logoutButton").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  button.disabled = true;
  try {
    await api.request("/auth/logout", { method: "POST" });
    window.location.href = "login.html";
  } catch (error) {
    showMessage(error.message, true);
    button.disabled = false;
  }
});

const initialize = async () => {
  try {
    const { user } = await api.request("/auth/me");
    if (user.role !== "admin") {
      window.location.href = api.getDashboardUrl(user.role);
      return;
    }
    document.querySelector("#adminName").textContent = user.name;
    await Promise.all([loadOverview(), openTab(activeTab)]);
  } catch (error) {
    if (error.status === 401) {
      window.location.href = `login.html?next=${encodeURIComponent("admin-dashboard.html")}`;
      return;
    }
    showMessage(error.message, true);
  }
};

initialize();

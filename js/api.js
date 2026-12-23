"use strict";

const apiProtocol = window.location.protocol === "https:" ? "https:" : "http:";
const apiHost = window.location.hostname || "127.0.0.1";
const API_BASE_URL = window.VOLUNTEER_HUB_API_URL || `${apiProtocol}//${apiHost}:3000/api`;

const request = async (path, options = {}) => {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        ...(options.body && !(options.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
        ...options.headers
      }
    });
  } catch (error) {
    const connectionError = new Error(
      "Could not reach the Volunteer Hub API. Make sure the backend is running."
    );
    connectionError.cause = error;
    throw connectionError;
  }

  if (response.status === 204) return null;

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    const apiError = new Error(data?.error || `Request failed (${response.status})`);
    apiError.status = response.status;
    apiError.details = data?.details;
    throw apiError;
  }

  return data;
};

const getDashboardUrl = (role) => {
  if (role === "admin") return "admin-dashboard.html";
  return role === "ngo" ? "ngo-dashboard.html" : "volunteer-dashboard.html";
};

const safeNextUrl = (value) => {
  if (!value || value.startsWith("//") || /^[a-z][a-z\d+.-]*:/i.test(value)) return null;
  return value;
};

window.VolunteerHubApi = Object.freeze({
  request,
  getDashboardUrl,
  safeNextUrl
});

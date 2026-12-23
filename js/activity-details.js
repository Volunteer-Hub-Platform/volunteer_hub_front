"use strict";

// Feature 4: Activity Details
// Activity data and volunteer applications are loaded from the backend API.
const sampleActivities = [
  {
    id: 1,
    title: "Tonle Sap Riverside Cleanup",
    ngo: "Green Cambodia",
    category: "Environment",
    date: "2027-01-18",
    time: "7:30 AM - 12:00 PM",
    location: "Tonle Sap Riverside, Siem Reap, Cambodia",
    volunteersNeeded: 30,
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=85",
    description: "Join a community cleanup along the Tonle Sap shoreline near Siem Reap, sort collected waste, and learn about protecting local waterways.",
    requirements: ["Comfortable working outdoors", "Wear closed shoes", "Bring drinking water", "No previous experience required"]
  },
  {
    id: 2,
    title: "Khmer Children's Reading Club",
    ngo: "Books for Future",
    category: "Education",
    date: "2027-02-06",
    time: "9:00 AM - 12:00 PM",
    location: "Phnom Penh Public Library, Cambodia",
    volunteersNeeded: 12,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
    description: "Read with children at a Phnom Penh community library and support Khmer and English literacy activities.",
    requirements: ["Enjoy working with children", "Basic English or Khmer communication", "Arrive 15 minutes early"]
  },
  {
    id: 3,
    title: "Sen Sok Community Food Packages",
    ngo: "Care Together",
    category: "Food Support",
    date: "2027-01-12",
    time: "8:00 AM - 1:00 PM",
    location: "Sen Sok, Phnom Penh, Cambodia",
    volunteersNeeded: 25,
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=85",
    description: "Pack food parcels for families in Sen Sok and help deliver them with local coordinators.",
    requirements: ["Able to lift light boxes", "Be respectful and patient", "Wear an identification badge"]
  },
  {
    id: 4,
    title: "Phnom Penh Community Health Fair",
    ngo: "Health for All",
    category: "Health",
    date: "2027-02-20",
    time: "8:30 AM - 3:00 PM",
    location: "Olympic Stadium, Phnom Penh, Cambodia",
    volunteersNeeded: 18,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
    description: "Welcome residents to a community health-awareness event at Olympic Stadium and support the event team.",
    requirements: ["Good communication skills", "Follow staff instructions", "Volunteer orientation is required"]
  },
  {
    id: 5,
    title: "Siem Reap Animal Shelter Care",
    ngo: "Paws Cambodia",
    category: "Animals",
    date: "2027-03-03",
    time: "8:00 AM - 11:30 AM",
    location: "Siem Reap, Cambodia",
    volunteersNeeded: 10,
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=85",
    description: "Help a demo animal shelter in Siem Reap prepare food, clean care areas, and support animal enrichment.",
    requirements: ["Comfortable around animals", "Wear closed shoes", "Follow animal safety rules"]
  },
  {
    id: 6,
    title: "Tuol Kork Elder Support Visits",
    ngo: "Community Care",
    category: "Community",
    date: "2027-03-15",
    time: "9:00 AM - 1:00 PM",
    location: "Tuol Kork, Phnom Penh, Cambodia",
    volunteersNeeded: 15,
    image: "https://images.unsplash.com/photo-1489493512598-d79ec4ac59a6?auto=format&fit=crop&w=1200&q=85",
    description: "Visit older neighbors in Tuol Kork, Phnom Penh, and assist with simple community support activities.",
    requirements: ["Patient and respectful attitude", "Clear communication", "Volunteer orientation is recommended"]
  }
];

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

const params = new URLSearchParams(window.location.search);
const selectedId = params.get("id");

// Formats the selected activity date with weekday and full month details.
const formatDate = (dateString) => new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric"
}).format(new Date(`${dateString}T00:00:00`));

// Render either an activity-not-found message or the complete detail page with DOM nodes.
const main = document.querySelector("main");
main.className = "container py-5";

const renderActivity = (selectedActivity) => {
if (!selectedActivity) {
  const backLink = createElement("a", "text-decoration-none");
  backLink.href = "activities.html";
  backLink.append(createIcon("bi-arrow-left"), document.createTextNode(" Back to Activities"));
  const alert = createElement("div", "alert alert-warning mt-4");
  alert.setAttribute("role", "alert");
  alert.append(
    createElement("h1", "h4", "Activity not found"),
    createElement("p", "mb-0", "The selected activity does not exist or the link is invalid.")
  );
  main.replaceChildren(backLink, alert);
} else {
  const backLink = createElement("a", "text-decoration-none d-inline-block mb-4");
  backLink.href = "activities.html";
  backLink.append(createIcon("bi-arrow-left"), document.createTextNode(" Back to Activities"));

  const messageElement = createElement("div", "alert d-none");
  messageElement.id = "registrationMessage";
  messageElement.setAttribute("role", "alert");
  messageElement.setAttribute("aria-live", "polite");

  const row = createElement("div", "row g-4");
  const detailColumn = createElement("div", "col-lg-8");
  const activityImage = createElement("img", "w-100 rounded shadow-sm");
  activityImage.src = selectedActivity.image
    || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85";
  activityImage.alt = selectedActivity.title;
  activityImage.style.height = "420px";
  activityImage.style.objectFit = "cover";

  const categoryBadge = createElement("span", "badge text-bg-primary mt-4", selectedActivity.category);
  const title = createElement("h1", "fw-bold mt-2", selectedActivity.title);
  const publisher = createElement("p", "text-muted");
  publisher.append(
    document.createTextNode("Published by "),
    createElement("strong", "", selectedActivity.ngo)
  );

  const aboutHeading = createElement("h2", "h4 mt-5", "About this activity");
  const description = createElement(
    "p",
    "",
    selectedActivity.description || "No description has been provided."
  );
  const requirementsHeading = createElement("h2", "h4 mt-4", "Requirements");
  const requirementsList = createElement("ul");
  (selectedActivity.requirements || ["No special requirements"]).forEach((requirement) => {
    requirementsList.append(createElement("li", "", requirement));
  });
  detailColumn.append(
    activityImage,
    categoryBadge,
    title,
    publisher,
    aboutHeading,
    description,
    requirementsHeading,
    requirementsList
  );

  const aside = createElement("aside", "col-lg-4");
  const informationCard = createElement("div", "card border-0 shadow-sm position-sticky");
  informationCard.style.top = "1.5rem";
  const informationBody = createElement("div", "card-body");
  informationBody.append(createElement("h2", "h5", "Activity information"));

  const informationRows = [
    ["bi-calendar3", formatDate(selectedActivity.date), "mb-2"],
    ["bi-clock", selectedActivity.time || "Time to be confirmed", "mb-2"],
    ["bi-geo-alt", selectedActivity.location, "mb-2"],
    ["bi-people", `${selectedActivity.volunteersNeeded} volunteers needed`, "mb-4"]
  ].map(([iconName, value, className]) => {
    const paragraph = createElement("p", className);
    paragraph.append(createIcon(iconName, "text-primary me-2"), document.createTextNode(value));
    return paragraph;
  });

  const registerButton = createElement("button", "btn btn-primary w-100", "Register Now");
  registerButton.id = "registerActivityButton";
  registerButton.type = "button";
  informationBody.append(...informationRows, registerButton);
  informationCard.append(informationBody);
  aside.append(informationCard);
  row.append(detailColumn, aside);
  main.replaceChildren(backLink, messageElement, row);

  registerButton.addEventListener("click", async () => {
    registerButton.disabled = true;
    try {
      await window.VolunteerHubApi.request(
        `/activities/${encodeURIComponent(selectedActivity.id)}/applications`,
        { method: "POST" }
      );
      messageElement.textContent = "Your application has been submitted.";
      messageElement.className = "alert alert-success";
      registerButton.textContent = "Registered";
    } catch (error) {
      if (error.status === 401) {
        const next = `${window.location.pathname}${window.location.search}`;
        window.location.href = `login.html?next=${encodeURIComponent(next)}`;
        return;
      }
      messageElement.textContent = error.message;
      messageElement.className = "alert alert-danger";
      registerButton.disabled = false;
    }
  });
}
};

const loadActivity = async () => {
  if (!selectedId) {
    renderActivity(null);
    return;
  }

  try {
    const result = await window.VolunteerHubApi.request(
      `/activities/${encodeURIComponent(selectedId)}`
    );
    renderActivity(result.activity);
  } catch (error) {
    renderActivity(null);
    const alert = document.querySelector("main .alert");
    if (alert) alert.querySelector("p").textContent = error.message;
  }
};

loadActivity();

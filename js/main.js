"use strict";

// Featured activities are JavaScript objects stored in an array.
// This file handles home-page rendering, search, categories, and animated statistics.
// Preview cards are explicitly labelled and never sent to the registration API.
const featuredActivities = [
  {
    id: 1,
    title: "Tonle Sap Riverside Cleanup",
    ngo: "Green Cambodia",
    category: "Environment",
    location: "Tonle Sap Riverside, Siem Reap, Cambodia",
    date: "2027-01-18",
    volunteersNeeded: 30,
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80",
    time: "7:30 AM - 12:00 PM",
    description: "Join a community cleanup along the Tonle Sap shoreline near Siem Reap, sort collected waste, and learn about protecting local waterways.",
    requirements: ["Wear closed shoes", "Bring drinking water", "No previous experience required"]
  },
  {
    id: 2,
    title: "Khmer Children's Reading Club",
    ngo: "Books for Future",
    category: "Education",
    location: "Phnom Penh Public Library, Cambodia",
    date: "2027-02-06",
    volunteersNeeded: 12,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    time: "9:00 AM - 12:00 PM",
    description: "Read with children at a Phnom Penh community library and support Khmer and English literacy activities.",
    requirements: ["Enjoy working with children", "Arrive 15 minutes early"]
  },
  {
    id: 3,
    title: "Sen Sok Community Food Packages",
    ngo: "Care Together",
    category: "Food Support",
    location: "Sen Sok, Phnom Penh, Cambodia",
    date: "2027-01-12",
    volunteersNeeded: 25,
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
    time: "8:00 AM - 1:00 PM",
    description: "Pack food parcels for families in Sen Sok and help deliver them with local coordinators.",
    requirements: ["Able to lift light boxes", "Be respectful and patient"]
  },
  {
    id: 4,
    title: "Phnom Penh Community Health Fair",
    ngo: "Health for All",
    category: "Health",
    location: "Olympic Stadium, Phnom Penh, Cambodia",
    date: "2027-02-20",
    volunteersNeeded: 18,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
    time: "8:30 AM - 3:00 PM",
    description: "Welcome residents to a community health-awareness event at Olympic Stadium and support the event team.",
    requirements: ["Good communication skills", "Follow staff instructions"]
  },
  {
    id: 5,
    title: "Siem Reap Animal Shelter Care",
    ngo: "Paws Cambodia",
    category: "Animals",
    location: "Siem Reap, Cambodia",
    date: "2027-03-03",
    volunteersNeeded: 10,
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=80",
    time: "8:00 AM - 11:30 AM",
    description: "Help a demo animal shelter in Siem Reap prepare food, clean care areas, and support animal enrichment.",
    requirements: ["Comfortable around animals", "Wear closed shoes"]
  },
  {
    id: 6,
    title: "Tuol Kork Elder Support Visits",
    ngo: "Community Care",
    category: "Community",
    location: "Tuol Kork, Phnom Penh, Cambodia",
    date: "2027-03-15",
    volunteersNeeded: 15,
    image: "https://images.unsplash.com/photo-1489493512598-d79ec4ac59a6?auto=format&fit=crop&w=900&q=80",
    time: "9:00 AM - 1:00 PM",
    description: "Visit older neighbors in Tuol Kork, Phnom Penh, and assist with simple community support activities.",
    requirements: ["Patient and respectful attitude", "Clear communication"]
  },
  {
    id: 7,
    title: "Mekong Riverside Tree Planting",
    ngo: "Green Cambodia",
    category: "Environment",
    location: "Chroy Changvar, Phnom Penh, Cambodia",
    date: "2027-04-03",
    volunteersNeeded: 20,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
    time: "7:00 AM - 11:00 AM",
    description: "Plant native trees in Chroy Changvar and learn about caring for Phnom Penh's urban green spaces.",
    requirements: ["Wear comfortable outdoor clothing", "Bring a refillable water bottle"]
  },
  {
    id: 8,
    title: "Battambang Khmer Storytime",
    ngo: "Books for Future",
    category: "Education",
    location: "Battambang Public Library, Cambodia",
    date: "2027-04-10",
    volunteersNeeded: 8,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    time: "9:00 AM - 11:30 AM",
    description: "Read Khmer stories with children at a community library in Battambang and help with literacy activities.",
    requirements: ["Enjoy reading with children", "Khmer language skills are helpful"]
  },
  {
    id: 9,
    title: "Kampong Cham Community Meal Prep",
    ngo: "Care Together",
    category: "Food Support",
    location: "Kampong Cham Town, Cambodia",
    date: "2027-04-17",
    volunteersNeeded: 16,
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    time: "8:00 AM - 12:00 PM",
    description: "Prepare and pack meal portions with a community group in Kampong Cham for local distribution.",
    requirements: ["Follow food-safety instructions", "Work cooperatively"]
  },
  {
    id: 10,
    title: "Community Wellness Fair",
    ngo: "Health for All",
    category: "Health",
    location: "Royal University of Phnom Penh, Cambodia",
    date: "2027-05-02",
    volunteersNeeded: 14,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    time: "8:00 AM - 2:00 PM",
    description: "Welcome residents to a community wellness fair in Phnom Penh and help organize information booths.",
    requirements: ["Friendly communication", "Follow event staff guidance"]
  },
  {
    id: 11,
    title: "Siem Reap Animal Enrichment Morning",
    ngo: "Paws Cambodia",
    category: "Animals",
    location: "Siem Reap Town, Cambodia",
    date: "2027-05-09",
    volunteersNeeded: 10,
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
    time: "8:00 AM - 11:00 AM",
    description: "Assist demo shelter staff in Siem Reap with basic animal-care and enrichment activities.",
    requirements: ["Be comfortable around animals", "Follow shelter safety guidance"]
  },
  {
    id: 12,
    title: "Tuol Kork Digital Skills Visits",
    ngo: "Community Care",
    category: "Community",
    location: "Tuol Kork, Phnom Penh, Cambodia",
    date: "2027-05-15",
    volunteersNeeded: 10,
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=80",
    time: "9:00 AM - 12:00 PM",
    description: "Help older residents in Tuol Kork practice smartphone basics and everyday Khmer-language digital tasks.",
    requirements: ["Patience", "Comfort using a smartphone"]
  }
];

const sampleNgoProfiles = [
  {
    name: "Green Cambodia",
    focus: "Environment",
    about: "Illustrative background for this demo: an environmental organization working with communities on cleaner public spaces, river care, tree planting, and environmental awareness.",
    mission: "Encourage practical community action to care for local environments.",
    location: "Phnom Penh, Cambodia",
    founded: "",
    registration: "",
    email: "hello@greencambodia.org",
    logoIcon: "bi-tree",
    logoClass: "ngo-logo-environment",
    logoSrc: "images/ngo-example-logo.svg",
    website: "",
    facebook: "",
    linkedin: ""
  },
  {
    name: "Books for Future",
    focus: "Education",
    about: "Illustrative background for this demo: a community learning organization supporting reading sessions, literacy activities, and access to learning resources.",
    mission: "Help children and community members build confidence through reading and learning.",
    location: "Phnom Penh and Battambang, Cambodia",
    founded: "",
    registration: "",
    email: "",
    logoIcon: "bi-book",
    logoClass: "ngo-logo-education",
    website: "",
    facebook: "",
    linkedin: ""
  },
  {
    name: "Care Together",
    focus: "Food Support",
    about: "Illustrative background for this demo: a volunteer organization coordinating food support and practical assistance with local communities.",
    mission: "Connect volunteers with community members who need practical support.",
    location: "Phnom Penh and Kampong Cham, Cambodia",
    founded: "",
    registration: "",
    email: "",
    logoIcon: "bi-basket",
    logoClass: "ngo-logo-food",
    website: "",
    facebook: "",
    linkedin: ""
  },
  {
    name: "Health for All",
    focus: "Health",
    about: "Illustrative background for this demo: a community health initiative organizing awareness events and helping residents find reliable health information.",
    mission: "Make community health information and outreach easier to access.",
    location: "Phnom Penh, Cambodia",
    founded: "",
    registration: "",
    email: "",
    logoIcon: "bi-heart-pulse",
    logoClass: "ngo-logo-health",
    website: "",
    facebook: "",
    linkedin: ""
  },
  {
    name: "Paws Cambodia",
    focus: "Animals",
    about: "Illustrative background for this demo: an animal-welfare organization supporting shelter care, animal wellbeing, and responsible community involvement.",
    mission: "Promote animal welfare through care, awareness, and volunteer support.",
    location: "Siem Reap, Cambodia",
    founded: "",
    registration: "",
    email: "",
    logoIcon: "bi-shield-heart",
    logoClass: "ngo-logo-animals",
    website: "",
    facebook: "",
    linkedin: ""
  },
  {
    name: "Community Care",
    focus: "Community",
    about: "Illustrative background for this demo: a community organization connecting volunteers with older neighbors and local support activities.",
    mission: "Build stronger connections through respectful, neighbor-to-neighbor support.",
    location: "Phnom Penh, Cambodia",
    founded: "",
    registration: "",
    email: "",
    logoIcon: "bi-people",
    logoClass: "ngo-logo-community",
    website: "",
    facebook: "",
    linkedin: ""
  }
];

let ngoProfiles = [];
const categories = [
  { name: "Environment", icon: "bi-tree" },
  { name: "Education", icon: "bi-book" },
  { name: "Community", icon: "bi-houses" },
  { name: "Food Support", icon: "bi-basket" },
  { name: "Health", icon: "bi-heart-pulse" },
  { name: "Animals", icon: "🐾", isSymbol: true }
];

// Cache all home-page elements that receive dynamic content or events.
const featuredContainer = document.querySelector("#featuredActivities");
const noResults = document.querySelector("#noFeaturedResults");
const activityStatus = document.querySelector("#activityStatus");
const searchForm = document.querySelector("#heroSearchForm");
const searchInput = document.querySelector("#heroSearchInput");
const clearSearchButton = document.querySelector("#clearHeroSearch");
const categoryList = document.querySelector("#categoryList");
const ngoProfilesContainer = document.querySelector("#ngoProfiles");
const ngoProfileContent = document.querySelector("#ngoProfileContent");
const activityDetailsContent = document.querySelector("#activityDetailsContent");
const activityRegistrationMessage = document.querySelector("#activityRegistrationMessage");
const registerFromDetailsButton = document.querySelector("#registerFromDetails");
const activityDetailsModal = bootstrap.Modal.getOrCreateInstance(
  document.querySelector("#activityDetailsModal")
);
const ngoProfileModal = bootstrap.Modal.getOrCreateInstance(
  document.querySelector("#ngoProfileModal")
);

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

const createCategoryIcon = (category) => {
  if (category.isSymbol) {
    return createElement("span", "category-symbol", category.icon);
  }
  return createIcon(category.icon);
};

let homeActivities = [];
let currentUser = null;
let myApplications = [];
document.querySelector("#heroOpportunityCount").textContent = "0";
document.querySelector("#opportunityCount").dataset.count = "0";
document.querySelector("#partnerNgoCount").dataset.count = "0";

// formatDate converts a date string into an easy-to-read date.
const formatDate = (dateString) => {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(dateString)
    ? new Date(`${dateString}T00:00:00`)
    : new Date(dateString);
  if (Number.isNaN(date.valueOf())) return "Date to be confirmed";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
};

const createActivityCard = (activity) => {
  const column = createElement("div", "col-md-6 col-lg-4");
  const card = createElement("article", "activity-card");
  const cover = createElement("div", "activity-card-cover");
  const image = createElement("img");
  image.src = activity.image;
  image.alt = activity.title;
  image.loading = "lazy";

  const logo = createElement("div", "activity-card-logo");
  logo.append(ngoLogoMarkup(getNgoProfileForActivity(activity), "large"));
  cover.append(image, logo);

  const body = createElement("div", "activity-card-body");
  body.append(
    createElement("span", "category", activity.category),
    createElement("h3", "", activity.title)
  );
  if (activity.isExample) {
    body.insertBefore(createElement("span", "badge text-bg-warning align-self-start mb-2", "Example"), body.firstChild);
  }

  const ngoLine = createElement("p", "ngo");
  const ngoButton = createElement("button", "ngo-name-button ngo-profile-button", activity.ngo);
  ngoButton.type = "button";
  ngoButton.dataset.ngoName = activity.ngo;
  ngoLine.append(document.createTextNode("by "), ngoButton);

  const meta = createElement("div", "activity-meta");
  const date = createElement("span");
  date.append(createIcon("bi-calendar3"), document.createTextNode(formatDate(activity.date)));
  const location = createElement("span");
  location.append(createIcon("bi-geo-alt"), document.createTextNode(activity.location));
  meta.append(date, location);

  const footer = createElement("div", "activity-card-footer");
  const volunteerCount = createElement("span", "volunteer-count");
  volunteerCount.append(
    createIcon("bi-people"),
    document.createTextNode(` ${activity.volunteersNeeded} volunteers needed`)
  );
  const detailsButton = createElement(
    "button",
    "btn btn-sm btn-outline-primary activity-details-button",
    "View Details"
  );
  detailsButton.type = "button";
  detailsButton.dataset.activityId = activity.id;
  footer.append(volunteerCount, detailsButton);
  body.append(ngoLine, meta, footer);
  card.append(cover, body);
  column.append(card);
  return column;
};

// Renders an array of activities and updates the count and empty state.
const displayActivities = (activities) => {
  const fragment = document.createDocumentFragment();
  activities.forEach((activity) => fragment.append(createActivityCard(activity)));
  featuredContainer.replaceChildren(fragment);
  featuredContainer.querySelectorAll(".activity-card-cover > img").forEach((image) => {
    image.addEventListener("error", () => {
      image.src = "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80";
    }, { once: true });
  });
  noResults.classList.toggle("d-none", activities.length !== 0);

  if (activities.length === 0) {
    activityStatus.textContent = "0 activities match your search.";
  } else {
    const exampleCount = activities.filter((activity) => activity.isExample).length;
    const exampleNote = exampleCount
      ? ` ${exampleCount} are preview examples and cannot be registered.`
      : "";
    activityStatus.textContent =
      `${activities.length} ${activities.length === 1 ? "opportunity" : "opportunities"} shown.${exampleNote}`;
  }
};

// Renders all cause-category filter buttons.
const displayCategories = () => {
  const fragment = document.createDocumentFragment();
  categories.forEach((category) => {
    const column = createElement("div", "col-6 col-md-4 col-lg-2");
    const button = createElement("button", "category-button");
    button.type = "button";
    button.dataset.category = category.name;
    button.setAttribute("aria-pressed", "false");
    button.append(createCategoryIcon(category), createElement("span", "", category.name));
    column.append(button);
    fragment.append(column);
  });
  categoryList.replaceChildren(fragment);
};

const ngoLogoMarkup = (profile, size = "") => {
  if (profile.logoSrc) {
    const image = createElement(
      "img",
      `ngo-logo-image${size ? ` ngo-logo-image-${size}` : ""}`
    );
    image.src = profile.logoSrc;
    image.alt = `Example logo for ${profile.name}; not an official organization logo`;
    return image;
  }

  const logo = createElement("div", `ngo-logo ${profile.logoClass}`);
  logo.setAttribute("role", "img");
  logo.setAttribute("aria-label", `No logo provided for ${profile.name}`);
  logo.append(createIcon(profile.logoIcon));
  return logo;
};

const displayNgoProfiles = () => {
  const fragment = document.createDocumentFragment();
  ngoProfiles.forEach((profile) => {
    const column = createElement("div", "col-md-6 col-lg-4");
    const card = createElement("article", "ngo-partner-card");
    card.append(
      ngoLogoMarkup(profile),
      createElement("span", "ngo-logo-caption", "Organization"),
      createElement("span", "text-primary fw-bold small text-uppercase", profile.focus),
      createElement("h3", "h5 mt-2", profile.name),
      createElement("p", "", profile.about)
    );

    const status = createElement(
      "p",
      `ngo-profile-status${profile.isVerified ? " verified" : ""}`
    );
    status.append(
      createIcon(profile.isVerified ? "bi-patch-check-fill" : "bi-info-circle", "me-1"),
      document.createTextNode(profile.isVerified ? "Verified by Volunteer Hub" : "Not yet verified")
    );
    const profileButton = createElement(
      "button",
      "btn btn-outline-primary btn-sm ngo-profile-button",
      "View full profile"
    );
    profileButton.type = "button";
    profileButton.dataset.ngoName = profile.name;
    card.append(status, profileButton);
    column.append(card);
    fragment.append(column);
  });
  ngoProfilesContainer.replaceChildren(fragment);
};

const profileValue = (value) => value || "Not provided";

const getNgoProfileForActivity = (activity) => ngoProfiles.find(
  (profile) => profile.name === activity.ngo
) || {
  name: activity.ngo,
  focus: activity.category,
  about: "Background information has not been provided for this organization yet.",
  mission: "",
  location: "",
  founded: "",
  registration: "",
  email: "",
  logoIcon: "bi-building",
  logoClass: "ngo-logo-default",
  website: "",
  facebook: "",
  linkedin: ""
};

const profileLink = (label, url) => {
  if (!url) {
    const unavailable = createElement("span", "ngo-profile-link text-muted");
    unavailable.append(
      createIcon("bi-link-45deg", "me-1"),
      document.createTextNode(`${label}: Not provided`)
    );
    return unavailable;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch (error) {
    return createElement("span", "ngo-profile-link text-muted", `${label}: Invalid link`);
  }

  if (parsedUrl.protocol !== "https:") {
    return createElement("span", "ngo-profile-link text-muted", `${label}: Secure link required`);
  }

  const link = createElement("a", "ngo-profile-link", label);
  link.href = parsedUrl.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
};

const openNgoProfile = (profile) => {
  const opportunities = homeActivities.filter((activity) => activity.ngo === profile.name);
  const activityLocations = [...new Set(opportunities.map((activity) => activity.location))];
  document.querySelector("#ngoProfileTitle").textContent = `${profile.name} profile`;

  const profileHeader = createElement("header", "ngo-profile-header");
  const profileSummary = createElement("div");
  profileSummary.append(
    createElement(
      "span",
      `badge ${profile.isVerified ? "text-bg-success" : "text-bg-secondary"}`,
      profile.isVerified ? "Verified by Volunteer Hub" : "Not yet verified"
    ),
    createElement("h3", "h4 mt-2 mb-1", profile.name),
    createElement("p", "text-muted mb-0", profile.focus)
  );
  profileHeader.append(ngoLogoMarkup(profile, "large"), profileSummary);

  const aboutSection = createElement("section", "ngo-profile-section");
  aboutSection.append(
    createElement("h4", "h6", "About the organization"),
    createElement("p", "", profile.about),
    createElement("h5", "h6", "Mission"),
    createElement("p", "mb-0", profileValue(profile.mission))
  );

  const factsSection = createElement("section", "ngo-profile-section");
  factsSection.append(createElement("h4", "h6", "Organization information"));
  const facts = createElement("dl", "ngo-profile-facts mb-0");
  [
    ["Focus area", profile.focus],
    ["Location", profileValue(profile.location)],
    ["Opportunity locations", activityLocations.join(", ") || "Not provided"],
    ["Founded", profileValue(profile.founded)],
    ["Registration details", profileValue(profile.registration)],
    ["Contact email", profileValue(profile.email)]
  ].forEach(([label, value]) => {
    const fact = createElement("div");
    fact.append(createElement("dt", "", label), createElement("dd", "", value));
    facts.append(fact);
  });
  factsSection.append(facts);

  const linksSection = createElement("section", "ngo-profile-section");
  linksSection.append(createElement("h4", "h6", "Public links"));
  const links = createElement("div", "ngo-profile-links");
  links.append(
    profileLink("Website", profile.website),
    profileLink("Facebook", profile.facebook),
    profileLink("LinkedIn", profile.linkedin)
  );
  linksSection.append(links);

  const opportunitiesSection = createElement("section", "ngo-profile-section");
  opportunitiesSection.append(
    createElement("h4", "h6", `Current opportunities (${opportunities.length})`)
  );
  if (opportunities.length) {
    const list = createElement("ul", "mb-0");
    opportunities.forEach((activity) => {
      list.append(createElement("li", "", `${activity.title} · ${formatDate(activity.date)}`));
    });
    opportunitiesSection.append(list);
  } else {
    opportunitiesSection.append(
      createElement("p", "mb-0 text-muted", "No current opportunities listed.")
    );
  }

  const disclaimer = createElement(
    "p",
    "small text-muted mb-0",
    "Organization verification is not available yet. Confirm an organization’s identity before sharing personal information or making commitments."
  );
  ngoProfileContent.replaceChildren(
    profileHeader,
    aboutSection,
    factsSection,
    linksSection,
    opportunitiesSection,
    disclaimer
  );

  ngoProfileModal.show();
};

ngoProfilesContainer.addEventListener("click", (event) => {
  const profileButton = event.target.closest(".ngo-profile-button");
  if (!profileButton) return;

  const profile = ngoProfiles.find((item) => item.name === profileButton.dataset.ngoName);
  if (profile) openNgoProfile(profile);
});

const showRegistrationMessage = (message, isError = false) => {
  activityRegistrationMessage.textContent = message;
  activityRegistrationMessage.className = `alert mb-0 ${isError ? "alert-danger" : "alert-success"}`;
};

const openActivityDetails = (activity) => {
  const ngoProfile = getNgoProfileForActivity(activity);
  const requirements = Array.isArray(activity.requirements) && activity.requirements.length
    ? activity.requirements
    : ["No special requirements provided."];

  const activityImage = createElement("img", "img-fluid rounded mb-4");
  activityImage.src = activity.image;
  activityImage.alt = activity.title;

  const detailContent = createElement("div");
  detailContent.append(
    activityImage,
    createElement("span", "badge text-bg-primary", activity.category),
    createElement("h3", "h4 mt-2", activity.title),
    createElement("p", "", activity.description || "No description has been provided.")
  );
  if (activity.isExample) {
    detailContent.insertBefore(
      createElement("span", "badge text-bg-warning mb-2", "Example only"),
      detailContent.children[1]
    );
  }

  const metadata = createElement("div", "row g-3 mb-4");
  [
    ["Date", formatDate(activity.date)],
    ["Time", activity.time || "To be confirmed"],
    ["Location", activity.location],
    ["Volunteers needed", activity.volunteersNeeded]
  ].forEach(([label, value]) => {
    const column = createElement("div", "col-sm-6");
    const fact = createElement("div");
    fact.append(createElement("strong", "", `${label}: `), document.createTextNode(value));
    column.append(fact);
    metadata.append(column);
  });

  const requirementsHeading = createElement("h4", "h6", "Requirements");
  const requirementsList = createElement("ul");
  requirements.forEach((requirement) => {
    requirementsList.append(createElement("li", "", requirement));
  });
  detailContent.append(metadata, requirementsHeading, requirementsList);

  const ngoSection = createElement("section", "activity-detail-ngo mt-4");
  ngoSection.setAttribute("aria-label", "About the NGO");
  const ngoHeader = createElement("div", "d-flex flex-wrap justify-content-between align-items-start gap-2");
  const ngoHeaderInfo = createElement("div");
  const logoRow = createElement("div", "d-flex align-items-center gap-2 mb-2");
  logoRow.append(
    ngoLogoMarkup(ngoProfile, "small"),
    createElement("span", "small text-muted", "No logo provided")
  );
  const ngoProfileBadge = createElement("span", "badge text-bg-secondary", "Not yet verified");
  const ngoTitle = createElement("h4", "h6 mt-2 mb-1", `Organized by ${ngoProfile.name}`);
  ngoHeaderInfo.append(logoRow, ngoProfileBadge, ngoTitle);

  const fullProfileButton = createElement(
    "button",
    "btn btn-sm btn-outline-primary",
    "View full NGO profile"
  );
  fullProfileButton.id = "viewActivityNgoProfileInline";
  fullProfileButton.type = "button";
  ngoHeader.append(ngoHeaderInfo, fullProfileButton);

  const mission = createElement("p");
  mission.append(
    createElement("strong", "", "Mission: "),
    document.createTextNode(profileValue(ngoProfile.mission))
  );
  const ngoFacts = createElement("dl", "ngo-profile-facts mb-0");
  [
    ["Focus", profileValue(ngoProfile.focus)],
    ["Location", profileValue(ngoProfile.location)],
    ["Founded", profileValue(ngoProfile.founded)],
    ["Registration", profileValue(ngoProfile.registration)],
    ["Email", profileValue(ngoProfile.email)]
  ].forEach(([label, value]) => {
    const fact = createElement("div");
    fact.append(createElement("dt", "", label), createElement("dd", "", value));
    ngoFacts.append(fact);
  });

  const ngoLinks = createElement("div", "ngo-profile-links mt-3");
  ngoLinks.append(
    profileLink("Website", ngoProfile.website),
    profileLink("Facebook", ngoProfile.facebook),
    profileLink("LinkedIn", ngoProfile.linkedin)
  );
  ngoSection.append(
    ngoHeader,
    createElement("p", "mt-2", ngoProfile.about),
    mission,
    ngoFacts,
    ngoLinks
  );
  detailContent.append(ngoSection);
  activityDetailsContent.replaceChildren(detailContent);

  const openFullNgoProfile = () => {
    activityDetailsModal.hide();
    document.querySelector("#activityDetailsModal").addEventListener(
      "hidden.bs.modal",
      () => openNgoProfile(ngoProfile),
      { once: true }
    );
  };

  document.querySelector("#viewActivityNgoProfileInline").addEventListener(
    "click",
    openFullNgoProfile
  );

  registerFromDetailsButton.dataset.activityId = activity.id;
  registerFromDetailsButton.disabled = Boolean(activity.isExample);
  registerFromDetailsButton.textContent = activity.isExample ? "Example only" : "Register Now";
  activityRegistrationMessage.className = "alert d-none mb-0";

  const alreadyRegistered = myApplications.some(
    (application) => String(application.activityId) === String(activity.id)
  );
  if (activity.isExample) {
    showRegistrationMessage("This preview card is an example and is not open for registration.");
  } else if (alreadyRegistered) {
    registerFromDetailsButton.disabled = true;
    registerFromDetailsButton.textContent = "Registered";
    showRegistrationMessage("You are already registered for this activity.");
  } else if (currentUser && currentUser.role !== "volunteer") {
    registerFromDetailsButton.disabled = true;
    showRegistrationMessage("Sign in with a volunteer account to register.", true);
  }

  activityDetailsModal.show();
};

featuredContainer.addEventListener("click", (event) => {
  const ngoButton = event.target.closest(".ngo-profile-button");
  if (ngoButton) {
    openNgoProfile(getNgoProfileForActivity({
      ngo: ngoButton.dataset.ngoName,
      category: "Community"
    }));
    return;
  }

  const detailsButton = event.target.closest(".activity-details-button");
  if (!detailsButton) return;

  const activity = homeActivities.find(
    (item) => item.id === detailsButton.dataset.activityId
  );
  if (activity) openActivityDetails(activity);
});

registerFromDetailsButton.addEventListener("click", async () => {
  const activity = homeActivities.find(
    (item) => item.id === registerFromDetailsButton.dataset.activityId
  );
  if (!activity || activity.isExample) return;

  if (!currentUser) {
    const next = `/page/activity-details.html?id=${encodeURIComponent(activity.id)}`;
    window.location.href = `page/login.html?next=${encodeURIComponent(next)}`;
    return;
  }
  if (currentUser.role !== "volunteer") {
    showRegistrationMessage("Only volunteer accounts can register for activities.", true);
    return;
  }

  registerFromDetailsButton.disabled = true;
  try {
    const result = await window.VolunteerHubApi.request(
      `/activities/${encodeURIComponent(activity.id)}/applications`,
      { method: "POST" }
    );
    myApplications.push(result.application);
    registerFromDetailsButton.disabled = true;
    registerFromDetailsButton.textContent = "Registered";
    showRegistrationMessage("Your application has been submitted.");
  } catch (error) {
    registerFromDetailsButton.disabled = false;
    showRegistrationMessage(error.message, true);
  }
});

displayCategories();
// Search submission checks title, NGO, category, and location for entered text.
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchText = searchInput.value.trim().toLowerCase();

  const matchingActivities = homeActivities.filter((activity) => {
    const searchableText = [
      activity.title,
      activity.ngo,
      activity.category,
      activity.location
    ].join(" ").toLowerCase();

    return searchText === "" || searchableText.includes(searchText);
  });

  displayActivities(matchingActivities);
  document.querySelector("#featured").scrollIntoView({ behavior: "smooth" });
});

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  displayActivities(homeActivities);
  searchInput.focus();
});

// Delegated category clicks filter cards and update active button accessibility states.
categoryList.addEventListener("click", (event) => {
  const button = event.target.closest(".category-button");
  if (!button) return;

  const selectedCategory = button.dataset.category;
  const isAlreadyActive = button.classList.contains("active");

  document.querySelectorAll(".category-button").forEach((categoryButton) => {
    categoryButton.classList.remove("active");
    categoryButton.setAttribute("aria-pressed", "false");
  });

  if (isAlreadyActive) {
    displayActivities(homeActivities);
    activityStatus.textContent = "Showing all featured activities.";
    return;
  }

  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  const matchingActivities = homeActivities.filter(
    (activity) => activity.category === selectedCategory
  );
  displayActivities(matchingActivities);
  document.querySelector("#featured").scrollIntoView({ behavior: "smooth" });
});

// Close the mobile Bootstrap menu after a navigation link is selected.
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const setActiveNav = (hash) => {
  navLinks.forEach((link) => {
    const isActive = hash
      ? link.getAttribute("href") === hash
      : link.getAttribute("href") === "index.html";
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const sectionNavHash = {
  featured: "#featured",
  categories: "#featured",
  partners: "#partners",
  "how-it-works": "#how-it-works",
  contact: "#contact"
};

const updateActiveNavFromScroll = () => {
  const navHeight = document.querySelector(".navbar")?.offsetHeight || 72;
  const referenceLine = navHeight + 160;
  let activeHash = null;

  Object.entries(sectionNavHash).forEach(([sectionId, hash]) => {
    const section = document.getElementById(sectionId);
    if (section && section.getBoundingClientRect().top <= referenceLine) {
      activeHash = hash;
    }
  });

  setActiveNav(activeHash);
};

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href");
    if (href?.startsWith("#")) setActiveNav(href);

    const nav = document.querySelector("#mainNav");
    if (nav && nav.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});

window.addEventListener("scroll", () => {
  window.requestAnimationFrame(updateActiveNavFromScroll);
}, { passive: true });

window.addEventListener("hashchange", () => {
  setActiveNav(window.location.hash || null);
});

updateActiveNavFromScroll();

// Counts a statistic from zero to its target using requestAnimationFrame.
const animateCount = (element) => {
  const target = Number(element.dataset.count);
  const duration = 1200;
  const startTime = performance.now();

  const update = (currentTime) => {
    const elapsed = Math.min((currentTime - startTime) / duration, 1);
    element.textContent = Math.floor(target * elapsed).toLocaleString();
    if (elapsed < 1) requestAnimationFrame(update);
  };

  requestAnimationFrame(update);
};

const statsSection = document.querySelector(".stats-section");
if (statsSection && "IntersectionObserver" in window) {
  const statsObserver = new IntersectionObserver((entries, observer) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll("[data-count]").forEach(animateCount);
      observer.disconnect();
    }
  }, { threshold: 0.35 });

  statsObserver.observe(statsSection);
} else {
  document.querySelectorAll("[data-count]").forEach(animateCount);
}

const yearElement = document.querySelector("#currentYear");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const loadHomeData = async () => {
  try {
    const result = await window.VolunteerHubApi.request("/activities");
    const liveActivities = result.activities.slice(0, 8).map((activity) => ({
      ...activity,
      isExample: false,
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80",
      time: "Time to be confirmed",
      requirements: ["Follow NGO instructions", "Arrive on time"]
    }));
    const remainingSlots = Math.max(0, 8 - liveActivities.length);
    const exampleActivities = featuredActivities.slice(0, remainingSlots).map((activity) => ({
      ...activity,
      id: `example-${activity.id}`,
      isExample: true
    }));
    homeActivities = [...liveActivities, ...exampleActivities];
    document.querySelector("#heroOpportunityCount").textContent = homeActivities.length;
    document.querySelector("#opportunityCount").textContent = homeActivities.length;
    document.querySelector("#opportunityCount").dataset.count = homeActivities.length;
    const focusAreaCount = new Set(homeActivities.map((activity) => activity.category)).size;
    document.querySelector("#focusAreaCount").textContent = focusAreaCount;
    document.querySelector("#focusAreaCount").dataset.count = focusAreaCount;
    document.querySelector("#verifiedNgoCount").textContent = "0";
    document.querySelector("#verifiedNgoCount").dataset.count = "0";
    displayActivities(homeActivities);

    try {
      const organizationResult = await window.VolunteerHubApi.request("/organizations");
      ngoProfiles = organizationResult.organizations.map((organization) => ({
        name: organization.name,
        isVerified: organization.isVerified,
        focus: organization.categories.join(", ") || "Community organization",
        about: organization.description || "No organization description has been provided.",
        mission: "",
        location: organization.location || "",
        founded: "",
        registration: "",
        email: organization.email,
        logoIcon: "bi-building",
        logoClass: "ngo-logo-default",
        website: organization.website || "",
        facebook: "",
        linkedin: ""
      }));
      document.querySelector("#partnerNgoCount").dataset.count = ngoProfiles.length;
      document.querySelector("#partnerNgoCount").textContent = ngoProfiles.length;
      const verifiedCount = ngoProfiles.filter((profile) => profile.isVerified).length;
      document.querySelector("#verifiedNgoCount").textContent = verifiedCount;
      document.querySelector("#verifiedNgoCount").dataset.count = verifiedCount;
      displayNgoProfiles();
    } catch (error) {
      ngoProfilesContainer.textContent = error.message;
    }

    try {
      const { user } = await window.VolunteerHubApi.request("/auth/me");
      currentUser = user;
      if (user.role === "volunteer") {
        const applications = await window.VolunteerHubApi.request("/applications/me");
        myApplications = applications.applications;
      }
    } catch (error) {
      if (error.status !== 401) console.error("Could not load the signed-in user.", error);
    }

    const loginItem = document.querySelector("#loginNavItem");
    const registerItem = document.querySelector("#registerNavItem");
    const dashboardItem = document.querySelector("#dashboardNavItem");
    const logoutItem = document.querySelector("#logoutNavItem");
    if (currentUser) {
      loginItem.classList.add("d-none");
      registerItem.classList.add("d-none");
      dashboardItem.classList.remove("d-none");
      logoutItem.classList.remove("d-none");
      document.querySelector("#dashboardNavLink").href =
        `page/${window.VolunteerHubApi.getDashboardUrl(currentUser.role)}`;
    }
  } catch (error) {
    activityStatus.textContent = error.message;
    featuredContainer.replaceChildren();
    noResults.classList.remove("d-none");
  }
};

document.querySelector("#logoutNavButton").addEventListener("click", async () => {
  try {
    await window.VolunteerHubApi.request("/auth/logout", { method: "POST" });
    window.location.reload();
  } catch (error) {
    activityStatus.textContent = error.message;
  }
});

loadHomeData();

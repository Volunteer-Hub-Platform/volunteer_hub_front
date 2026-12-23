# 🌍 Volunteer Hub - Frontend

**Volunteer Hub** is a JavaScript frontend project that connects volunteers with organizations offering community activities.

It provides a central platform where volunteers can discover opportunities, review activity details, register for activities, and manage their profiles. NGOs can publish activities and manage volunteer applications.

> **Note:** This repository contains the frontend prototype. Backend APIs, MySQL database, real authentication, and administrator workflows are not implemented yet.

---

## 📌 Project Information

| Information | Details |
|---|---|
| Project Title | Volunteer Hub |
| Team | G3 |
| Team Leader | BOREY MOEUN |
| Frontend Developer | Tata Tha |
| Backend Developer | SA EM SROMEM |
| Follow-up Teacher | MENGHEANG PHO |
| WEP Generation | 2027C |

## 👥 Team Members and Roles

| Member | Role | Responsibilities |
|---|---|---|
| BOREY MOEUN | Team Leader / DevOps | Team coordination, GitHub, CI/CD, deployment and integration |
| SA EM SROMEM | Backend Developer | Node.js, Express.js, MySQL, APIs and authentication |
| Tata Tha | Frontend Developer | UI/UX, HTML, CSS, JavaScript, Bootstrap and responsive design |

## 🎯 Project Purpose

The project is based on a survey of 22 respondents. The survey identified difficulties in finding volunteer opportunities and accessing clear activity information.

Volunteer Hub aims to solve these problems by providing:

- Centralized volunteer activity listings.
- Search and filtering controls.
- Clear activity details.
- Simple registration and login interfaces.
- Volunteer and NGO dashboards.
- Contact form and browser-based demo data management.

## ✨ Main Features

### Public Pages
- Home page with featured activities and categories.
- Activities listing.
- Search and filtering by title, category, location and date.
- Activity details.
- Contact page with form validation.

### Volunteer Features
- Registration and login demonstration.
- Remember Me functionality.
- Activity registration.
- Duplicate registration prevention.
- Volunteer profile editing.
- Registration history.
- Upcoming activities and completed-hour summaries.

### NGO Features
- Create new activities.
- Edit and delete activities.
- View published activity statistics.
- View registered volunteers.
- Update volunteer application statuses.
- Manage activities using browser storage.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Frontend functionality |
| Bootstrap 5.3.3 | Responsive UI components |
| Bootstrap Icons | Website icons |
| localStorage | Demo data persistence |
| sessionStorage | Temporary login sessions |
| Git & GitHub | Version control and collaboration |

## 🚀 Getting Started

No package installation is required.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd volunteer-hub
```

### 3. Run with VS Code Live Server

1. Open the project in Visual Studio Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

Your website will usually open at:

```text
http://127.0.0.1:5500
```

### Alternative: Python Local Server

```bash
python -m http.server 5500
```

Open:

```text
http://localhost:5500/index.html
```

## 🔐 Demo Account

**Volunteer Login**

```text
Email: volunteer@hub.demo
Password: volunteer123
```

Users can also register new demo accounts through `register.html`.

> Do not use real passwords or sensitive personal information because this is a frontend demonstration.

## 📂 Project Structure

```text
volunteer-hub/
│
├── index.html
├── activities.html
├── activity-details.html
├── login.html
├── register.html
├── volunteer-dashboard.html
├── ngo-dashboard.html
├── contact.html
│
├── css/
│   ├── style.css
│   ├── home.css
│   ├── activities.css
│   ├── activity-details.css
│   ├── auth.css
│   ├── volunteer-dashboard.css
│   ├── ngo-dashboard.css
│   └── contact.css
│
├── js/
│   ├── main.js
│   ├── activities.js
│   ├── activity-details.js
│   ├── auth.js
│   ├── volunteer-dashboard.js
│   ├── ngo-dashboard.js
│   └── contact.js
│
├── images/
│   ├── hero-volunteer.png
│   ├── photogroup.jpg
│   └── volunteer-hub-c3.png
│
└── README.md
```

## 🔄 Core User Workflows

### Volunteer Workflow

1. Visit the home page.
2. Search or filter volunteer activities.
3. Select an activity.
4. Review activity information.
5. Register or log in.
6. Submit an activity registration.
7. View registration history in the volunteer dashboard.

### NGO Workflow

1. Open the NGO dashboard.
2. Create a new volunteer activity.
3. Edit or delete activities.
4. View registered volunteers.
5. Update volunteer application statuses.

### Contact Workflow

1. Open the contact page.
2. Enter contact information.
3. Write a message.
4. Submit the form.
5. Receive validation feedback.

## 🧪 Testing Checklist

- [ ] Test desktop and mobile responsive layouts.
- [ ] Test website navigation.
- [ ] Test user registration.
- [ ] Test login and logout.
- [ ] Test Remember Me functionality.
- [ ] Test activity search and filters.
- [ ] Test activity registration.
- [ ] Test duplicate registration prevention.
- [ ] Test volunteer dashboard.
- [ ] Test NGO activity management.
- [ ] Test contact form validation.

## 🔮 Future Improvements

The following features are planned for future development:

- Real backend API integration.
- MySQL database integration.
- Secure user authentication.
- Administrator dashboard.
- Email and in-platform notifications.
- Volunteer participation certificates.
- Reviews and ratings.
- Organization verification.
- Activity reports and statistics.

## 🏗️ Proposed System Architecture

```text
Volunteer / NGO / Administrator
              |
              v
      JavaScript Frontend
              |
              v
       Node.js / Express
              |
              v
         MySQL Database
```

## 🔒 Security and Privacy

The current frontend prototype uses browser storage for demonstration purposes.

Before production deployment, the project should implement:

- Secure server-side password hashing.
- Server-side authentication and session management.
- Role-based access control.
- Backend request validation.
- SQL injection prevention.
- Environment variables for sensitive configuration.
- Proper personal data protection.

## 📊 Survey Summary

The project is based on 22 survey responses.

| Survey Findings | Percentage |
|---|---:|
| Respondents aged 18–24 | 90.9% |
| Respondents who were students | 95.5% |
| Respondents with volunteering experience | 95.5% |
| Respondents who found activity information unclear | 59.1% |
| Respondents who did not know which organization to join | 59.1% |
| Organizations reporting difficulty managing volunteer information | 68.2% |
| Respondents who needed activity date and time information | 86.4% |

*Note: The survey sample is limited to 22 respondents and should not be considered representative of all volunteers and NGOs.*

## 🤝 Development and Collaboration

Our team follows a GitHub collaboration workflow:

1. Create a feature branch.
2. Develop and test features.
3. Commit changes with clear messages.
4. Push changes to GitHub.
5. Create a Pull Request.
6. Review code and resolve conflicts.
7. Merge approved changes.

## ❤️ Acknowledgement

Volunteer Hub is developed as a JavaScript Team Project by **Team G3**, WEP Generation 2027.

Our goal is to make discovering and joining volunteer activities easier while helping NGOs manage their activities and volunteers more effectively.

---

**Volunteer Hub – Connecting People, Creating Positive Change. 🌱**
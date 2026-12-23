# Volunteer Hub - Frontend

Volunteer Hub connects volunteers with organizations offering community activities. It provides a place to discover opportunities, review activity details, register for activities, manage volunteer profiles, and manage NGO activities.

This README describes the frontend implementation delivered in this folder. It connects to the Express/PostgreSQL API in the sibling `backend/` folder.

## Project Information

- Project title: Volunteer Hub
- Team: G3
- Team leader: BOREY MOEUN
- Frontend team member: Tata Tha
- Backend team member: SA EM SROMEM
- Follow-up teacher: MENGHEANG PHO
- WEP Generation: 2027C

## Team Members and Roles

| Member | Primary Role | Main Responsibilities |
|---|---|---|
| BOREY MOEUN | Team Leader and DevOps / Integration | Coordinate team tasks and project progress, manage the GitHub repository and branch workflow, configure GitHub Actions, support deployment and integration, and review pull requests. |
| SA EM SROMEM | Backend Developer | Design the PostgreSQL database, implement Node.js and Express APIs, authentication, validation, registration logic, and NGO and administrator permissions. |
| Tata Tha | Frontend Developer | Build page layouts and navigation, activity listing and search/filter interfaces, forms, responsive styles, and frontend integration with APIs. |

These roles describe the team's main focus areas. The members share code reviews, testing, documentation, and integration work, and should understand the complete project workflow.

## Purpose

The project is based on a survey of 22 respondents. The survey showed that volunteers often find activity information across school, university, Telegram, Facebook, friends, and NGO websites. Respondents also requested clearer dates, locations, requirements, organization information, and a simpler registration process.

Volunteer Hub addresses these needs by providing:

- A central activity listing
- Search and filtering controls
- Clear activity detail pages
- Activity registration and profile management backed by PostgreSQL
- Volunteer and NGO dashboards backed by the API
- Contact form submissions stored by the backend
- Admin dashboard for account access, NGO verification, activity statuses, applications, and contact messages

## Current Frontend Features

### Public Experience

- Single-page home with hero search, exactly eight opportunity cards, categories, NGO profiles, and statistics; labelled example cards fill any gaps in live activity data and cannot be registered for
- Activities and NGO profiles are loaded from PostgreSQL; verified organizations display a verification badge
- Activity details and volunteer registration are available from the home-page modal and detail page
- NGO profile modals show information provided by each organization and current activities
- Login and registration use backend sessions
- Public page content uses native DOM APIs; admin table templates escape API text before rendering

### Volunteer Features

- Activity registration
- Duplicate registration prevention
- Volunteer profile editing
- Registration history
- Upcoming activity and completed-hour summaries
- Mobile sidebar navigation

### NGO Features

- Create, edit, and delete activities
- View published activity statistics
- View registered volunteer counts
- Update volunteer application statuses
- Show or hide registered volunteers
- Persist activities and applicant status in PostgreSQL

### Current Demo Limitations

The MVP does not currently include:

- Real email or notification delivery
- Production data protection

Use test data until production security and privacy controls are in place.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- Bootstrap Icons
- Node.js and Express API (see [backend setup](../backend/README.md))
- PostgreSQL
- Fetch API with HTTP-only session cookies

## Getting Started

Install and start the backend first using the instructions in [backend/README.md](../backend/README.md). Set `FRONTEND_ORIGIN` there to the exact URL used to serve this frontend.

### Run with VS Code Live Server

1. Open this folder in Visual Studio Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. Use the address opened by Live Server, usually `http://127.0.0.1:5500`.

### Run with a Simple Local Server

From this folder, run:

```bash
python -m http.server 5500
```

Then open:

```text
http://127.0.0.1:5500/index.html
```

Some browsers restrict JavaScript features or storage when HTML files are opened directly with `file://`. A local HTTP server is recommended.

## Authentication Status

Volunteers and NGOs can register and log in. Passwords are hashed by the backend, and login sessions are stored in PostgreSQL and sent in HTTP-only cookies.

## Data Persistence

Accounts, organizations, activities, applications, and contact submissions are stored in PostgreSQL. There are no seeded demo accounts or activities; register an NGO and publish an activity to begin.

## Project Structure

```text
frontend/
|-- index.html                    # Home page
|-- page/
|   |-- activities.html           # API-backed activity listing
|   |-- activity-details.html     # API-backed activity details
|   |-- login.html                # Login form
|   |-- register.html             # Volunteer/NGO registration form
|   |-- volunteer-dashboard.html # Volunteer dashboard
|   |-- ngo-dashboard.html        # NGO dashboard
|   |-- admin-dashboard.html      # Admin dashboard
|   `-- contact.html              # Contact form
|-- css/
|   |-- style.css                 # Shared Bootstrap customization
|   |-- home.css                  # Home page
|   |-- activities.css            # Activity listing
|   |-- activity-details.css      # Activity details
|   |-- auth.css                  # Authentication pages
|   |-- volunteer-dashboard.css   # Volunteer dashboard
|   |-- ngo-dashboard.css         # NGO dashboard
|   |-- admin-dashboard.css       # Admin dashboard
|   `-- contact.css               # Contact page
|-- js/
|   |-- main.js                   # Home page behavior
|   |-- activities.js             # Search and filters
|   |-- activity-details.js       # Activity detail and registration
|   |-- api.js                    # Shared API client
|   |-- auth.js                   # Login and registration
|   |-- volunteer-dashboard.js    # Volunteer dashboard
|   |-- ngo-dashboard.js          # NGO dashboard
|   |-- admin-dashboard.js        # Admin dashboard
|   `-- contact.js                # Contact form and DOM construction
|-- images/
|   |-- hero-volunteer.png
|   |-- photogroup.jpg
|   `-- volunteer-hub-c3.png
`-- README.md
```

## Core User Workflows

### Volunteer

1. Open the home or activities page.
2. Search or filter for an opportunity.
3. Open an activity and review its details.
4. Submit an activity application.
5. Open the volunteer dashboard to view the registration and profile.

### NGO

1. Open `ngo-dashboard.html`.
2. Create an activity by completing the activity form.
3. Edit or delete published activities.
4. Open an activity's volunteer list.
5. Update each volunteer's status.

### Contact

1. Open `contact.html`.
2. Enter name, email, subject, and a message.
3. Submit the form.
4. Correct validation errors if the browser reports any.
5. Confirm that the message was saved successfully.

### Administrator

1. Follow [backend admin setup](../backend/README.md#create-the-first-admin) to create the first admin account.
2. Log in using that account; admins are redirected to `admin-dashboard.html`.
3. Use the dashboard tabs to search users, verify organizations, moderate activity status, update applications and volunteer hours, and mark contact messages handled.
4. Run `npm run db:migrate` in the backend after updating the project to add the admin management fields.

## MVP Scope

The MVP includes:

- Login and registration
- Activity listing
- Search and filters
- Activity details
- Online registration
- Volunteer registration history
- NGO activity and applicant management
- Contact form
- Admin account, organization, activity, application, and message management

Optional features planned for later implementation include:

- In-platform notifications
- Participation history and certificates
- Reviews and moderation
- Skill profiles and interest matching
- Activity reports and statistics

## Architecture

```text
Volunteer / NGO
        |
        v
JavaScript Frontend
        |
        v
Node.js and Express API
        |
        v
PostgreSQL Database
```

The backend validates API requests, hashes passwords, checks role and ownership permissions, and uses environment-based database configuration.

## Testing Checklist

### Browser and Responsive Testing

- Test desktop and mobile widths.
- Test navigation and mobile sidebars.
- Test form layouts and Bootstrap validation states.
- Test images and icon loading.

### Authentication UI

- Register a volunteer and NGO account, then log in and log out.
- Confirm each role can access only its dashboard and allowed actions.

### Activity Testing

- Search by title, NGO, category, and location.
- Filter by category, location, and date.
- Confirm that clear filters restores all results.
- Open an activity by ID.
- Register once and prevent duplicate registration.
- Review the registration in the volunteer dashboard.

### NGO Testing

- Create an activity.
- Edit an activity.
- Delete an activity.
- Add or review volunteer status selections.
- Verify that statistics update after changes.

### Contact Testing

- Submit a valid message.
- Submit invalid or incomplete fields.
- Verify validation feedback.
- Confirm submitted contact messages are persisted by PostgreSQL.

## Development and Collaboration

The proposed team workflow is:

1. Create a feature branch.
2. Make small commits with clear messages.
3. Open a pull request.
4. Request review from another team member.
5. Resolve conflicts and pass checks.
6. Merge only after review approval.

Recommended GitHub Actions checks include HTML or JavaScript syntax checks, linting, and automated tests before deployment.

## Accessibility Notes

- Form fields use associated labels.
- Validation feedback is displayed beside each field.
- Status and result messages use live regions where appropriate.
- Navigation and modal controls include `aria-*` attributes.
- Decorative icons use `aria-hidden` where supported.
- Reduced-motion styles reduce unwanted animations.

## Security and Privacy Notes

Use real personal information only when necessary. Passwords are hashed by the backend and session cookies are HTTP-only.

Before production deployment:

- Hash passwords with a secure server-side password library.
- Implement server-side authentication and session management.
- Restrict actions using role-based authorization.
- Validate every request on the backend.
- Prevent SQL injection through prepared statements or an ORM.
- Keep secrets outside source control.
- Collect and display only personal data that the service requires.

## Survey Summary

The proposal is based on 22 responses:

- 90.9% were 18–24 years old.
- 95.5% were students.
- 95.5% had participated in volunteering.
- 59.1% had unclear activity information.
- 59.1% did not know which organization to join.
- 68.2% of organizations reported difficulty managing volunteer information.
- 86.4% needed date and time information before joining.

These survey findings justify the project direction, but the survey sample is limited and should not be treated as representative of every volunteer or NGO.

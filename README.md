# CredVault – Certificate Issuing and Verification Platform

**ELEVATE SDE Internship | Task 2 – Frontend**  
**Submitted by:** Vansh Mishra

## About the project

CredVault is a small frontend project for requesting and checking certificates. A person can fill in an application form, use the application number to check its status, and verify an issued certificate. There is also a basic admin section to approve or reject applications and revoke certificates.

I made this project using HTML, CSS and JavaScript. It uses sample data and browser storage so the main features can be tested without setting up a backend.

## Technologies used

- **HTML** – page structure and forms
- **CSS** – layout, colours and responsive styling
- **JavaScript** – form validation and page actions
- **localStorage** – saves demo applications and certificate changes in the browser
- **sessionStorage** – keeps the demo admin login active for the current browser session

No framework or build tool is required.

## How to run

1. Download and extract the ZIP file.
2. Open the `ELEVATE-SDE-Task-2` folder.
3. Open `index.html` in a web browser.
4. Use the navigation links to try the different pages.

You can also open the folder in VS Code and use the Live Server extension.

## Main features

1. **Request a certificate:** enter name, phone number, gender, city and state. The form checks the required fields and phone number before submitting.
2. **Track an application:** enter an Application ID to see its current status and submission date.
3. **Verify a certificate:** enter a Certificate ID to check whether it is valid or revoked.
4. **Admin login:** a simple demo login opens the admin pages.
5. **Manage applications:** the admin can approve or reject applications that are still pending.
6. **Manage certificates:** the admin can revoke a certificate that is currently valid.
7. **Reset demo data:** the admin can restore the original sample records while testing.

## Demo details

**Admin login**

- Username: `admin`
- Password: `admin`

**Try tracking these applications**

| Application ID | Sample status |
|---|---|
| `#APP-0001` | Approved |
| `#APP-0003` | Pending |
| `#APP-0004` | Rejected |

**Try verifying these certificates**

| Certificate ID | Sample status |
|---|---|
| `CV-2026-001` | Valid |
| `CV-2026-003` | Revoked |

The `#` before an Application ID is optional. IDs are not case-sensitive.

## Project folder structure

```text
ELEVATE-SDE-Task-2/
├── index.html
├── request/
│   └── index.html
├── track/
│   └── index.html
├── verify/
│   └── index.html
├── admin/
│   ├── login/index.html
│   ├── applications/index.html
│   └── certificates/index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── common.js
│   ├── request.js
│   ├── track.js
│   ├── verify.js
│   ├── login.js
│   ├── applications.js
│   └── certificates.js
└── screenshots/
```

## Testing done

I tested the main flow using the sample records and the browser:

- Empty form fields show validation messages.
- A phone number with other than 10 digits is not accepted.
- A new application gets an Application ID and can be tracked.
- A pending application can be approved or rejected from the admin page.
- Approving an application creates a certificate that can be verified.
- A revoked certificate is shown as revoked on the verification page.
- The admin pages redirect to the login page when the demo admin is not logged in.
- The layout can be used on smaller screens; wide admin tables can be scrolled horizontally.

## Current limitations

This is a frontend demo, not a live certificate service. The records are sample data stored in the browser. The admin username and password are visible in the JavaScript, so this login is only for demonstration and is not secure for real use. A real version would need a backend, database and proper authentication.

## Screenshots

The `screenshots` folder contains screenshots of the main pages and the admin section.

- Home page: `screenshots/01-home.png`
- Request form: `screenshots/02-request-form.png`
- Successful request: `screenshots/03-request-success.png`
- Track application: `screenshots/04-track.png`
- Verify certificate: `screenshots/05-verify.png`
- Admin login: `screenshots/06-admin-login.png`
- Admin applications: `screenshots/07-admin-applications.png`
- Admin certificates: `screenshots/08-admin-certificates.png`

---

**Thank you for reviewing my submission.**

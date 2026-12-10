// common.js
// Things every page needs: the header, the footer, the admin check and form error helpers.

const siteRoot = document.body.dataset.root || "./";
const currentPage = document.body.dataset.page;
const inAdminArea = document.body.dataset.area === "admin";
const ADMIN_FLAG = "credvault_admin_logged_in";

function isAdminLoggedIn() {
  try {
    return sessionStorage.getItem(ADMIN_FLAG) === "yes";
  } catch (err) {
    return false;
  }
}

function logoutAdmin() {
  try {
    sessionStorage.removeItem(ADMIN_FLAG);
  } catch (err) { /* ignore */ }
  window.location.href = siteRoot + "admin/login/index.html";
}

// admin pages (except the login page) are only for logged-in admins
if (inAdminArea && currentPage !== "admin-login" && !isAdminLoggedIn()) {
  window.location.replace(siteRoot + "admin/login/index.html");
}

function navLink(href, label, pageName) {
  const current = currentPage === pageName ? ' aria-current="page"' : "";
  return '<a href="' + siteRoot + href + '"' + current + ">" + label + "</a>";
}

function buildHeader() {
  const logo =
    '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true">' +
    '<circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2"/>' +
    '<path d="M10.5 16.5l3.8 3.8 7.2-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  let links;
  if (inAdminArea && currentPage !== "admin-login") {
    links =
      navLink("admin/applications/index.html", "Applications", "admin-applications") +
      navLink("admin/certificates/index.html", "Certificates", "admin-certificates") +
      '<button type="button" class="link-button" id="reset-demo">Reset demo data</button>' +
      '<button type="button" class="link-button" id="logout">Log out</button>';
  } else {
    links =
      navLink("request/index.html", "Request", "request") +
      navLink("track/index.html", "Track", "track") +
      navLink("verify/index.html", "Verify", "verify") +
      navLink("admin/login/index.html", "Admin", "admin-login");
  }

  return (
    '<header class="site-header"><div class="container header-inner">' +
    '<a class="brand" href="' + siteRoot + 'index.html">' + logo + "<span>CredVault</span></a>" +
    '<nav class="nav" aria-label="Main">' + links + "</nav>" +
    "</div></header>"
  );
}

function buildFooter() {
  return (
    '<footer class="site-footer"><div class="container">' +
    "CredVault is a frontend prototype built with dummy data for the ELEVATE SDE Internship (Task 2)." +
    "</div></footer>"
  );
}

document.getElementById("site-header").outerHTML = buildHeader();
document.getElementById("site-footer").outerHTML = buildFooter();

const logoutButton = document.getElementById("logout");
if (logoutButton) logoutButton.addEventListener("click", logoutAdmin);

const resetButton = document.getElementById("reset-demo");
if (resetButton) {
  resetButton.addEventListener("click", function () {
    if (confirm("Reset all applications and certificates back to the original dummy data?")) {
      resetData();
      window.location.reload();
    }
  });
}

// ---------- form helpers ----------

function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const error = document.getElementById(fieldId + "-error");
  if (input) input.setAttribute("aria-invalid", "true");
  if (error) error.textContent = message;
}

function clearFieldErrors(form) {
  form.querySelectorAll(".field-error").forEach(el => (el.textContent = ""));
  form.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
}

function focusFirstError(form) {
  const bad = form.querySelector("[aria-invalid='true']");
  if (bad) bad.focus();
}

function statusBadge(status) {
  const kind = status.toLowerCase().replace(/\s+/g, "-");
  return '<span class="badge badge-' + kind + '">' + escapeHtml(status) + "</span>";
}

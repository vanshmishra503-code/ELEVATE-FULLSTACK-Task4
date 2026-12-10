// track.js - look up an application by its ID

const trackForm = document.getElementById("track-form");
const trackResult = document.getElementById("result");

trackForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearFieldErrors(trackForm);
  trackResult.innerHTML = "";

  const idValue = document.getElementById("applicationId").value;

  if (!idValue.trim()) {
    showFieldError("applicationId", "Enter your Application ID.");
    focusFirstError(trackForm);
    return;
  }

  const app = findApplication(idValue);

  if (!app) {
    trackResult.innerHTML =
      '<div class="notice notice-error" role="alert">' +
      "<strong>Application not found.</strong>" +
      "<p>We couldn't find an application with the ID " + escapeHtml(idValue.trim()) +
      ". Check the ID for typos and try again.</p></div>";
    return;
  }

  trackResult.innerHTML =
    '<div class="result-card">' +
    '<dl class="details">' +
    "<div><dt>Name</dt><dd>" + escapeHtml(app.name) + "</dd></div>" +
    "<div><dt>Status</dt><dd>" + statusBadge(app.status) + "</dd></div>" +
    "<div><dt>Submission date</dt><dd>" + formatDate(app.submittedOn) + "</dd></div>" +
    "</dl></div>";
});

// verify.js - public certificate check

const verifyForm = document.getElementById("verify-form");
const verifyResult = document.getElementById("result");

verifyForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearFieldErrors(verifyForm);
  verifyResult.innerHTML = "";

  const idValue = document.getElementById("certificateId").value;

  if (!idValue.trim()) {
    showFieldError("certificateId", "Enter the Certificate ID.");
    focusFirstError(verifyForm);
    return;
  }

  const cert = findCertificate(idValue);

  if (!cert) {
    verifyResult.innerHTML =
      '<div class="notice notice-error" role="alert">' +
      statusBadge("Not Found") +
      "<strong>No certificate matches that ID.</strong>" +
      "<p>We couldn't find " + escapeHtml(idValue.trim()) +
      " in our records. Check the ID on the certificate and try again.</p></div>";
    return;
  }

  const stampClass = cert.status === "Valid" ? "stamp-valid" : "stamp-revoked";

  verifyResult.innerHTML =
    '<div class="result-card">' +
    '<span class="stamp ' + stampClass + '">' + escapeHtml(cert.status) + "</span>" +
    '<dl class="details">' +
    "<div><dt>Name</dt><dd>" + escapeHtml(cert.name) + "</dd></div>" +
    "<div><dt>Phone</dt><dd>" + escapeHtml(cert.phone) + "</dd></div>" +
    "<div><dt>Issued on</dt><dd>" + formatDate(cert.issuedOn) + "</dd></div>" +
    "<div><dt>Status</dt><dd>" + statusBadge(cert.status) + "</dd></div>" +
    "</dl></div>";
});

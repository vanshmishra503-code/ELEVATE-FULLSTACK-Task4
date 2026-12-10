// certificates.js - admin table of issued certificates

const certsBody = document.getElementById("certs-body");
const certsSummary = document.getElementById("summary");
const certsMessage = document.getElementById("message");

function renderCertificates() {
  const valid = db.certificates.filter(c => c.status === "Valid").length;
  certsSummary.textContent =
    db.certificates.length + " certificates issued so far, " + valid + " still valid.";

  if (db.certificates.length === 0) {
    certsBody.innerHTML =
      '<tr><td colspan="8" class="empty">No certificates yet. Issue one from the Applications page.</td></tr>';
    return;
  }

  certsBody.innerHTML = db.certificates
    .map(function (cert) {
      const action =
        cert.status === "Valid"
          ? '<button class="btn btn-small btn-danger" data-id="' + cert.id + '">Revoke</button>'
          : '<span class="muted">Revoked</span>';

      return (
        "<tr>" +
        "<td>" + escapeHtml(cert.id) + "</td>" +
        "<td>" + escapeHtml(cert.name) + "</td>" +
        "<td>" + escapeHtml(cert.phone) + "</td>" +
        "<td>" + escapeHtml(cert.city) + "</td>" +
        "<td>" + escapeHtml(cert.state) + "</td>" +
        "<td>" + formatDate(cert.issuedOn) + "</td>" +
        "<td>" + statusBadge(cert.status) + "</td>" +
        '<td class="actions">' + action + "</td>" +
        "</tr>"
      );
    })
    .join("");
}

certsBody.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-id]");
  if (!button) return;

  const cert = findCertificate(button.dataset.id);
  if (!confirm("Revoke certificate " + cert.id + " issued to " + cert.name + "? People verifying it will see it as revoked.")) {
    return;
  }

  revokeCertificate(cert.id);
  certsMessage.textContent = "Certificate " + cert.id + " has been revoked.";
  renderCertificates();
});

renderCertificates();

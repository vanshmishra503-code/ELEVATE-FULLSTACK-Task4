// applications.js - admin table of citizen applications

const appsBody = document.getElementById("apps-body");
const appsSummary = document.getElementById("summary");
const appsMessage = document.getElementById("message");

function renderApplications() {
  const pending = db.applications.filter(a => a.status === "Pending").length;
  appsSummary.textContent =
    pending === 0
      ? "Nothing is waiting for a decision right now."
      : pending + " of " + db.applications.length + " applications are waiting for a decision.";

  appsBody.innerHTML = db.applications
    .map(function (app) {
      const actions =
        app.status === "Pending"
          ? '<button class="btn btn-small" data-action="issue" data-id="' + app.id + '">Issue</button> ' +
            '<button class="btn btn-small btn-danger" data-action="reject" data-id="' + app.id + '">Reject</button>'
          : '<span class="muted">No action needed</span>';

      return (
        "<tr>" +
        "<td>" + escapeHtml(app.id) + "</td>" +
        "<td>" + escapeHtml(app.name) + "</td>" +
        "<td>" + escapeHtml(app.phone) + "</td>" +
        "<td>" + escapeHtml(app.gender) + "</td>" +
        "<td>" + escapeHtml(app.city) + "</td>" +
        "<td>" + escapeHtml(app.state) + "</td>" +
        "<td>" + statusBadge(app.status) + "</td>" +
        '<td class="actions">' + actions + "</td>" +
        "</tr>"
      );
    })
    .join("");
}

appsBody.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = button.dataset.id;
  const app = findApplication(id);

  if (button.dataset.action === "issue") {
    const cert = issueApplication(id);
    if (cert) appsMessage.textContent = "Certificate " + cert.id + " issued to " + app.name + ".";
  } else if (button.dataset.action === "reject") {
    if (!confirm("Reject the application from " + app.name + "?")) return;
    rejectApplication(id);
    appsMessage.textContent = "Application " + id + " from " + app.name + " was rejected.";
  }

  renderApplications();
});

renderApplications();

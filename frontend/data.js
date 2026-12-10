// data.js
// All the dummy data for CredVault lives here, plus small helpers to read and change it.
// There is no backend in this task, so changes are kept in the browser's localStorage.
// When the backend task starts, these helpers are the only place that needs to change.

const STORAGE_KEY = "credvault_demo_data";

const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  // Union territories
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const DEFAULT_DATA = {
  applications: [
    { id: "#APP-0001", name: "Aarav Sharma",   phone: "9876543210", gender: "Male",   city: "Pune",      state: "Maharashtra",   status: "Approved", submittedOn: "2026-11-02", certificateId: "CV-2026-001" },
    { id: "#APP-0002", name: "Priya Nair",     phone: "9847012345", gender: "Female", city: "Kochi",     state: "Kerala",        status: "Approved", submittedOn: "2026-11-05", certificateId: "CV-2026-002" },
    { id: "#APP-0003", name: "Rohan Mehta",    phone: "9822334455", gender: "Male",   city: "Ahmedabad", state: "Gujarat",       status: "Pending",  submittedOn: "2026-11-18", certificateId: null },
    { id: "#APP-0004", name: "Sneha Kulkarni", phone: "9988776655", gender: "Female", city: "Nagpur",    state: "Maharashtra",   status: "Rejected", submittedOn: "2026-11-20", certificateId: null },
    { id: "#APP-0005", name: "Imran Sheikh",   phone: "9415600123", gender: "Male",   city: "Lucknow",   state: "Uttar Pradesh", status: "Pending",  submittedOn: "2026-12-01", certificateId: null },
    { id: "#APP-0006", name: "Ananya Das",     phone: "9830011223", gender: "Female", city: "Kolkata",   state: "West Bengal",   status: "Approved", submittedOn: "2026-10-21", certificateId: "CV-2026-003" },
    { id: "#APP-0007", name: "Kabir Singh",    phone: "9814455667", gender: "Male",   city: "Amritsar",  state: "Punjab",        status: "Pending",  submittedOn: "2026-12-04", certificateId: null }
  ],
  certificates: [
    { id: "CV-2026-001", applicationId: "#APP-0001", name: "Aarav Sharma", phone: "9876543210", city: "Pune",    state: "Maharashtra", issuedOn: "2026-11-06", status: "Valid" },
    { id: "CV-2026-002", applicationId: "#APP-0002", name: "Priya Nair",   phone: "9847012345", city: "Kochi",   state: "Kerala",      issuedOn: "2026-11-09", status: "Valid" },
    { id: "CV-2026-003", applicationId: "#APP-0006", name: "Ananya Das",   phone: "9830011223", city: "Kolkata", state: "West Bengal", issuedOn: "2026-10-25", status: "Revoked" }
  ]
};

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (err) {
    console.warn("Could not read saved data, using the default dummy data.", err);
  }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

// kept in memory so things still work even if localStorage is blocked
let db = loadData();

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    console.warn("Could not save data.", err);
  }
}

function resetData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    /* nothing to do */
  }
  db = JSON.parse(JSON.stringify(DEFAULT_DATA));
}

// ---------- small helpers ----------

function pad(number, size) {
  return String(number).padStart(size, "0");
}

function todayISO() {
  const d = new Date();
  return d.getFullYear() + "-" + pad(d.getMonth() + 1, 2) + "-" + pad(d.getDate(), 2);
}

// "2026-11-02" -> "02 Nov 2026"
function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// people type "app-0001", "#app-0001" or " #APP-0001 " - treat them all the same
function cleanId(value) {
  return value.trim().toUpperCase().replace(/^#/, "");
}

// ---------- applications ----------

function findApplication(idInput) {
  const wanted = cleanId(idInput);
  return db.applications.find(app => cleanId(app.id) === wanted) || null;
}

function addApplication(details) {
  const highest = db.applications.reduce((max, app) => {
    return Math.max(max, parseInt(app.id.replace(/\D/g, ""), 10));
  }, 0);

  const application = {
    id: "#APP-" + pad(highest + 1, 4),
    name: details.name,
    phone: details.phone,
    gender: details.gender,
    city: details.city,
    state: details.state,
    status: "Pending",
    submittedOn: todayISO(),
    certificateId: null
  };

  db.applications.push(application);
  saveData();
  return application;
}

function issueApplication(id) {
  const app = findApplication(id);
  if (!app || app.status !== "Pending") return null;

  const year = new Date().getFullYear();
  const highest = db.certificates.reduce((max, cert) => {
    return Math.max(max, parseInt(cert.id.split("-")[2], 10));
  }, 0);

  const certificate = {
    id: "CV-" + year + "-" + pad(highest + 1, 3),
    applicationId: app.id,
    name: app.name,
    phone: app.phone,
    city: app.city,
    state: app.state,
    issuedOn: todayISO(),
    status: "Valid"
  };

  app.status = "Approved";
  app.certificateId = certificate.id;
  db.certificates.push(certificate);
  saveData();
  return certificate;
}

function rejectApplication(id) {
  const app = findApplication(id);
  if (!app || app.status !== "Pending") return null;
  app.status = "Rejected";
  saveData();
  return app;
}

// ---------- certificates ----------

function findCertificate(idInput) {
  const wanted = cleanId(idInput);
  return db.certificates.find(cert => cleanId(cert.id) === wanted) || null;
}

function revokeCertificate(id) {
  const cert = findCertificate(id);
  if (!cert || cert.status !== "Valid") return null;
  cert.status = "Revoked";
  saveData();
  return cert;
}

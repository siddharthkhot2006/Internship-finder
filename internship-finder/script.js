// ===========================================================
// Intern Board — data + interactivity (vanilla JS, no deps)
// ===========================================================

const INTERNSHIPS = [
  { id: 1047, role: "Product Design Intern", company: "Loomstack", category: "Design", location: "Remote", remote: true, stipend: 28, duration: "12 weeks", deadline: "2026-08-20", posted: "2026-07-24", desc: "Work alongside senior product designers shaping onboarding flows for a B2B analytics tool. You'll ship wireframes, run quick usability tests, and see your components land in production." },
  { id: 1032, role: "Frontend Engineering Intern", company: "Northbeam Labs", category: "Engineering", location: "Bengaluru, IN", remote: false, stipend: 22, duration: "10 weeks", deadline: "2026-08-10", posted: "2026-07-20", desc: "Build accessible React components for a data-heavy dashboard used by thousands of analysts daily. Mentorship from a dedicated senior engineer throughout." },
  { id: 1029, role: "Data Analyst Intern", company: "Fernhill Insurance", category: "Data", location: "Remote", remote: true, stipend: 24, duration: "12 weeks", deadline: "2026-08-15", posted: "2026-07-18", desc: "Dig into claims data to surface fraud patterns. SQL and a spreadsheet mindset go a long way; we'll teach you the rest." },
  { id: 1015, role: "Marketing Intern", company: "Highwire Media", category: "Marketing", location: "Mumbai, IN", remote: false, stipend: 18, duration: "8 weeks", deadline: "2026-08-05", posted: "2026-07-12", desc: "Plan and run short-form campaigns across two client accounts, with weekly performance reviews and a real budget to manage." },
  { id: 1041, role: "Machine Learning Intern", company: "Cobalt Vision", category: "Data", location: "Remote", remote: true, stipend: 30, duration: "14 weeks", deadline: "2026-08-25", posted: "2026-07-23", desc: "Fine-tune vision models for defect detection on manufacturing lines. Comfortable with PyTorch and a curious streak preferred." },
  { id: 1008, role: "Finance Intern", company: "Ardent Capital", category: "Finance", location: "Pune, IN", remote: false, stipend: 20, duration: "10 weeks", deadline: "2026-08-01", posted: "2026-07-10", desc: "Support the research team building investment memos on mid-cap companies. Excel fluency expected, CFA curiosity welcomed." },
  { id: 1052, role: "Backend Engineering Intern", company: "Northbeam Labs", category: "Engineering", location: "Remote", remote: true, stipend: 26, duration: "12 weeks", deadline: "2026-08-22", posted: "2026-07-27", desc: "Own a service in our Go microservices mesh, write the tests you'd want to inherit, and ship to production in week three." },
  { id: 1019, role: "UX Research Intern", company: "Loomstack", category: "Design", location: "Delhi, IN", remote: false, stipend: 22, duration: "10 weeks", deadline: "2026-08-08", posted: "2026-07-15", desc: "Run moderated interviews and synthesize findings that directly shape next quarter's roadmap. Prior coursework in HCI is a plus, not a requirement." },
  { id: 1036, role: "Growth Marketing Intern", company: "Fernhill Insurance", category: "Marketing", location: "Remote", remote: true, stipend: 19, duration: "8 weeks", deadline: "2026-08-12", posted: "2026-07-21", desc: "Test acquisition channels for a new savings product, from landing pages to lifecycle email, with a small paid budget of your own to allocate." },
  { id: 1002, role: "Software Engineering Intern", company: "Cobalt Vision", category: "Engineering", location: "Bengaluru, IN", remote: false, stipend: 27, duration: "12 weeks", deadline: "2026-07-30", posted: "2026-07-05", desc: "Contribute to the core inference pipeline used across every customer deployment. Python and a taste for clean abstractions preferred." },
  { id: 1044, role: "Business Analyst Intern", company: "Ardent Capital", category: "Finance", location: "Remote", remote: true, stipend: 21, duration: "10 weeks", deadline: "2026-08-18", posted: "2026-07-25", desc: "Build the model behind next year's regional expansion pitch, presented directly to the partners at the end of the internship." },
  { id: 1023, role: "Content Design Intern", company: "Highwire Media", category: "Design", location: "Remote", remote: true, stipend: 17, duration: "8 weeks", deadline: "2026-08-03", posted: "2026-07-14", desc: "Write and edit the microcopy across three client apps, and build a lightweight style guide the whole team will keep using after you leave." },
];

const state = {
  search: "",
  category: "all",
  location: "all",
  remoteOnly: false,
  sort: "newest",
  saved: new Set(),
};

const grid = document.getElementById("cardGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const savedCountEl = document.getElementById("savedCount");

// ---------- populate filter dropdowns from data ----------
function populateFilters() {
  const categories = [...new Set(INTERNSHIPS.map(i => i.category))].sort();
  const locations = [...new Set(INTERNSHIPS.map(i => i.location))].sort();

  const categorySelect = document.getElementById("categorySelect");
  categories.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categorySelect.appendChild(opt);
  });

  const locationSelect = document.getElementById("locationSelect");
  locations.forEach(l => {
    const opt = document.createElement("option");
    opt.value = l;
    opt.textContent = l;
    locationSelect.appendChild(opt);
  });
}

// ---------- ticker of role names ----------
function populateTicker() {
  const track = document.getElementById("tickerTrack");
  const names = INTERNSHIPS.map(i => `${i.role} · ${i.company}`);
  const doubled = [...names, ...names]; // duplicate for seamless loop
  track.innerHTML = doubled.map(n => `<span>${n}</span>`).join("");
}

// ---------- helpers ----------
function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date("2026-07-31");
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function formatDeadline(dateStr) {
  const d = daysUntil(dateStr);
  if (d < 0) return "Closed";
  if (d === 0) return "Closes today";
  if (d <= 3) return `Closes in ${d}d`;
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// ---------- filtering + sorting ----------
function getFilteredResults() {
  let results = INTERNSHIPS.filter(item => {
    const q = state.search.trim().toLowerCase();
    const matchesSearch = !q ||
      item.role.toLowerCase().includes(q) ||
      item.company.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    const matchesCategory = state.category === "all" || item.category === state.category;
    const matchesLocation = state.location === "all" || item.location === state.location;
    const matchesRemote = !state.remoteOnly || item.remote;
    return matchesSearch && matchesCategory && matchesLocation && matchesRemote;
  });

  if (state.sort === "newest") {
    results = results.sort((a, b) => new Date(b.posted) - new Date(a.posted));
  } else if (state.sort === "deadline") {
    results = results.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  } else if (state.sort === "stipend") {
    results = results.sort((a, b) => b.stipend - a.stipend);
  }

  return results;
}

// ---------- rendering ----------
function renderCards() {
  const results = getFilteredResults();
  grid.innerHTML = "";

  resultCount.textContent = `${results.length} role${results.length === 1 ? "" : "s"} on the board`;
  emptyState.hidden = results.length !== 0;

  results.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";
    const isSaved = state.saved.has(item.id);

    card.innerHTML = `
      <div class="card-top">
        <span class="card-tag">${item.category}</span>
        <button class="save-btn ${isSaved ? "saved" : ""}" data-id="${item.id}" aria-label="Save role">${isSaved ? "★" : "☆"}</button>
      </div>
      <h3 class="card-role">${item.role}</h3>
      <p class="card-co">${item.company} · ${item.location}</p>
      <div class="card-meta">
        <span>${item.duration}</span>
        <span class="deadline-flag">${formatDeadline(item.deadline)}</span>
      </div>
      <div class="card-foot">
        <span class="card-stipend">$${item.stipend}/hr</span>
        <button class="card-btn" data-id="${item.id}">View role</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderSavedCount() {
  savedCountEl.textContent = state.saved.size;
}

// ---------- modal ----------
const modalBackdrop = document.getElementById("modalBackdrop");
const modalBody = document.getElementById("modalBody");

function openModal(item) {
  modalBody.innerHTML = `
    <h3 id="modalRole">${item.role}</h3>
    <p class="modal-co">${item.company} · ${item.location}</p>
    <div class="modal-meta">
      <span>${item.category}</span>
      <span>${item.duration}</span>
      <span>$${item.stipend}/hr</span>
      <span>${formatDeadline(item.deadline)}</span>
    </div>
    <p class="modal-desc">${item.desc}</p>
    <a class="modal-apply" href="#" onclick="return false;">Apply now</a>
  `;
  modalBackdrop.hidden = false;
}

function closeModal() {
  modalBackdrop.hidden = true;
}

document.getElementById("modalClose").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ---------- event delegation for card buttons ----------
grid.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  if (!id) return;
  const item = INTERNSHIPS.find(i => i.id === id);
  if (!item) return;

  if (e.target.classList.contains("save-btn")) {
    if (state.saved.has(id)) {
      state.saved.delete(id);
    } else {
      state.saved.add(id);
    }
    renderCards();
    renderSavedCount();
  } else if (e.target.classList.contains("card-btn")) {
    openModal(item);
  }
});

// ---------- filter + search wiring ----------
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.search = document.getElementById("searchInput").value;
  renderCards();
});
document.getElementById("searchInput").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderCards();
});
document.getElementById("categorySelect").addEventListener("change", (e) => {
  state.category = e.target.value;
  renderCards();
});
document.getElementById("locationSelect").addEventListener("change", (e) => {
  state.location = e.target.value;
  renderCards();
});
document.getElementById("remoteOnly").addEventListener("change", (e) => {
  state.remoteOnly = e.target.checked;
  renderCards();
});
document.getElementById("sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderCards();
});
document.getElementById("clearFilters").addEventListener("click", () => {
  state.search = "";
  state.category = "all";
  state.location = "all";
  state.remoteOnly = false;
  state.sort = "newest";
  document.getElementById("searchInput").value = "";
  document.getElementById("categorySelect").value = "all";
  document.getElementById("locationSelect").value = "all";
  document.getElementById("remoteOnly").checked = false;
  document.getElementById("sortSelect").value = "newest";
  renderCards();
});
document.getElementById("savedBtn").addEventListener("click", () => {
  state.category = "all";
  state.location = "all";
  state.remoteOnly = false;
  const results = INTERNSHIPS.filter(i => state.saved.has(i.id));
  grid.innerHTML = "";
  resultCount.textContent = `${results.length} saved role${results.length === 1 ? "" : "s"}`;
  emptyState.hidden = results.length !== 0;
  if (results.length === 0) {
    emptyState.textContent = "You haven't saved any roles yet. Tap the star on a card to keep it here.";
  }
  results.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <span class="card-tag">${item.category}</span>
        <button class="save-btn saved" data-id="${item.id}" aria-label="Remove saved role">★</button>
      </div>
      <h3 class="card-role">${item.role}</h3>
      <p class="card-co">${item.company} · ${item.location}</p>
      <div class="card-meta">
        <span>${item.duration}</span>
        <span class="deadline-flag">${formatDeadline(item.deadline)}</span>
      </div>
      <div class="card-foot">
        <span class="card-stipend">$${item.stipend}/hr</span>
        <button class="card-btn" data-id="${item.id}">View role</button>
      </div>
    `;
    grid.appendChild(card);
  });
});

// ---------- init ----------
populateFilters();
populateTicker();
renderCards();
renderSavedCount();

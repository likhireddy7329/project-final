function getStoredUser() {
  const raw = localStorage.getItem("sc_user");
  return raw ? JSON.parse(raw) : null;
}

const currentEmail = localStorage.getItem("sc_currentUserEmail");
const user = getStoredUser();

if (!currentEmail || !user || user.email !== currentEmail) {
  alert("You must log in first.");
  window.location.href = "login.html";
}

const welcomeText = document.getElementById("welcomeText");
const logoutBtn = document.getElementById("logoutBtn");

const roleTabs = document.querySelectorAll(".role-tab");
const views = document.querySelectorAll(".view");

const searchKeyword = document.getElementById("searchKeyword");
const searchBtn = document.getElementById("searchBtn");
const filterCategory = document.getElementById("filterCategory");
const filterType = document.getElementById("filterType");
const filterLocation = document.getElementById("filterLocation");
const filterRating = document.getElementById("filterRating");
const cardContainer = document.getElementById("cardContainer");
const resultsCount = document.getElementById("resultsCount");

const jobPostForm = document.getElementById("jobPostForm");
const myJobsList = document.getElementById("myJobsList");

const contractsList = document.getElementById("contractsList");

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const statJobs = document.getElementById("statJobs");
const statContracts = document.getElementById("statContracts");
const statCompleted = document.getElementById("statCompleted");
const statReviews = document.getElementById("statReviews");

// ===== Display User Info =====
if (user) {
  welcomeText.textContent = `Hello, ${user.name}`;
  profileName.textContent = user.name;
  profileEmail.textContent = user.email;
}

// ===== Logout =====
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("sc_currentUserEmail");
  alert("Logged out successfully.");
  window.location.href = "login.html";
});

// ===== Role Tab Navigation =====
roleTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    roleTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const role = tab.dataset.role;
    views.forEach((view) => {
      if (view.id === `view-${role}`) {
        view.classList.remove("hidden");
      } else {
        view.classList.add("hidden");
      }
    });

    // Load content based on active view
    if (role === "search") {
      renderServices();
    } else if (role === "jobs") {
      renderMyJobs();
    } else if (role === "contracts") {
      renderContracts();
    } else if (role === "profile") {
      updateProfileStats();
    }
  });
});

// ===== Dummy Data: Services =====
const services = [
  {
    id: 1,
    title: "Professional Logo Design",
    provider: "DesignPro Studio",
    category: "design",
    type: "fixed",
    location: "remote",
    description: "Custom logo design with unlimited revisions and source files.",
    price: 5000,
    rating: 4.9,
    reviews: 120,
    skills: ["Adobe Illustrator", "Branding", "Logo Design"]
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    provider: "CodeCraft Solutions",
    category: "development",
    type: "hourly",
    location: "remote",
    description: "Build responsive websites using React, Node.js, and MongoDB.",
    price: 1500,
    rating: 4.8,
    reviews: 85,
    skills: ["React", "Node.js", "MongoDB", "JavaScript"]
  },
  {
    id: 3,
    title: "Home Plumbing Services",
    provider: "QuickFix Plumbers",
    category: "home",
    type: "fixed",
    location: "onsite",
    description: "Expert plumbing repair and installation services at your doorstep.",
    price: 800,
    rating: 4.7,
    reviews: 200,
    skills: ["Plumbing", "Repair", "Installation"]
  },
  {
    id: 4,
    title: "SEO & Digital Marketing",
    provider: "GrowthLab Agency",
    category: "marketing",
    type: "hourly",
    location: "remote",
    description: "Boost your website traffic with proven SEO strategies.",
    price: 2000,
    rating: 4.6,
    reviews: 65,
    skills: ["SEO", "Google Ads", "Content Marketing"]
  },
  {
    id: 5,
    title: "Business Consulting",
    provider: "StrategicMinds Co.",
    category: "consulting",
    type: "hourly",
    location: "remote",
    description: "Expert business strategy and growth consulting for startups.",
    price: 3000,
    rating: 4.9,
    reviews: 45,
    skills: ["Strategy", "Business Planning", "Market Research"]
  },
  {
    id: 6,
    title: "Mobile App Development",
    provider: "AppInnovate Tech",
    category: "development",
    type: "fixed",
    location: "remote",
    description: "Native iOS and Android app development from concept to launch.",
    price: 50000,
    rating: 4.8,
    reviews: 55,
    skills: ["React Native", "iOS", "Android", "Firebase"]
  }
];

// ===== localStorage Keys for Jobs and Contracts =====
const JOBS_KEY = "sc_jobs";
const CONTRACTS_KEY = "sc_contracts";

// Helper: Load jobs from localStorage
function loadJobs() {
  const raw = localStorage.getItem(JOBS_KEY);
  return raw ? JSON.parse(raw) : [];
}

// Helper: Save jobs to localStorage
function saveJobs(jobs) {
  localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
}

// Helper: Load contracts from localStorage
function loadContracts() {
  const raw = localStorage.getItem(CONTRACTS_KEY);
  return raw ? JSON.parse(raw) : [];
}

// Helper: Save contracts to localStorage
function saveContracts(contracts) {
  localStorage.setItem(CONTRACTS_KEY, JSON.stringify(contracts));
}

// ===== Render Services (Browse View) =====
function renderServices() {
  const keyword = searchKeyword.value.trim().toLowerCase();
  const category = filterCategory.value;
  const type = filterType.value;
  const location = filterLocation.value;
  const rating = filterRating.value;

  cardContainer.innerHTML = "";

  const filtered = services.filter((service) => {
    const text = (
      service.title +
      " " +
      service.provider +
      " " +
      service.skills.join(" ")
    ).toLowerCase();

    if (keyword && !text.includes(keyword)) return false;
    if (category !== "all" && service.category !== category) return false;
    if (type !== "all" && service.type !== type) return false;
    if (location !== "all" && service.location !== location) return false;
    if (rating !== "all" && service.rating < parseFloat(rating)) return false;

    return true;
  });

  filtered.forEach((service) => {
    const card = document.createElement("div");
    card.className = "service-card";

    card.innerHTML = `
      <div class="card-header">
        <div>
          <h3 class="card-title">${service.title}</h3>
          <p class="card-provider">${service.provider}</p>
        </div>
        <span class="card-badge">${service.type === "hourly" ? "Hourly" : "Fixed"}</span>
      </div>
      <p class="card-desc">${service.description}</p>
      <div class="card-skills">
        ${service.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
      </div>
      <div class="card-footer">
        <div class="card-rating">
          ⭐ ${service.rating} <span class="reviews">(${service.reviews} reviews)</span>
        </div>
        <div class="card-price">₹${service.price.toLocaleString()}${
      service.type === "hourly" ? "/hr" : ""
    }</div>
      </div>
      <button class="btn-hire" data-id="${service.id}">Hire Now</button>
    `;

    cardContainer.appendChild(card);
  });

  resultsCount.textContent = `${filtered.length} service${filtered.length === 1 ? "" : "s"}`;

  // Attach hire button listeners
  document.querySelectorAll(".btn-hire").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const serviceId = parseInt(e.target.dataset.id);
      hireService(serviceId);
    });
  });
}

// ===== Hire Service =====
function hireService(serviceId) {
  const service = services.find((s) => s.id === serviceId);
  if (!service) return;

  const contracts = loadContracts();
  const newContract = {
    id: Date.now(),
    serviceId: service.id,
    title: service.title,
    provider: service.provider,
    price: service.price,
    status: "active",
    startDate: new Date().toLocaleDateString(),
    endDate: "To be decided",
    userEmail: user.email
  };

  contracts.push(newContract);
  saveContracts(contracts);

  alert(`Hired: ${service.title} from ${service.provider}\nContract created successfully!`);
  updateProfileStats();
}

// ===== Search & Filter Events =====
searchBtn.addEventListener("click", renderServices);
searchKeyword.addEventListener("keypress", (e) => {
  if (e.key === "Enter") renderServices();
});
filterCategory.addEventListener("change", renderServices);
filterType.addEventListener("change", renderServices);
filterLocation.addEventListener("change", renderServices);
filterRating.addEventListener("change", renderServices);

// ===== Post a Job =====
jobPostForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const jobTitle = document.getElementById("jobTitle").value.trim();
  const jobCategory = document.getElementById("jobCategory").value;
  const jobDescription = document.getElementById("jobDescription").value.trim();
  const jobBudget = document.getElementById("jobBudget").value;
  const jobDuration = document.getElementById("jobDuration").value.trim();
  const jobSkills = document.getElementById("jobSkills").value.trim();

  const jobs = loadJobs();
  const newJob = {
    id: Date.now(),
    title: jobTitle,
    category: jobCategory,
    description: jobDescription,
    budget: parseInt(jobBudget),
    duration: jobDuration,
    skills: jobSkills.split(",").map((s) => s.trim()),
    postedDate: new Date().toLocaleDateString(),
    status: "open",
    userEmail: user.email
  };

  jobs.push(newJob);
  saveJobs(jobs);

  alert("Job posted successfully!");
  jobPostForm.reset();
  renderMyJobs();
  updateProfileStats();
});

// ===== Render My Posted Jobs =====
function renderMyJobs() {
  const jobs = loadJobs().filter((job) => job.userEmail === user.email);
  myJobsList.innerHTML = "";

  if (jobs.length === 0) {
    myJobsList.innerHTML = '<p class="no-data">You haven\'t posted any jobs yet.</p>';
    return;
  }

  jobs.forEach((job) => {
    const jobCard = document.createElement("div");
    jobCard.className = "job-card";

    jobCard.innerHTML = `
      <div class="job-header">
        <h3>${job.title}</h3>
        <span class="status-badge status-${job.status}">${job.status}</span>
      </div>
      <p class="job-desc">${job.description}</p>
      <div class="job-meta">
        <span>📅 Posted: ${job.postedDate}</span>
        <span>💰 Budget: ₹${job.budget.toLocaleString()}</span>
        <span>⏱️ Duration: ${job.duration}</span>
      </div>
      <div class="job-skills">
        ${job.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
      </div>
    `;

    myJobsList.appendChild(jobCard);
  });
}

// ===== Render Contracts =====
function renderContracts() {
  const contracts = loadContracts().filter((c) => c.userEmail === user.email);
  contractsList.innerHTML = "";

  if (contracts.length === 0) {
    contractsList.innerHTML = '<p class="no-data">No active contracts yet.</p>';
    return;
  }

  contracts.forEach((contract) => {
    const contractCard = document.createElement("div");
    contractCard.className = "contract-card";

    contractCard.innerHTML = `
      <div class="contract-header">
        <h3>${contract.title}</h3>
        <span class="status-badge status-${contract.status}">${contract.status}</span>
      </div>
      <p class="contract-provider">Provider: ${contract.provider}</p>
      <div class="contract-meta">
        <span>📅 Start: ${contract.startDate}</span>
        <span>💰 Amount: ₹${contract.price.toLocaleString()}</span>
      </div>
      <div class="contract-actions">
        <button class="btn-secondary" onclick="alert('Message feature coming soon!')">Message</button>
        <button class="btn-secondary" onclick="alert('Mark as completed!')">Complete</button>
      </div>
    `;

    contractsList.appendChild(contractCard);
  });
}

// ===== Update Profile Stats =====
function updateProfileStats() {
  const jobs = loadJobs().filter((j) => j.userEmail === user.email);
  const contracts = loadContracts().filter((c) => c.userEmail === user.email);
  const completed = contracts.filter((c) => c.status === "completed");

  statJobs.textContent = jobs.length;
  statContracts.textContent = contracts.filter((c) => c.status === "active").length;
  statCompleted.textContent = completed.length;
  statReviews.textContent = completed.length; // Assume 1 review per completed contract
}

// ===== Initial Load =====
renderServices();
updateProfileStats();
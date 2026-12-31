
const API_URL = "http://localhost:5000/api/internships";
let allInternships = [];
let activeFilter = "all";

// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    navbar.querySelectorAll(".nav-links a, .nav-actions a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("menu-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });
}

// ==========================================
// 2. MODAL ELEMENTS
// ==========================================

const internshipModal = document.getElementById("internshipModal");
const openAddModal = document.getElementById("openAddModal");
const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");
const internshipForm = document.getElementById("internshipForm");

const modalTitle = document.getElementById("modalTitle");
const submitInternship = document.getElementById("submitInternship");

let editingInternshipId = null;

// ==========================================
// 3. OPEN AND CLOSE MODAL
// ==========================================

function openModal() {
    internshipModal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("internshipTitle").focus();
}

function closeInternshipModal() {
    internshipModal.hidden = true;
    document.body.classList.remove("modal-open");

    internshipForm.reset();
    editingInternshipId = null;

    modalTitle.innerHTML =
        '<i class="fa-solid fa-plus-circle"></i> Add New Internship';

    submitInternship.innerHTML =
        '<i class="fa-solid fa-plus"></i> Add Internship';
}

openAddModal.addEventListener("click", () => {
    internshipForm.reset();
    editingInternshipId = null;
    openModal();
});

closeModal.addEventListener("click", closeInternshipModal);
cancelModal.addEventListener("click", closeInternshipModal);

internshipModal.addEventListener("click", event => {
    if (event.target === internshipModal) {
        closeInternshipModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !internshipModal.hidden) {
        closeInternshipModal();
    }
});


// ==========================================
// LOAD INTERNSHIPS FROM MONGODB
// ==========================================

async function loadInternships() {
    const loadingMessage = document.getElementById("internshipLoading");

    try {
        loadingMessage.hidden = false;
        loadingMessage.textContent = "Loading internships...";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch internships");
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error("Unable to retrieve internship records");
        }

        allInternships = result.data;

        loadingMessage.hidden = true;

        applyFilters();

    } catch (error) {
        console.error("Error loading internships:", error);

        loadingMessage.hidden = false;
        loadingMessage.textContent =
            "Unable to load internships. Please try again later.";
    }
}


// ==========================================
// SEARCH AND FILTER INTERNSHIPS
// ==========================================

function applyFilters() {
    const keyword = document
        .getElementById("keyword")
        .value.trim()
        .toLowerCase();

    const location = document
        .getElementById("location")
        .value.trim()
        .toLowerCase();

    const jobType = document
        .getElementById("jobType")
        .value;

    const filteredInternships = allInternships.filter(internship => {

        const title = internship.title.toLowerCase();
        const company = internship.company.toLowerCase();
        const internshipLocation = internship.location.toLowerCase();
        const type = internship.type.toLowerCase();

        // Keyword search
        const matchesKeyword =
            !keyword ||
            title.includes(keyword) ||
            company.includes(keyword) ||
            type.includes(keyword);

        // Location search
        const matchesLocation =
            !location ||
            internshipLocation.includes(location);

        // Employment type dropdown
        const matchesJobType =
            !jobType ||
            internship.type.toLowerCase() === jobType.toLowerCase();

        // Explore Opportunities filter buttons
        let matchesFilter = true;

        if (activeFilter === "Internship") {
            matchesFilter = type === "internship";
        } else if (activeFilter === "Remote") {
            matchesFilter =
                type.includes("remote") ||
                internshipLocation.includes("remote") ||
                internshipLocation.includes("work from home");
        } else if (activeFilter === "Full-time") {
            matchesFilter = type === "full-time";
        } else if (activeFilter === "Part-time") {
            matchesFilter = type === "part-time";
        } else if (activeFilter === "Work from home") {
            matchesFilter =
                type.includes("remote") ||
                type.includes("work from home") ||
                internshipLocation.includes("remote") ||
                internshipLocation.includes("work from home");
        }

        return (
            matchesKeyword &&
            matchesLocation &&
            matchesJobType &&
            matchesFilter
        );
    });

    displayInternships(filteredInternships);
}


// ==========================================
// DISPLAY FILTERED INTERNSHIPS
// ==========================================

function displayInternships(internships) {
    const internshipList = document.getElementById("internshipList");
    const emptyState = document.getElementById("emptyState");

    // Remove previously displayed cards
    internshipList.querySelectorAll(".internship-card").forEach(card => {
        card.remove();
    });

    if (internships.length === 0) {
        emptyState.hidden = false;
        emptyState.textContent =
            "No matching opportunities found. Try another search.";
        return;
    }

    emptyState.hidden = true;

    const logoColors = [
        "logo-blue",
        "logo-purple",
        "logo-orange",
        "logo-green",
        "logo-pink"
    ];

    internships.forEach((internship, index) => {

        const card = document.createElement("article");
        card.className = "internship-card";

        // Company logo
        const logo = document.createElement("div");
        logo.className =
            `company-logo ${logoColors[index % logoColors.length]}`;

        logo.textContent = internship.company
            .split(" ")
            .map(word => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

        // Internship information
        const info = document.createElement("div");
        info.className = "internship-info";

        const titleRow = document.createElement("div");
        titleRow.className = "job-title-row";

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = internship.type;

        titleRow.append(title, tag);

        const company = document.createElement("p");
        company.textContent =
            `${internship.company} • ${internship.location}`;

        info.append(titleRow, company);

        // Duration and type
        const meta = document.createElement("div");
        meta.className = "job-meta";

        const duration = document.createElement("span");
        duration.innerHTML = '<i class="fa-regular fa-clock"></i> ';
        duration.append(document.createTextNode(internship.duration));

        const type = document.createElement("span");
        type.className = "stipend";
        type.textContent = internship.type;

        meta.append(duration, type);

        // Bookmark button
        const bookmark = document.createElement("button");
        bookmark.type = "button";
        bookmark.className = "bookmark-btn";
        bookmark.setAttribute("aria-label", "Save internship");
        bookmark.innerHTML =
            '<i class="fa-regular fa-bookmark"></i>';

        // View details button
        const details = document.createElement("a");
        details.href = "#";
        details.className = "btn btn-outline btn-details";
        details.textContent = "View Details";

        // Edit button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "card-action-btn edit-btn";
        editButton.innerHTML = '<i class="fa-solid fa-pen"></i>';
        editButton.setAttribute("aria-label", "Edit internship");

        editButton.addEventListener("click", () => {
            editInternship(internship);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "card-action-btn delete-btn";
        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteButton.setAttribute("aria-label", "Delete internship");

        deleteButton.addEventListener("click", () => {
            deleteInternship(internship._id);
        });

        const cardActions = document.createElement("div");
        cardActions.className = "card-actions";
        cardActions.append(editButton, deleteButton);

        card.append(
            logo,
            info,
            meta,
            bookmark,
            cardActions,
            details
        );

        internshipList.appendChild(card);
    });
}


// ==========================================
// 5. ADD AND UPDATE INTERNSHIP
// ==========================================

internshipForm.addEventListener("submit", async event => {
    event.preventDefault();

    const internshipData = {
        title: document.getElementById("internshipTitle").value.trim(),
        company: document.getElementById("internshipCompany").value.trim(),
        location: document.getElementById("internshipLocation").value.trim(),
        duration: document.getElementById("internshipDuration").value.trim(),
        type: document.getElementById("internshipType").value
    };


const fields = [
    internshipData.title,
    internshipData.company,
    internshipData.location,
    internshipData.duration,
    internshipData.type
];

if (fields.some(value => !value)) {
    alert("Please fill in all the required fields.");
    return;
}

if (internshipData.title.length < 2) {
    alert("Internship title must contain at least 2 characters.");
    return;
}

if (internshipData.company.length < 2) {
    alert("Company name must contain at least 2 characters.");
    return;
}

    const isEditing = Boolean(editingInternshipId);

    const url = isEditing
        ? `${API_URL}/${editingInternshipId}`
        : API_URL;

    const method = isEditing ? "PUT" : "POST";

    try {
        submitInternship.disabled = true;
        submitInternship.textContent = "Saving...";

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(internshipData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to save internship");
        }

        alert(result.message);

        closeInternshipModal();
        await loadInternships();

    } catch (error) {
        console.error("Save error:", error);
        alert(error.message);
    } finally {
        submitInternship.disabled = false;

        submitInternship.innerHTML = editingInternshipId
            ? '<i class="fa-solid fa-save"></i> Update Internship'
            : '<i class="fa-solid fa-plus"></i> Add Internship';
    }
});

// ==========================================
// 6. EDIT INTERNSHIP
// ==========================================

function editInternship(internship) {
    editingInternshipId = internship._id;

    document.getElementById("internshipTitle").value = internship.title;
    document.getElementById("internshipCompany").value = internship.company;
    document.getElementById("internshipLocation").value = internship.location;
    document.getElementById("internshipDuration").value = internship.duration;
    document.getElementById("internshipType").value = internship.type;

    modalTitle.innerHTML =
        '<i class="fa-solid fa-pen"></i> Edit Internship';

    submitInternship.innerHTML =
        '<i class="fa-solid fa-save"></i> Update Internship';

    openModal();
}

// ==========================================
// 7. DELETE INTERNSHIP
// ==========================================

async function deleteInternship(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this internship?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete internship");
        }

        alert(result.message);
        await loadInternships();

    } catch (error) {
        console.error("Delete error:", error);
        alert(error.message);
    }
}

// ==========================================
// 8. INITIALIZE APPLICATION
// ==========================================


// ==========================================
// SEARCH FORM
// ==========================================

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", event => {
    event.preventDefault();
    applyFilters();
});


// ==========================================
// EXPLORE OPPORTUNITIES FILTER BUTTONS
// ==========================================

const filterButtons = document.querySelectorAll(".filter-chip");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        applyFilters();
    });

});


// ==========================================
// POPULAR SEARCHES
// ==========================================

document.querySelectorAll(".popular-searches a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("keyword").value =
            link.dataset.search;

        document.getElementById("location").value = "";
        document.getElementById("jobType").value = "";

        activeFilter = "all";

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );
        });

        applyFilters();
    });

});


// ==========================================
// CATEGORY SEARCH
// ==========================================

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        document.getElementById("keyword").value =
            card.dataset.search;

        document.getElementById("location").value = "";
        document.getElementById("jobType").value = "";

        activeFilter = "all";

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );
        });

        applyFilters();
    });

});

loadInternships();


const API_URL = "http://localhost:5000/api/internships";

async function loadInternships() {
    const internshipList = document.getElementById("internshipList");
    const loadingMessage = document.getElementById("internshipLoading");
    const emptyState = document.getElementById("emptyState");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch internships");
        }

        const result = await response.json();

        loadingMessage.hidden = true;

        if (!result.success || result.data.length === 0) {
            emptyState.hidden = false;
            return;
        }

        // Remove existing internship cards
        internshipList.querySelectorAll(".internship-card").forEach(card => {
            card.remove();
        });

        const logoColors = [
            "logo-blue",
            "logo-purple",
            "logo-orange",
            "logo-green",
            "logo-pink"
        ];

        result.data.forEach((internship, index) => {

            // Create internship card
            const card = document.createElement("article");
            card.className = "internship-card";

            card.dataset.title = internship.title;
            card.dataset.company = internship.company;
            card.dataset.location = internship.location;
            card.dataset.type = internship.type;
            card.dataset.mode = internship.location;

            // Company logo
            const logo = document.createElement("div");
            logo.className = `company-logo ${logoColors[index % logoColors.length]}`;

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

            // Job duration and type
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
            bookmark.className = "bookmark-btn";
            bookmark.setAttribute("aria-label", "Save internship");
            bookmark.innerHTML =
                '<i class="fa-regular fa-bookmark"></i>';

            // View details button
            const details = document.createElement("a");
            details.href = "#";
            details.className = "btn btn-outline btn-details";
            details.textContent = "View Details";

            // Add all elements to card
            card.append(logo, info, meta, bookmark, details);

            // Insert card into internship list
           internshipList.appendChild(card);
        });

        emptyState.hidden = true;

    } catch (error) {
        console.error("Error loading internships:", error);

        loadingMessage.textContent =
            "Unable to load internships. Please try again later.";
    }
}

// Fetch internships when the page loads
loadInternships();

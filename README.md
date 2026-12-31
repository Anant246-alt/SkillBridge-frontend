# SkillBridge – Internship & Career Portal
#Task 1:Responsive Landing Page
SkillBridge is a website I created to make it easier for students to explore internship opportunities, learn about companies, and find useful career resources.

The main goal of this project was to build a simple, clean, and responsive website while putting my frontend development knowledge into practice.

## What the Website Includes

- A homepage with a search section.
- Featured internship opportunities.
- Different categories to explore.
- A section showcasing companies.
- A step-by-step guide on how the platform works.
- Career advice and articles.
- A responsive navigation bar with a hamburger menu for mobile devices.

## Built With

- HTML5
- CSS3
- JavaScript

## Running the Project

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.

You can also use the Live Server extension in VS Code to run it locally.

## What I Learned

Building SkillBridge gave me an opportunity to work with HTML, CSS, and JavaScript practically. I learned how to create responsive layouts, use Flexbox and Grid, work with media queries, and add interactive elements using JavaScript.

It also helped me understand how to organise a website and make its design work across different screen sizes.

## Future Scope

In the future, I would like to add user login, database integration, advanced search filters, and an internship application tracking system.

## Task 2: REST API Development

### Overview

As part of this task, I developed a REST API to manage internship opportunities using Node.js and Express.js. The API supports creating, retrieving, updating, and deleting internship records through HTTP requests.

### Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman

### API Operations

 Method | Endpoint | Description |
| GET | `/api/internships` | Get all internships |
| POST | `/api/internships` | Add a new internship |
| PUT | `/api/internships/:id` | Update an internship |
| DELETE | `/api/internships/:id` | Delete an internship |

### How to Run

1. Clone the repository:

   ```bash
   git clone https://github.com/Anant246-alt/SkillBridge-frontend.git
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm run dev
   ```

4. The API will run at:

   `http://localhost:5000`

### Testing with Postman

Use the following base endpoint:

`http://localhost:5000/api/internships`

- GET: Retrieve all internship records.
- POST: Add a record using Body → raw → JSON.
- PUT: Update a record using its ID in the URL and JSON request body.
- DELETE: Remove a record using its ID in the URL.

### HTTP Status Codes

- `200 OK` – Request successful.
- `201 Created` – Internship added successfully.
- `400 Bad Request` – Invalid or missing input.
- `404 Not Found` – Internship record does not exist.

### Data Storage

Internship records are stored in an in-memory array. Changes are temporary and reset when the server restarts.

### Learning Outcome

This task gave me practical experience building REST APIs, handling JSON data, implementing CRUD operations, and testing endpoints with Postman.

## Task 3: CRUD Application with MongoDB

### Overview
SkillBridge is now connected to MongoDB Atlas through a Node.js and Express backend. Users can add, view, update, and delete internship opportunities through the frontend. All internship records are stored in the database and remain available after restarting the server.

### Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman

### Database Schema
An Internship schema was created using Mongoose with the following fields:

| Field | Description |
|---|---|
| title | Internship title |
| company | Company name |
| location | Internship location |
| duration | Internship duration |
| type | Type of internship |
| createdAt | Record creation date |
| updatedAt | Last update date |

### API Endpoints

| Method | Endpoint | Description |
| GET | `/api/internships` | Retrieve all internships |
| POST | `/api/internships` | Add a new internship |
| PUT | `/api/internships/:id` | Update an internship |
| DELETE | `/api/internships/:id` | Delete an internship |

### Input Validation
- All required fields must be provided.
- Title and company names must contain at least two characters.
- Empty or invalid input is rejected by the API.
- Mongoose schema validation is enabled.

### Frontend Integration
The SkillBridge frontend communicates with the Express API using JavaScript Fetch API.

Users can:
- View internship opportunities.
- Add new internship records.
- Edit existing internship details.
- Delete internship records.
- Search and filter internship opportunities.

### Database Persistence
Internship records are stored in MongoDB Atlas. The application was tested by restarting the backend server, and the previously saved records remained available.

### How to Run the Project

1. Clone the repository:
   ```bash
   git clone https://github.com/Anant246-alt/SkillBridge-frontend.git
   ```

2. Open the project folder:
   ```bash
   cd SkillBridge-frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your own MongoDB connection string:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   ```

5. Start the backend:
   ```bash
   npm run dev
   ```

6. Open `index.html` using VS Code Live Server to access the frontend.

**Note:** Keep your `.env` file private. Do not upload database credentials to GitHub.

## Author
**Anant Bhatt**

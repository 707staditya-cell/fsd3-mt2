# Campus Facility Complaint Management System

**Repository:** `fsd3-mt2`  
**Submitted by:** Aditya Singh  
**Roll Number:** 2500320100100

A full-stack complaint management application built with React (Vite), Node.js, Express, MongoDB and Mongoose. It follows the folder structure and functional requirements in the MT2 practical PDF.

## Features

- Submit a campus facility complaint (new complaints start as `Pending`).
- View all complaints and complete complaint details.
- Search by roll number.
- Filter by category and status.
- Update complaint status to `In Progress` or `Resolved` (or back to `Pending`).
- Delete complaints.
- Dashboard counts for total, pending, in-progress and resolved complaints.
- MongoDB persistence through Mongoose.

## Project structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Requirements

- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- npm

## 1. Configure the backend

Open a terminal in the project root:

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusComplaintDB
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string. The database name should be `CampusComplaintDB`.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. A successful connection is logged in the terminal.

## 2. Configure the frontend

Open a second terminal in the project root:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## REST API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/complaints` | Create a complaint |
| GET | `/api/complaints` | Get all complaints |
| GET | `/api/complaints/:id` | Get one complaint |
| PUT | `/api/complaints/:id` | Update complaint fields/status |
| DELETE | `/api/complaints/:id` | Delete a complaint |
| GET | `/api/dashboard` | Get complaint statistics |

### Example POST body

```json
{
  "studentName": "Aarav Sharma",
  "rollNumber": "2500320100100",
  "email": "aarav@example.com",
  "category": "Laboratory",
  "location": "Block A, Lab 2",
  "description": "The computers are not starting."
}
```

The backend sets `status` to `Pending` by default. `createdAt` and `updatedAt` are maintained automatically.

## GitHub submission

From the project root:

```bash
git init
git add .
git commit -m "Create campus facility complaint management system"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/fsd3-mt2.git
git push -u origin main
```

Create the GitHub repository with the exact name `fsd3-mt2` first. Replace `YOUR-USERNAME` with your GitHub username. Verify that both `frontend` and `backend` source folders are visible before submitting the repository URL.

**Never commit `.env`, database credentials, or `node_modules`.** The `.gitignore` files are included for this reason.

## Deployment note (Render)

1. Push this project to GitHub.
2. Create a Render **Web Service** using the repository.
3. Set the service root directory to `backend`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables `MONGODB_URI` (Atlas connection string), `CLIENT_URL` (deployed frontend URL), and optionally `PORT` (Render supplies its own port).
7. Deploy the frontend separately as a Render Static Site with root directory `frontend`, build command `npm install && npm run build`, and publish directory `dist`.
8. Add `VITE_API_URL` to the frontend service, set to the deployed backend URL, then redeploy the frontend.

The backend CORS configuration accepts the configured `CLIENT_URL`. For local development, use the values in the `.env.example` files.

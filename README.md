# Campus Facility Complaint Management System

React (Vite) • Express 5 • MongoDB • Mongoose

Students can report a facility issue, search by full or partial roll number, combine category and status filters, inspect a record, update its status and confirm deletion. The dashboard shows the latest five complaints and four clickable counts. Every page uses the footer in frontend/src/App.jsx.

The implementation follows the complaint specification in sections 1–6. The evaluation table and final line mention events and registrations, for which the paper gives no functional specification. Confirm that discrepancy with your instructor. The exam requires independent development. Use this project as a study reference.

## Start locally

Use Node.js 24 with npm and a running MongoDB Community server on 127.0.0.1 port 27017. From the **fsd3-mt2** folder run these commands in order.

```sh
npm ci --prefix backend
npm ci --prefix frontend
npm run build --prefix frontend
npm start --prefix backend
```

Open http://localhost:5000 in your browser. Express serves both the compiled UI and the API. MongoDB creates CampusComplaintDB and its complaints collection automatically. A fresh database has zero complaints.

For Atlas, copy backend/.env.example to backend/.env and set MONGODB_URI to the private connection string before starting. Grant the database user read/write access to CampusComplaintDB and allow your network in Atlas. Keep credentials out of frontend variables and Git.

For development, keep the backend running and execute `npm run dev --prefix frontend` in a second terminal. Open the Vite URL printed there. Vite proxies /api to port 5000. If you change the backend port, change the proxy in frontend/vite.config.js too. Rebuild the frontend and restart Express after editing the UI for single-server use.

## API

| Method | Path | Operation |
|---|---|---|
| POST | /api/complaints | Create a Pending complaint, HTTP 201 |
| GET | /api/complaints | List newest first. Optional rollNumber, category and status query parameters |
| GET | /api/complaints/:id | Read one record |
| PUT | /api/complaints/:id | Update one or more complaint fields, including status |
| DELETE | /api/complaints/:id | Remove and return a complaint |
| GET | /api/dashboard | Return total, pending, inProgress and resolved |

Send JSON. Example for POST with fictitious data

```json
{
  "studentName": "Demo Student",
  "rollNumber": "CSE-001",
  "email": "demo@example.org",
  "category": "Laboratory",
  "location": "Block B, Lab 2",
  "description": "The projector does not turn on."
}
```

Use the returned _id for PUT with `{"status":"In Progress"}` or `{"status":"Resolved"}`. Invalid input returns 400 and missing records return 404. Mongoose maintains createdAt and updatedAt.

## Verify

Run `npm test --prefix backend` with a local MongoDB server available. The integration test uses a separate, uniquely named test database and removes its test records. Restricted Atlas credentials may lack permission to create a test database.

In the UI, submit a sample complaint, reload its details and check Pending. Change to In Progress, use the dashboard card and search by roll number. Select the matching category. Resolve the record, verify the count and delete the sample.

## GitHub and Render

1. For your independently developed solution, create an empty GitHub repository named fsd3-mt2. In the project root, run the commands below, substituting your username. Skip initialization and the initial commit if already present.

```sh
git init -b main
git add .
git status
git commit -m "Build campus facility complaint management system"
git remote add origin https://github.com/YOUR_USERNAME/fsd3-mt2.git
git push -u origin main
```

2. Verify frontend/src, backend, README.md and render.yaml appear on GitHub. Only .env.example templates should be tracked. Never commit .env, credentials or node_modules.
3. In Render, connect the repository as a Blueprint using render.yaml at its root. Supply MONGODB_URI privately and authorize the service's outbound IP addresses in Atlas. The service uses Render's PORT and serves both parts on one origin.
4. Check the deployed /api/dashboard and repeat the UI verification. This lab has no login or role controls. Anyone with access can read, modify and delete complaints. Use fictitious data only for a public demonstration.
5. Submit the verified GitHub repository URL in the quiz form as instructed.


Render Link - https://fsd3-mt2-2-3imb.onrender.com
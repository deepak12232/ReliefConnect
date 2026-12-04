<<<<<<< HEAD
# ResQNet – Emergency Response & Rescue Management Platform

ResQNet is a full-stack MERN disaster and emergency management platform built to coordinate real-time emergency alerts, rescue operations, shelter management, volunteer task assignments, and relief donations.

> **Live Demo:** [https://res-qnet-omega.vercel.app](https://res-qnet-omega.vercel.app)

---

## Key Features

- **Role-Based Access Control (RBAC):** Dedicated dashboards and permissions for Citizens, Volunteers, Responders, and Admins.
- **Real-Time Emergency Alerts:** Instant emergency reporting and live alert broadcasting powered by Socket.io.
- **Shelter & Hospital Directory:** Searchable listings and management tools for nearby emergency shelters and medical facilities.
- **Volunteer & Responder Coordination:** Task creation, assignment, and status tracking for ground-level rescue teams.
- **Disaster Relief & Donations:** Integrated Razorpay payment gateway for monetary donations alongside supply donation tracking.
- **Community Forum & Weather Updates:** Interactive community threads for ground updates and integrated weather monitoring widgets.

---

## Tech Stack

### Frontend (`resqnet-client`)
- **Framework:** React (Vite)
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS
- **Real-Time & Auth:** Socket.io Client, Firebase
- **HTTP Client:** Axios

### Backend (`resqnet-api`)
- **Runtime & Framework:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens) & Bcrypt
- **Payments & Real-Time:** Razorpay API, Socket.io, Nodemailer

---

## Deployment

- **Frontend:** Hosted on **Vercel** (`https://res-qnet-omega.vercel.app`) from `resqnet-client` with `VITE_API_URL` configured.
- **Backend API & Real-Time Server:** Hosted on **Render** (https://resqnet-api-ijkk.onrender.com) with `PORT`, `MONGO_URI`, `JWT_SECRET`, and `FRONTEND_URL` (CORS) configured.
- **Database:** Cloud-hosted **MongoDB Atlas** (`Cluster0`).

---

## Project Structure

```text
ResQnet/
├── resqnet-client/        # React + Vite frontend application
│   ├── src/
│   │   ├── api/           # Axios API service configuration
│   │   ├── components/    # Reusable UI components (Alerts, Shelters, Volunteer tasks)
│   │   ├── context/       # Socket.io real-time context
│   │   ├── pages/         # Role-based dashboards and application views
│   │   └── redux/         # Redux store and user slices
├── resqnet-api/           # Node.js + Express backend server
│   ├── controllers/       # Business logic for alerts, incidents, shelters, donations
│   ├── models/            # Mongoose schemas (User, Incident, Alert, Responder, Shelter, Task)
│   ├── routes/            # RESTful API endpoints
│   └── utils/             # Auth middleware, role checks, error handling, mail utilities
└── render.yaml            # Backend deployment configurations
=======
# ReliefConnect
Full-stack disaster response and relief coordination platform
>>>>>>> 53c7cfda9a90b06346abc91d8426ef1228f7cd7b

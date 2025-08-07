HerMap: Smart Pathways & Predictive Safety Mapping for Women
🚺 A GIS-enabled, real-time safety dashboard for urban women, using spatio-temporal data from helplines to visualize distress zones, guide safe navigation, and enable stakeholder response.

🌐 Overview
HerMap helps identify, visualize, and predict unsafe areas for women using real-time data. It integrates with GIS tools and AI modules to suggest safer routes, generate heatmaps, and provide safety analytics to city administrators.

🎯 Features
📍 Real-time heatmaps of high-risk areas

🚨 Incident and alert mapping from helpline data

🧭 Smart route suggestions avoiding unsafe zones

🧠 Predictive risk zones using spatio-temporal data

📊 Dashboards for public users and administrators

📤 Admin analytics and incident reports

🔧 Tech Stack
Frontend: React.js, Leaflet.js, Chart.js

Backend: Django or Node.js + Express

Database: PostgreSQL + PostGIS

GIS APIs: Mapbox, OpenRouteService

Alerts: Firebase Cloud Messaging (FCM), SMS (Twilio)

Hosting: Vercel / Netlify (Frontend), Railway / Render (Backend)

📁 Folder Structure
bash
Copy code
hermap/
├── client/        # React frontend
├── server/        # Backend (Node/Django)
├── data/          # Sample incident datasets
├── docs/          # Reports, architecture diagrams
└── README.md
🚀 Getting Started
Clone the repo:

git clone https://github.com/yourusername/her-map.git

Install dependencies and run locally (adjust based on your stack):

cd client
npm install
npm start

🧠 Authors
Vaishnavi [Frontend + GIS]

Trupti [Backend + Analytics]

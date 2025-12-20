# Direction Map Web Application

![Laravel](https://img.shields.io/badge/Laravel-12-red)
![React](https://img.shields.io/badge/React-18-blue)
![Inertia](https://img.shields.io/badge/Inertia.js-enabled-purple)
![Leaflet](https://img.shields.io/badge/Leaflet-OpenStreetMap-green)
![License](https://img.shields.io/badge/License-Educational-lightgrey)

## Overview
The Direction Map Web Application is a web-based system built with Laravel 12 and React that allows authenticated users to create, visualize, and manage routes between locations using OpenStreetMap.

The application demonstrates full-stack development using modern Laravel architecture, React with Inertia, and interactive map visualization with Leaflet.

---

## Features
- User authentication using Laravel Breeze
- Protected dashboard access
- Route creation using geocoded locations
- Interactive OpenStreetMap visualization
- Route highlighting and auto zoom
- Edit and delete routes
- Bulk delete functionality
- User-specific route isolation
- Dark and light mode support

## Screenshots

### Login Page
![Login](screenshot/login.png)

### Dashboard
![Dashboard](screenshot/dashboard.png)

### Bulk Delete (Before)
![Before Route](screenshot/before.png)

### Bulk Delete (After)
![After Route](screenshot/after.png)

### Edit Route
![Edit Route](screenshot/edit.png)

### Light Mode
![Light Mode](screenshot/light.png)

---

## Tech Stack

| Layer | Technology |
|------|-----------|
| Backend | Laravel 12 |
| Frontend | React (Vite) |
| Authentication | Laravel Breeze |
| Maps | OpenStreetMap |
| Map Library | Leaflet.js |
| Routing API | OSRM (Open Source Routing Machine) |
| Database | MySQL / SQLite |

---

## Project Setup

### Requirements
- PHP 8.2+
- Composer
- Node.js 18+
- npm
- MySQL or SQLite

---

### Installation

Clone the repository:

```bash
git clone https://github.com/your-username/thumbworx-map.git
cd thumbworx-map

Install backend dependencies:
composer install

Install frontend dependencies:
npm install

Create environment file and generate key:
cp .env.example .env
php artisan key:generate

Run migrations:
php artisan migrate

Start development servers:

npm run dev
php artisan serve
```

# Leaflet Installation

## Leaflet and React-Leaflet are used for map rendering.

```bash
Install required packages:
npm install leaflet react-leaflet

Leaflet CSS is imported in the map component:
import 'leaflet/dist/leaflet.css';
```

## OpenStreetMap & OSRM Integration

### Geocoding

User-entered addresses are converted into latitude and longitude coordinates using an OpenStreetMap-compatible geocoding service.

This allows the application to:
- Place markers accurately on the map
- Generate route requests using coordinates

---

### Routing (OSRM)

Routes are calculated using an OpenStreetMap-compatible routing service (OSRM).

**Workflow:**
1. User submits From and To locations
2. Addresses are geocoded into coordinates
3. Coordinates are sent to the routing service
4. OSRM returns:
   - Route geometry
   - Distance (meters)
   - Duration (seconds)
5. Route data is stored in the database
6. Geometry is rendered as a polyline on the map

This approach ensures accurate and efficient route calculation without relying on proprietary APIs.

---

## Usage

1. Register or log in to the application
2. Access the dashboard
3. Enter From and To locations
4. View generated routes on the map
5. Select routes from the table to highlight them
6. Edit or delete routes as needed
7. Use bulk delete for multiple routes

---

## Authorization & Security

- All dashboard routes are protected by authentication middleware
- Authorization policies enforce route ownership
- Users can only view and manage their own routes

---

## Database

- Routes store geocoded coordinates
- Geometry, distance, and duration are persisted
- Database migrations are included in the repository

---

## AI Tools Used

The following AI tools were used to assist development:
- GitHub Copilot
- ChatGPT

All generated code was reviewed, tested, and understood before submission.

---


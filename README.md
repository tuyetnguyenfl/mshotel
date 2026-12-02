# BeyondMe

**A Personal Brand Website and Interactive Community Platform**

BeyondMe is a personal website designed to share journal entries, personal interests, and experiences while providing a foundation for future interactive community and livestreaming features.

## 1. Project Overview

BeyondMe combines a personal website and Journal management system with an interactive community platform.

The current application includes:

- Personal homepage and navigation.
- Journal categories: Travel, Cooking, and Reflections.
- Administrator authentication and session management.
- Journal post creation, editing, publishing, unpublishing, and deletion.
- Image uploads using Cloudinary.
- MongoDB Atlas database integration.
- LiveKit livestreaming prototype.
- Socket.IO server and browser connection testing.

The core website and Journal management features are deployed on Render.

## 2. Technology Stack

| Area | Technology |
|---|---|
| Backend | Node.js, Express |
| Frontend | HTML, CSS, JavaScript |
| Database | MongoDB Atlas |
| Authentication | Express Session, bcrypt |
| Image uploads | Multer, Cloudinary |
| Livestreaming prototype | LiveKit |
| Real-time communication | Socket.IO |
| Hosting | Render |
| Version control | Git and GitHub |

## 3. Application Architecture

```text
User Browser
     |
     v
Frontend (HTML, CSS, JavaScript)
     |
     v
Express / Node.js Server
     |
     +--------------------+
     |                    |
     v                    v
MongoDB Atlas         Cloudinary
(Journal data)        (Uploaded images)
     |
     v
Administrator Sessions

Additional integrations:
     |
     +---- LiveKit (streaming prototype)
     |
     +---- Socket.IO (connection testing)
```

## 4. Project Structure

```text
mshotel/
├── .github/
│   └── workflows/
├── docs/
│   ├── india.md
│   ├── juliett.md
│   └── kilo.md
├── public/
│   ├── css/
│   ├── js/
│   └── uploads/
├── server/
│   ├── app.js
│   └── mongo.js
├── package.json
├── package-lock.json
└── README.md
```

The exact contents of the folders may change as development continues.

## 5. Installation and Local Development

### Requirements

- Node.js 22 or a compatible version.
- npm.
- MongoDB Atlas account.
- Cloudinary account for image uploads.

### Install dependencies

Clone the repository:

```bash
git clone https://github.com/tuyetnguyenfl/mshotel.git
cd mshotel
```

Switch to the capstone development branch:

```bash
git checkout capstone-planning
```

Install dependencies:

```bash
npm ci
```

### Configure environment variables

Create a `.env` file in the repository root.

Configure the required environment variables using your own credentials:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Add any additional LiveKit, session, and administrator configuration required by the application.

**Security:** Never commit `.env` or expose database credentials, API keys, passwords, or secret tokens.

### Start the application

Development mode:

```bash
npm run dev
```

Production-style local start:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## 6. Main Application Features

### Journal Management

The administrator can:

- Create Journal posts.
- Edit existing posts.
- Publish and unpublish posts.
- Delete posts.
- Upload images for Journal entries.

Journal categories:

- Travel
- Cooking
- Reflections

### Authentication

Administrator authentication protects the management functions. Express sessions are used to maintain authenticated sessions.

### Image Uploads

Multer handles image uploads, and Cloudinary stores images persistently.

The configured upload restrictions include JPEG, PNG, and WebP image types, with a 5 MB upload limit.

### LiveKit Prototype

The project includes testing for:

- Publisher and viewer token generation.
- Camera and microphone access.
- Publisher and viewer connections.
- Shared test-room functionality.
- Session creation and management.

The complete public livestreaming experience is still under development.

### Socket.IO

Socket.IO has been integrated, and a browser-to-server connection has been tested. Live comments and complete real-time session notifications are not yet finished.

## 7. Main API Areas

The application uses Express routes to communicate between the frontend and backend.

The main API areas include:

| API Area | Purpose |
|---|---|
| Authentication | Administrator login and session management |
| Journal | Retrieve and manage Journal posts |
| Image upload | Upload Journal images to Cloudinary |
| LiveKit | Generate publisher and viewer tokens |
| Live sessions | Manage livestreaming sessions |
| Socket.IO | Establish real-time browser-server communication |

HTTP methods used by the application include:

- `GET` — Retrieve information.
- `POST` — Create information or perform actions.
- `PATCH` — Update existing information.
- `DELETE` — Delete information.

For the exact route paths and authorization requirements, refer to the Express route definitions in `server/app.js`.

## 8. Git Development Workflow

The capstone work is maintained on the `capstone-planning` branch.

Main development commands:

```bash
git status
git branch --show-current
git add .
git commit -m "Describe your changes"
git push origin capstone-planning
```

The project uses GitHub Issues to organize development tasks and document progress.

The `main` branch is kept separate from capstone development work.

Changes should be tested before being merged into the main branch.

## 9. Deployment

### Render

The core BeyondMe application is deployed on Render:

https://mshotel-1.onrender.com

The Render service uses:

- Build command: `npm ci`
- Start command: `npm start`
- Production environment: `NODE_ENV=production`

Required environment variables must be configured in the Render dashboard.

Cloudinary is used for persistent uploaded images rather than relying on the Render instance's temporary filesystem.

### Deployment Verification

The following core features have been verified on Render:

- Homepage.
- Journal management.
- Administrator sessions.
- MongoDB Atlas integration.
- Cloudinary image uploads and image display.

GCP deployment remains pending additional verification.

## 10. Development Status

### Implemented and verified

- Personal website and homepage.
- Journal categories.
- Administrator authentication.
- Journal content management.
- MongoDB Atlas integration.
- Persistent Cloudinary image uploads.
- Core application deployment on Render.

### Prototype and partially implemented

- LiveKit publisher and viewer testing.
- Live-session management.
- Socket.IO connection testing.

### Remaining work

- Complete public livestream viewing.
- Implement live comments.
- Complete real-time session notifications.
- Perform additional production security and livestreaming tests.
- Verify GCP deployment.

## 11. Project Documentation

Additional technical documentation is available in the `docs` folder:

- [INDIA — Project Planning](docs/india.md)
- [JULIETT — LiveKit Testing Runbook](docs/juliett.md)
- [KILO — Final Delivery and Deployment](docs/kilo.md)

## 12. Project Goal

BeyondMe is intended to grow into a personal platform where people can explore personal experiences, stories, and interests while eventually participating in interactive community experiences.

**Be myself. Compete with yesterday's me. Grow every day.**
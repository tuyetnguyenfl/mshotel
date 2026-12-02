# BeyondMe — Personal Website and Interactive Community Platform

## 1. Project Overview

BeyondMe is a personal website and interactive community platform designed to share personal experiences, stories, travel, cooking, and reflections.

The platform provides a personal homepage, a Journal with content management tools, and a foundation for future live community and streaming features.

**Project motto:**

- Be myself.
- Compete with yesterday's me.
- Grow every day.

**Current status:** Active Development — Core Website and Journal Management Implemented.

## 2. Main Features

### Personal Website
- Personal homepage and introduction.
- Simple, elegant, and friendly design.
- Personal content and project information.

### Journal
- Travel, Cooking, and Reflections categories.
- Create, edit, publish, and unpublish posts.
- Delete posts.
- Upload and display Journal images.
- Store posts persistently in MongoDB Atlas.

### Administrator Management
- Administrator authentication.
- Session-based access control.
- Protected administration routes.
- Journal content management.

### Live Community and Streaming
- LiveKit integration and token generation.
- Publisher and viewer connection prototype tested.
- Live session management and termination.
- Socket.IO server connection tested.
- Foundation for future public livestream viewing and real-time interaction.

## 3. Technology Stack

| Area | Technology |
|---|---|
| Backend | Node.js |
| Server | Express.js |
| Frontend | HTML, CSS, JavaScript |
| Database | MongoDB Atlas |
| Database Driver | MongoDB Node.js Driver |
| Authentication | Express Session, bcrypt |
| Image Uploads | Multer, Cloudinary |
| Live Streaming | LiveKit |
| Real-time Communication | Socket.IO |
| Hosting | Render |
| Version Control | Git and GitHub |

## 4. System Architecture

```text
                   Visitor / Administrator
                            |
                            v
                     BeyondMe Frontend
                      HTML / CSS / JS
                            |
                            v
                     Express.js Server
                            |
             +--------------+--------------+
             |              |              |
             v              v              v
        MongoDB Atlas    Cloudinary     LiveKit
        Journal Data     Image Storage  Streaming
                            |
                            v
                       Socket.IO
                  Real-time Communication
```

The frontend communicates with the Express backend through HTTP API requests. MongoDB Atlas stores application data, Cloudinary stores uploaded images, and LiveKit and Socket.IO provide the foundation for live community features.

## 5. Project Structure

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
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 6. Installation and Local Development

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Cloudinary account

### Clone the Repository

```bash
git clone https://github.com/tuyetnguyenfl/mshotel.git
cd mshotel
```

### Switch to the Development Branch

```bash
git checkout capstone-planning
```

### Install Dependencies

```bash
npm ci
```

### Configure Environment Variables

Create a `.env` file in the project root.

Configure the required application credentials and settings:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Configure any additional administrator, session, and LiveKit environment variables required by the application.

Never commit `.env` or expose private credentials.

### Start the Application

Development:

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

## 7. API Endpoints

The Express server provides the following API routes.

### Website Pages

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Display BeyondMe homepage |
| GET | `/shop` | Display original shop page |

### Administrator Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/admin/login` | Administrator login |
| GET | `/api/admin/me` | Check administrator session |
| POST | `/api/admin/logout` | Administrator logout |

### Journal Management

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/posts` | Retrieve published posts |
| GET | `/api/posts/:id` | Retrieve a post by ID |
| GET | `/api/admin/posts` | Retrieve posts for administration |
| POST | `/api/admin/posts` | Create a post |
| PATCH | `/api/admin/posts/:id` | Update a post |
| DELETE | `/api/admin/posts/:id` | Delete a post |
| POST | `/api/admin/uploads` | Upload a Journal image |

Administrator-only routes require authentication.

### LiveKit Session Management

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/admin/livekit/test-token` | Generate a LiveKit test token |
| POST | `/api/admin/livekit/sessions/:sessionId/end` | End a live session |
| POST | `/api/admin/livekit/sessions/reconcile` | Reconcile session records |

These routes require administrator authentication.

### General and Shop API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/hello` | Test API response |
| GET | `/api/items` | Retrieve items |
| GET | `/api/items/:id` | Retrieve an item by ID |
| POST | `/api/items` | Create an item |
| PATCH | `/api/items/:id` | Update an item |
| DELETE | `/api/items/:id` | Delete an item |
| POST | `/api/create-account` | Create an account |

### Development-Only Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/dev/seed` | Seed development data |
| DELETE | `/api/dev/clear` | Clear development data |

These routes are registered only under the development environment condition.

## 8. Git Development Workflow

The project uses Git and GitHub for version control.

- `capstone-planning` is the active development branch.
- `main` is maintained separately.
- Changes are developed and tested before being considered for integration into the main branch.

### Common Git Commands

```bash
git status
git add .
git commit -m "Describe your changes"
git push origin capstone-planning
```

Repository:

https://github.com/tuyetnguyenfl/mshotel

Development branch:

https://github.com/tuyetnguyenfl/mshotel/tree/capstone-planning

## 9. Deployment

### Production Application

BeyondMe is deployed on Render:

https://mshotel-1.onrender.com

### Render Configuration

- **Service:** Render Web Service
- **Branch:** `capstone-planning`
- **Build command:** `npm ci`
- **Start command:** `npm start`
- **Environment:** `NODE_ENV=production`

Required environment variables must be configured securely in the Render dashboard.

### Persistent Image Storage

Cloudinary is used to store uploaded Journal images so that image files do not depend on the temporary filesystem of the Render instance.

### Deployment Verification

The following core features have been verified on the deployed application:

- Homepage loading.
- Journal management.
- Administrator authentication and sessions.
- MongoDB Atlas persistence.
- Cloudinary image uploads and display.

Live streaming and real-time community features still require further production validation.

## 10. Development Progress

### Completed

- [x] BeyondMe homepage.
- [x] Journal categories.
- [x] Journal post creation and editing.
- [x] Publishing and unpublishing posts.
- [x] Post deletion.
- [x] MongoDB Atlas integration.
- [x] Administrator authentication and session management.
- [x] Cloudinary image upload integration.
- [x] Render deployment.
- [x] LiveKit provider selection and prototype testing.
- [x] LiveKit token generation and session-management testing.
- [x] Socket.IO server connection testing.
- [x] Project documentation.

### In Progress

- [ ] Complete public livestream viewing.
- [ ] Implement live comments.
- [ ] Implement real-time session updates and notifications.
- [ ] Complete production livestream testing.
- [ ] Complete security validation for community and streaming features.
- [ ] Complete Google Cloud Platform deployment work.

## 11. Project Documentation

Additional project documentation:

- [INDIA — Project Planning and Scope](docs/india.md)
- [JULIETT — LiveKit Testing and Runbook](docs/juliett.md)
- [KILO — Final Delivery and Deployment Documentation](docs/kilo.md)

### GitHub Issues

Project tasks and development progress are tracked through GitHub Issues:

https://github.com/tuyetnguyenfl/mshotel/issues

## 12. Project Goal

BeyondMe aims to become a personal space where people can share experiences, explore ideas, connect through stories, and participate in a live community.

The project is developed with a focus on personal expression, continuous learning, practical full-stack development, and future community interaction.

**Be myself. Compete with yesterday's me. Grow every day.**
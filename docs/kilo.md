# KILO - BeyondMe Final Delivery + Handoff

**Project:** BeyondMe  
**Repository:** https://github.com/tuyetnguyenfl/mshotel  
**Development branch:** `capstone-planning`  
**Latest verified commit:** `de7f6b3`  
**Target release tag:** `v1.0-capstone`  
**Status:** Deployed to Render — Core website, Journal management, persistent Cloudinary image uploads, and LiveKit broadcasting prototype verified locally and in production.

---

## 1. Project Overview

BeyondMe is a personal website and developing interactive community platform. It provides a space to present personal identity, share experiences, publish journal content, and develop future community features.

The project also preserves the original HOTEL online shop within the same repository.

**Project objectives:**
- Present a personal website and digital identity.
- Publish travel, cooking, and personal reflection content.
- Provide administrator-controlled journal management.
- Store application data in MongoDB Atlas.
- Explore secure live broadcasting and future community participation.

**Project repository:**  
https://github.com/tuyetnguyenfl/mshotel

**Development branch:** `capstone-planning`

**Project proposal:** [INDIA](india.md)  
**Product demonstration:** [JULIETT](juliett.md)

---

## 2. Final Delivery Status

### Implemented and tested locally

- BeyondMe homepage and navigation.
- Journal categories: Travel, Cooking, and Reflections.
- Administrator authentication and sessions.
- Create, edit, publish, unpublish, and delete journal posts.
- Image upload and preview using Multer and Cloudinary.
- MongoDB Atlas persistence.
- LiveKit publisher and viewer token generation.
- Browser camera and microphone access.
- LiveKit publisher and viewer connections.
- Multiple viewers in a shared test room.
- Secure live-session creation and termination.
- Session expiration and reconciliation.
- Automatic session reconciliation.
- Administrator-protected session-management routes.
- Socket.IO server initialization and connection test.
- Improved camera and microphone permission error handling.
- Successful broadcast start and stop testing.
- Viewer video and audio testing using a second browser.

### Verified on Render

- BeyondMe homepage and navigation.
- Journal management.
- Administrator authentication and sessions.
- MongoDB Atlas integration.
- Cloudinary image uploads and persistent image storage.
- LiveKit broadcasting with camera and microphone access.
- Clear error handling when camera and microphone permissions are blocked.
- Viewer connection from a second browser.
- Successful viewer video and audio reception.
- Successful broadcast termination.

**Production URL:** https://mshotel-1.onrender.com

### Incomplete or not yet production-verified

- Public live viewing without administrator authentication.
- Live comments and community interaction.
- Real-time live-session update notifications.
- Production livestream integration into the main website.
- Mobile network access validation.
- Comprehensive production livestream security and access-permission validation.
- GCP production deployment and release workflow.

Socket.IO is initialized and its connection has been tested. This does not mean that live comments or session notifications are implemented.

The LiveKit technical broadcasting prototype has been tested on Render, but this does not establish that a complete public livestreaming and community system is finished.

---

## 3. What Changed After JULIETT?

JULIETT documented the initial LiveKit prototype and identified secure session management as unfinished.

Subsequent development added:
- Session creation and tracking.
- Publisher and viewer session roles.
- Manual session termination.
- Unexpected disconnection handling.
- Session expiration.
- Automatic and manual reconciliation.
- Administrator protection for session-management operations.
- Ownership filtering for sessions created by the authenticated administrator.

These improvements were tested locally.

Socket.IO was subsequently installed and initialized. A browser connection test succeeded, but the community features were not completed.

Additional LiveKit work included:
- Improved browser camera and microphone permission error handling.
- Clear feedback when users deny camera or microphone access.
- Successful camera and microphone initialization.
- Publisher and viewer connection testing.
- Video and audio verification between two browser windows.
- Broadcast stopping and cleanup verification.
- Rebuilding the browser bundle with esbuild.
- Deploying the updated bundle to Render.

The latest permission-handling changes were committed and pushed:

`de7f6b3 Improve LiveKit broadcast permission handling`

The project scope was adjusted to prioritize final delivery and documentation rather than continuing unfinished Socket.IO functionality.

---

## 4. System Architecture

### Application architecture

`Browser → Express API → MongoDB Atlas`

The application also uses LiveKit for the separate video-broadcasting prototype and Socket.IO for the initial real-time connection infrastructure.

### Technology stack

| Component | Technology |
|---|---|
| Runtime | Node.js |
| Backend | Express.js |
| Frontend | HTML, CSS, JavaScript |
| Database | MongoDB Atlas |
| Authentication | bcrypt and express-session |
| Session storage | connect-mongo |
| Image uploads | Multer and Cloudinary |
| Video infrastructure | LiveKit |
| Real-time connection infrastructure | Socket.IO |
| Frontend bundling | esbuild |
| Process/development tooling | Node.js watch mode |

### Important source files

| File | Responsibility |
|---|---|
| `server/app.js` | Main application, API routes, authentication, uploads, LiveKit, Socket.IO |
| `server/mongo.js` | MongoDB connection |
| `public/index.html` | BeyondMe homepage |
| `public/blog.html` | Journal |
| `public/admin.html` | Administrator dashboard |
| `public/livekit-test.html` | LiveKit technical test |
| `public/js/livekit-test.js` | LiveKit browser logic |
| `public/js/livekit-test.bundle.js` | Bundled LiveKit browser script |
| `public/hotel.html` | Original HOTEL shop |

---

## 5. Local Setup

### Requirements

- Node.js compatible with the project (development was tested with Node.js 22).
- npm.
- Git.
- MongoDB Atlas account and database access.
- LiveKit credentials for livestream testing.

### Installation

Clone the repository and enter its directory:

```bash
git clone https://github.com/tuyetnguyenfl/mshotel.git
cd mshotel
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the repository root and configure the required environment variables.

### Environment variables

Never publish actual secret values in this document or commit them to Git.

| Variable | Purpose |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `SESSION_SECRET` | Session security |
| `ADMIN_USERNAME` | Administrator username |
| `ADMIN_PASSWORD_HASH` | Hashed administrator password |
| `LIVEKIT_URL` | LiveKit server URL |
| `LIVEKIT_API_KEY` | LiveKit API key |
| `LIVEKIT_API_SECRET` | LiveKit API secret |
| `PORT` | Application port; defaults to 3000 |
| `NODE_ENV` | Runtime environment |
| `CLIENT_URL` | Socket.IO allowed client origin |

### Start the application

Development:

```bash
npm run dev
```

Normal startup:

```bash
npm start
```

Build the LiveKit browser bundle:

```bash
npm run build:livekit
```

Local application URLs:

- Homepage: http://localhost:3000/
- Journal: http://localhost:3000/blog.html
- Administrator dashboard: http://localhost:3000/admin.html
- LiveKit test: http://localhost:3000/livekit-test.html
- Original HOTEL shop: http://localhost:3000/shop

**Important:** Edit `public/js/livekit-test.js`, not the generated bundle. Run `npm run build:livekit` after changing the source file.

---

## 6. Database and Data

The application connects to MongoDB Atlas.

**Database:** `mshotel`

The application uses MongoDB for persistent application data and administrator session storage.

Important data includes:
- Journal content.
- Administrator session information.
- Live-session records.

The Express session store uses MongoDB. Session expiration is configured in the application.

### Uploaded images

Images are uploaded using Multer and stored in Cloudinary:

`beyondme/journal/`

Multer validates uploaded image types and enforces a 5 MB upload limit. Cloudinary generates and manages the stored image files.

The resulting Cloudinary image URLs are saved with journal posts in MongoDB Atlas.

**Production storage:** Cloudinary provides persistent image storage independently of the Render application server's local filesystem. This prevents uploaded images from being lost when the application restarts or is redeployed.

**Environment configuration:** The following environment variables must be configured in the production hosting environment:

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

---

## 7. Deployment Status

### Existing deployment information

**Current BeyondMe Render URL:**  
https://mshotel-1.onrender.com

- Status: Live.
- BeyondMe homepage, Journal management, administrator sessions, Cloudinary image uploads, and LiveKit broadcasting prototype verified.

**Previous HOTEL Render URL:**  
https://mshotel-6c9n.onrender.com

- Status: Original HOTEL application deployment.

**Legacy production URL:**  
https://tuyet.barrycumbie.com

- Status: Not currently verified; previously returned a connection timeout.

**Previous server IP:** `32.68.12.166`

- Status: Server access was available, but current deployment and GCP project ownership have not been confirmed.

### Existing GitHub Actions workflow

File:

`.github/workflows/deploy-gcp-on-push.yml`

The workflow:
- Runs on pushes to `main` or manual dispatch.
- Uses SSH credentials stored in GitHub Secrets.
- Connects to a remote server.
- Runs `git pull` and `npm ci`.
- Uses PM2 to restart the application.

**Known deployment mismatch:**

The existing workflow attempts to start `server.js`, while the current application entry point is `server/app.js`.

The workflow also does not explicitly identify the branch pulled by the remote server.

Therefore, this workflow must be reviewed and updated before it is used for the current BeyondMe application.

### Current deployment conclusion

The current BeyondMe application is deployed and verified on Render.

Verified production components include:

- BeyondMe homepage and navigation.
- Journal management.
- Administrator authentication and sessions.
- Cloudinary image uploads and persistent image storage.
- MongoDB Atlas integration.
- LiveKit browser broadcasting and viewer prototype.

**Current application URL:** https://mshotel-1.onrender.com

The planned GCP production release remains a separate future deployment pathway:

`DEV tested → reviewed → team release decision → MAIN → GitHub Actions → GCP production → verification → release tag`

The GCP release must not be considered complete until each stage has been executed and supported by evidence.

**Deployment distinction:** Render is the currently verified hosting environment. GCP production deployment and its release workflow remain pending.

---

## 8. Important Project Decisions

- Retain the existing `mshotel` repository and original HOTEL shop.
- Develop BeyondMe within the existing repository.
- Use MongoDB Atlas for persistent application data.
- Use LiveKit for the livestream technical prototype.
- Require administrator authentication for current publishing and session-management operations.
- Defer public viewer access and community interaction until their security and implementation requirements are satisfied.
- Prioritize final documentation and handoff rather than completing the unfinished Socket.IO features.
- Preserve existing development changes until they are reviewed.

---

## 9. Local Testing and Verification

**Verification date:** December 1, 2026

The following checks were performed locally:

| Component | Result | Notes |
|---|---|---|
| BeyondMe homepage | Passed | Main page loaded |
| Journal | Passed | Blog page loaded |
| Admin page | Passed | Login page displayed; login workflow not retested in this check |
| HOTEL shop | Passed | `/shop` loaded |
| LiveKit test page | Passed | Broadcaster and viewer controls displayed |
| Socket.IO connection | Passed | Browser successfully connected to the Socket.IO server using the client library loaded manually in the browser |
| Server JavaScript syntax | Passed | `node --check server/app.js` |
| Frontend JavaScript syntax | Passed | `node --check public/js/livekit-test.js` |
| Dependencies | Passed | `npm ls --depth=0` showed installed dependencies |
| LiveKit permission denied | Passed | Clear error displayed when camera/microphone access was blocked |
| LiveKit camera and microphone | Passed | Broadcasting started when permissions were allowed |
| LiveKit viewer | Passed | Second browser received video and audio |
| LiveKit stop broadcast | Passed | Broadcasting stopped successfully |

### Testing Limitations

- Socket.IO connection was verified, but live comments and session notifications are not implemented.
- Loading the Socket.IO client manually in the browser was a connection test, not proof of automatic client integration into the application.
- Admin page loading does not independently verify all administrator operations.
- Local testing does not establish production deployment readiness.
- LiveKit broadcasting and session-management behavior were tested locally, including the permission-handling improvements documented in this handoff.

### Production Verification — Render

**Verification date:** December 1, 2026

The following production checks were completed on Render:

| Component | Result | Notes |
|---|---|---|
| BeyondMe homepage | Passed | Production homepage loaded |
| Journal management | Passed | Production application accessible |
| Administrator sessions | Passed | Session persistence verified |
| Image upload | Passed | Cloudinary upload succeeded |
| Image display | Passed | Uploaded image displayed successfully |
| Persistent image storage | Passed | Image appeared in Cloudinary Media Library |
| MongoDB Atlas | Passed | Production application connected successfully |
| LiveKit permission denied | Passed | Clear camera/microphone permission error displayed |
| LiveKit publisher | Passed | Admin successfully started broadcasting |
| LiveKit viewer | Passed | Second browser joined the broadcast |
| LiveKit video | Passed | Viewer received live video |
| LiveKit audio | Passed | Viewer received live audio |
| LiveKit stop broadcast | Passed | Admin successfully stopped broadcasting |

**Production URL:** https://mshotel-1.onrender.com

The LiveKit permission-handling update was built locally, committed, pushed, and deployed to Render.

**Related Git commit:** `de7f6b3`

These checks verify the current Render deployment. They do not establish completion of the separate GCP production release or a complete public livestreaming platform.

---

## 10. Known Issues and Limitations

1. GCP production deployment has not been completed or verified.
2. The old deployment workflow uses an outdated startup command.
3. Public livestream viewing without administrator authentication is not implemented.
4. Live comments and real-time session notifications are not implemented.
5. Mobile network broadcasting has not been fully validated.
6. Comprehensive production livestream security and access permissions require further validation.
7. GCP project ownership and production deployment configuration require confirmation.
8. Audience feedback and resulting changes need to be documented if available.
9. Individual reports have not yet been located in the `docs` folder.
10. Existing journal images stored before the Cloudinary migration have not been confirmed as migrated.

---

## 11. Ownership and Resource Lifecycle

The project owner intends to retain BeyondMe and its resources under personal control after the course.

| Resource | Current ownership/access | Lifecycle plan |
|---|---|---|
| GitHub repository | Personal repository | Keep |
| MongoDB Atlas | Personal account | Keep |
| LiveKit | Personal account | Keep |
| Render | Personal account | Keep; review old HOTEL deployment |
| Course subdomain | Instructor-provided | Temporary; migrate when necessary |
| GCP server | Access available; project ownership unconfirmed | Confirm ownership and transfer or migrate |
| API keys and secrets | Configured through environment variables | Keep private; rotate when necessary |
| Demo accounts | Requires final review | Disable unsafe or unnecessary accounts |

### Long-term infrastructure

The instructor-provided course subdomain may not remain available permanently. A permanent deployment should use infrastructure and a domain controlled by the project owner.

Before the course infrastructure is retired:

- Confirm access to the GCP project and server.
- Back up the database.
- Back up uploaded images.
- Transfer or recreate necessary configuration.
- Verify domain and DNS ownership.
- Revoke credentials that are no longer needed.

---

## 12. Final Cleanup Checklist

- [ ] Review all modified source files.
- [ ] Confirm the final development branch.
- [ ] Obtain the team's release decision.
- [ ] Merge approved changes into `main`.
- [ ] Update the GitHub Actions deployment workflow.
- [ ] Verify GCP deployment.
- [ ] Verify the deployed application and important user flows.
- [ ] Create the final Git tag, proposed as `v1.0-capstone`.
- [ ] Publish the corresponding GitHub Release.
- [ ] Create a final backup/export where appropriate.
- [ ] Preserve demo video and screenshots.
- [ ] Remove unused collaborators where appropriate.
- [ ] Rotate or revoke unnecessary secrets.
- [ ] Remove unnecessary development resources.
- [ ] Disable unsafe or unnecessary demo accounts.
- [ ] Confirm ownership and lifecycle of important resources.

---

## 13. Individual Reports and Supporting Documentation

- [INDIA — Project Proposal](india.md)
- [JULIETT — Product Demonstration](juliett.md)
- [GitHub Repository](https://github.com/tuyetnguyenfl/mshotel)
- [Project Development Branch](https://github.com/tuyetnguyenfl/mshotel/tree/capstone-planning)

**Individual reports:** Not yet identified in the project documentation folder. Add links here when their locations are confirmed.

---

## 14. Next Steps for the Next Developer

A future CIS 486 student or developer taking over BeyondMe should:

1. Review INDIA to understand the original scope.
2. Review JULIETT to understand the product demonstration and testing history.
3. Review this KILO document for final delivery status.
4. Install Node.js dependencies and configure environment variables.
5. Verify MongoDB Atlas connectivity.
6. Start the application locally.
7. Test homepage, Journal, administrator login, and content management.
8. Review the LiveKit technical prototype and its security limitations.
9. Review the legacy deployment workflow before attempting deployment.
10. Maintain Cloudinary image storage and verify that its production environment variables remain configured.
11. Implement and test community interaction only after establishing the required security model.

---

## 15. Final Handoff Statement

BeyondMe has established a working personal website, Journal management system, MongoDB Atlas persistence, administrator authentication, and a LiveKit broadcasting and session-management prototype.

The LiveKit prototype has been tested locally and on Render. Camera and microphone permission denial produces a clear error message, broadcasting works when permission is granted, a second browser successfully receives video and audio, and the administrator can stop the broadcast.

The current BeyondMe application is deployed and verified on Render. Cloudinary provides persistent image storage, and production image uploads have been successfully tested.

Socket.IO connection infrastructure has been tested, but live comments and real-time session notifications remain unfinished.

The separate GCP production deployment and release workflow remain pending. The existing deployment workflow requires review before use.

This handoff preserves the project's working foundation, documents its actual limitations, clarifies resource ownership, and provides a practical path for future development.

**← Previous milestone:** [JULIETT](juliett.md)

**Take It With You:** https://barrycumbie.com/assets/capstone/index.html#howto/take-it-with-you.md

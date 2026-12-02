# INDIA — Product Proposal & Project Plan

## 1. Project Overview

**Project Name:** BeyondMe

**Project Type:** Personal Brand Website and Interactive Community Platform

**Repository:** [mshotel](https://github.com/tuyetnguyenfl/mshotel)

**Current Development Branch:** `capstone-planning`

**Project Status:** Active Development — Core Website, Journal Management, Render Deployment, and LiveKit Broadcasting Prototype Implemented and Tested

**Initial Release:** Release 1.0

### Product Vision and User Story

BeyondMe is a personal digital home that brings my identity, interests, hobbies, journal, and live interactions together in one accessible online destination.

As a personal content creator, I want to build BeyondMe as my own digital home where visitors can discover my identity, explore my interests, read my journal, and eventually watch live broadcasts and participate in real-time conversations. This allows me to bring my personal content and community together in one platform while maintaining control over my digital identity and future growth.

### Problem Statement

Articles, hobbies, live interactions, and personal information are frequently distributed across different platforms. Visitors may find it difficult to discover a person's interests and experiences in one place.

BeyondMe addresses this problem by creating a single, adaptable website that combines personal identity, content publishing, hobbies, and interactive community features.

### Value Proposition

Visitors can discover my personal identity, read journal entries, explore my interests, and access live content through one website.

The platform gives me more control over my content, community, broadcasts, and digital identity. Its modular architecture also provides a foundation for future features without requiring the entire application to be rebuilt.

---

## 2. Target Users

### Primary User: Website Owner and Creator

The creator manages the website, maintains personal information, publishes journal articles, organizes hobbies and personal content, and manages live broadcasts.

The creator is the only person authorized to publish video and manage administrative functions.

### Secondary Users: Visitors and Community Members

Visitors can browse public website content, explore personal interests, and read published journal entries.

The intended initial live-streaming experience supports public viewing without requiring an account. Visitors may eventually participate in live conversations, subject to moderation rules.

Future versions may require visitors to sign in or receive explicit approval before viewing selected broadcasts.

### User Needs

- Learn about the creator's identity, background, and interests.
- Navigate the website easily.
- Read journal posts and explore hobbies.
- Access the website on desktop and mobile devices.
- Watch live broadcasts directly through the website.
- Participate in real-time conversations during broadcasts.
- Receive clear feedback when content or a live stream is unavailable.
- Access private streams only when authorized, if restricted viewing is introduced in the future.

---

## 3. User Stories

### Personal Identity and Navigation

- As a visitor, I want to learn about the creator so that I can understand their background and interests.
- As a visitor, I want clearly organized website sections so that I can find relevant information easily.
- As a visitor, I want a responsive interface so that I can use the website on desktop and mobile devices.

### Blog and Hobbies

- As the creator, I want to create, edit, publish, and delete journal content so that I can maintain my website.
- As the creator, I want to organize content into categories so that visitors can navigate it easily.
- As a visitor, I want to browse journal posts so that I can learn from the creator's experiences and ideas.
- As a visitor, I want to explore hobby categories so that I can discover the creator's interests.

### Live Broadcasting

- As the creator, I want to use my browser's camera and microphone to broadcast directly from the website.
- As the creator, I want to preview my camera and microphone before going live.
- As the creator, I want to start and end broadcasts securely.
- As the creator, I want to moderate comments so that the community remains respectful.
- As a visitor, I want to watch public broadcasts without installing another application.
- As a visitor, I want to know whether a broadcast is live, offline, or ended.
- As a visitor, I want to post comments and see new comments without refreshing the page.

### Future Account-Based Access

- As a visitor, I want to register and sign in if an upcoming feature requires an account.
- As an authenticated visitor, I want to access restricted streams only when I have permission.
- As the creator, I want to choose whether a broadcast is public or restricted.
- As the creator, I want to approve specific viewers for private broadcasts.
- As the system owner, I want the backend to enforce access rules so that users cannot bypass restrictions by accessing a video provider directly.

These account-related stories describe future functionality and are not all required for the initial public-viewing experience.

---

## 4. Product Scope

The project is being developed incrementally. The personal website, journal-management system, deployment, and initial LiveKit broadcasting prototype establish the foundation for the remaining Release 1.0 work.

### 4.1 Implemented Features

The following features have been implemented and tested locally and/or through the deployed application.

#### Capability A: Personal Identity Website

- Personal-brand homepage.
- Nature-inspired visual design and consistent blue and green brand identity.
- Personal introduction and interest sections.
- Website navigation and responsive page layout.
- Dedicated journal page.
- Public website deployment through Render.

#### Capability B: Journal and Content Management

- Journal listing page.
- Content categories, including Travel, Cooking, and Reflections.
- Journal post creation and editing through the admin dashboard.
- Publishing and unpublishing posts.
- Deleting posts.
- Image upload and image preview.
- Image handling through Multer and Cloudinary storage.
- Persistent journal content stored in MongoDB Atlas.
- Public API endpoints for retrieving published posts.
- Administrative access protected by login and session management.

#### Capability C: Backend Foundation

- Node.js and Express backend.
- MongoDB Atlas connection using the MongoDB Node.js Driver.
- Environment-based configuration.
- Admin authentication using password hashing.
- Server-side session management with MongoDB-backed session storage.
- Static frontend delivery and JSON API communication.
- Protected administrative API routes.

#### Capability D: LiveKit Broadcasting Prototype

- LiveKit Cloud selected as the live-video provider.
- LiveKit client and server SDK integration.
- Backend endpoint for generating short-lived publisher and viewer tokens.
- Publisher and viewer roles supported by the token-generation endpoint.
- Browser camera and microphone permission handling.
- Browser-based broadcasting prototype.
- Viewer connection prototype.
- Successful browser testing with a separate viewer connection receiving the broadcast.
- Improved feedback when camera or microphone permissions are denied.
- Initial LiveKit workflow tested locally and on the deployed Render application.

The LiveKit prototype validates the core provider workflow. It does not mean that the complete public live-community experience, session lifecycle, comments, moderation, or production security validation is finished.

### 4.2 Remaining Release 1.0 Work

The following capabilities remain planned, under development, or require additional validation.

#### My Live Community

- Complete validation and documentation of the selected LiveKit Cloud integration.
- Complete production testing of browser-based camera and microphone broadcasting.
- Complete validation of creator-only broadcasting and viewer authorization.
- Complete integration and testing of the public live-viewing experience.
- Complete live, offline, and ended broadcast-state handling.
- Implement real-time comments using Socket.IO.
- Implement persistent comment history using MongoDB.
- Implement basic comment moderation.
- Complete live-session lifecycle and access-policy validation.
- Test connection failures and recovery behavior.

#### Quality and Release Preparation

- Complete testing of all core user workflows.
- Review security and access control.
- Improve error handling and user feedback.
- Verify desktop and mobile layouts.
- Review deployment configuration and provider usage limits.
- Complete project documentation and final demonstration.

### 4.3 Out of Scope for Release 1.0

The following features are planned for possible future releases:

- Public account registration and sign-in.
- Private and members-only broadcasts.
- Paid memberships and subscriptions.
- Donations and payment processing.
- Multi-creator broadcasting.
- Advanced video editing.
- Guaranteed recording and replay.
- Native mobile applications.
- Advanced recommendation algorithms.
- Large-scale custom streaming infrastructure.

The first release will establish the core product and technical foundation before these features are introduced.

---

## 5. Competitive Landscape

| Alternative | Strength | Opportunity for BeyondMe |
|---|---|---|
| Website builders such as Wix | Convenient website creation and templates | Build a customized full-stack application |
| Publishing platforms such as Substack | Writing and publishing tools | Combine personal identity, hobbies, and live interaction |
| Streaming platforms such as YouTube Live | Established live-video features | Provide a more integrated personal website experience |
| Multiple separate social accounts | Familiar platforms and existing audiences | Bring personal content and community interaction together |

The goal is not to reproduce every feature of these services. It is to build a focused personal website that demonstrates a connected user experience and practical full-stack engineering.

---

## 6. Technical Architecture

### 6.1 Current Technology Stack

The implemented application currently uses:

- **Frontend:** HTML, CSS, and JavaScript.
- **Backend:** Node.js and Express.
- **Database:** MongoDB Atlas using the MongoDB Node.js Driver.
- **Authentication:** Password hashing with bcrypt and server-side session management.
- **Session Storage:** MongoDB-backed sessions using connect-mongo.
- **Image Upload:** Multer for handling uploaded journal images.
- **Image Storage:** Cloudinary.
- **Live Video:** LiveKit Cloud.
- **Live Video Client:** LiveKit Client SDK.
- **Live Video Server:** LiveKit Server SDK.
- **Environment Configuration:** dotenv and environment variables.
- **Version Control and Planning:** GitHub repository, issues, milestones, and branches.
- **Deployment:** Render.

### 6.2 Selected Live-Streaming Technology

LiveKit Cloud was selected as the live-video provider for BeyondMe Release 1.0 after evaluating LiveKit Cloud and Cloudflare Stream.

#### Provider Evaluation

The comparison focused on pricing, technical capabilities, integration requirements, and suitability for the project's expected development and usage.

| Evaluation area | LiveKit Cloud | Cloudflare Stream |
|---|---|---|
| Pricing approach | Plan-based pricing with included usage allowances and additional usage subject to plan limits | Usage-based pricing for live-video delivery |
| Pricing reviewed during development | Build plan: $0/month, 5,000 WebRTC participant minutes, 50 GB downstream transfer, and up to 100 concurrent participants. Ship plan: $50/month, with 150,000 minutes and 250 GB included | Approximately $1 per 1,000 delivered viewer-minutes, based on the pricing information reviewed |
| Browser integration | JavaScript Client SDK for browser-based publishing and viewing | Managed live-video ingestion and delivery capabilities |
| Real-time interaction | Room-based publisher and viewer connections using WebRTC | Focuses on managed live-video delivery |
| Application integration | Token-based access, room management, and separate participant permissions | Managed video workflows and delivery |
| Project suitability | Strong fit for interactive broadcasting and future viewer participation | A possible alternative for a simpler managed live-video delivery experience |

**Usage and pricing note:** The listed prices and usage allowances reflect information reviewed during project development and are not a guarantee of current pricing. Usage beyond included allowances may require a paid plan or incur additional charges, depending on LiveKit's current pricing and terms. Verify current pricing and limits before deployment.


#### LiveKit Environment Configuration

The Express backend uses the following environment variables to connect securely to LiveKit Cloud:

- `LIVEKIT_URL`: LiveKit server endpoint.
- `LIVEKIT_API_KEY`: API key for backend authentication.
- `LIVEKIT_API_SECRET`: API secret used for generating short-lived access tokens.

These values are stored as environment variables and must not be committed to the Git repository. The backend uses them to generate separate publisher and viewer tokens according to the requested role.

#### Final Decision: LiveKit Cloud

LiveKit Cloud was selected because it offered the best overall balance of cost, technical capability, and flexibility for BeyondMe.

The main reasons were:

- **Cost and value:** Its included usage allowance provided useful capacity for development, testing, and the project's expected initial usage.
- **Technical flexibility:** Its room-based WebRTC architecture supports separate publisher and viewer connections.
- **Browser integration:** The LiveKit Client SDK supports direct camera and microphone broadcasting through the website.
- **Access control:** Backend-issued, short-lived tokens allow the application to distinguish publisher and viewer roles.
- **Future expansion:** Its architecture provides a foundation for additional viewers and interactive community features.

Cloudflare Stream was considered a viable alternative, particularly for managed live-video delivery. However, LiveKit was a better overall match for the project's intended interactive broadcasting experience.

The comparison was based on project requirements and provider pricing information reviewed during development. Actual costs may change according to provider plans, usage, and future requirements.

#### Current LiveKit Implementation

The streaming implementation uses:

- **Live Video:** LiveKit Cloud with WebRTC-based media publishing and viewing.
- **Media Distribution:** LiveKit's managed real-time media infrastructure.
- **Browser Integration:** LiveKit Client SDK.
- **Streaming Authorization:** Backend-issued, short-lived publisher and viewer credentials.
- **Backend Integration:** LiveKit Server SDK.
- **Real-Time Comments:** Socket.IO is planned for a separate community-comment feature.
- **Future Authentication:** Additional server-side authentication and authorization when visitor account features are introduced.

The backend includes the `/api/admin/livekit/test-token` endpoint. It is protected by administrator authentication and accepts the `publisher` and `viewer` roles. The current testing configuration uses a dedicated test room and short-lived credentials.

Publisher and viewer connections have been tested through the browser. Further production validation of public access, session management, and security remains necessary.

### 6.3 Current Application Architecture

The implemented website follows this general flow:

1. The browser loads the static frontend from the Express application.
2. The frontend uses `fetch()` to communicate with the Express API.
3. Express validates requests and reads or writes persistent data in MongoDB Atlas.
4. The admin dashboard communicates with protected administrative API endpoints.
5. The backend verifies the administrator's session before allowing authorized content-management operations.
6. Uploaded images are handled by the backend and stored through Cloudinary.
7. The application uses environment variables for service configuration and sensitive settings.
8. The deployed application is served through Render.

### 6.4 Implemented LiveKit Prototype and Remaining Architecture

The LiveKit integration has been implemented and tested as a browser-based broadcasting and viewing prototype.

The implemented workflow is:

1. The creator signs in through the administrator interface.
2. The creator requests a publisher token from the protected backend endpoint.
3. The backend verifies administrator authorization.
4. The backend generates a short-lived LiveKit token for the requested role.
5. The creator's browser requests camera and microphone access.
6. The browser connects to the LiveKit room and publishes audio and video.
7. A separate viewer browser requests viewer credentials and connects to the room.
8. The viewer receives the published media through LiveKit.

The prototype has demonstrated that the publisher and viewer can connect and exchange live audio/video.

The following areas still require completion or additional validation:

- Full live-session creation and lifecycle management.
- Public viewing without administrator authentication.
- Reliable live, offline, and ended status handling.
- Complete authorization testing for publisher and viewer roles.
- Multiple public-viewer testing under realistic conditions.
- Socket.IO comment integration.
- Moderation and persistent comment history.

### 6.5 Separation of Responsibilities

**Frontend**

- Display the website and published content.
- Provide the creator's admin interface.
- Request camera and microphone access.
- Display the creator's preview and live broadcast.
- Connect to LiveKit for publishing and viewing.
- Display comments and stream status when those features are implemented.
- Show appropriate error and permission messages.
- Show sign-in or access-denied interfaces when needed.

**Express Backend**

- Manage content and administrative operations.
- Verify administrator authorization.
- Generate short-lived LiveKit credentials through the protected backend endpoint.
- Manage live-session functionality as it is completed.
- Apply viewing access policies.
- Manage authentication and authorization when accounts are introduced.
- Validate API requests.
- Protect streaming credentials and secrets.

**MongoDB Atlas**

- Store journal posts and content metadata.
- Store administrator session information.
- Support live-session metadata as the session-management implementation develops.
- Support comment history when the comment feature is implemented.
- Store user and authorization-related records if account features are introduced.

**Cloudinary**

- Store uploaded journal images.
- Provide image delivery for the website.

**LiveKit Cloud**

- Receive the creator's audio and video.
- Distribute live media to connected viewers.
- Provide the managed real-time media infrastructure used by the broadcasting prototype.

### 6.6 Live Video and Chat Are Separate Systems

LiveKit delivers the actual audio and video. Socket.IO is intended to handle real-time comments and related application events. MongoDB provides persistent application storage.

Socket.IO alone does not distribute live video.

LiveKit has been selected because its managed infrastructure supports the browser-based publisher and viewer workflow. Provider selection is complete; continued work focuses on full integration, access validation, operating costs, and production readiness.

---

## 7. Backend Design: Authentication and Access Control

### 7.1 Current Authentication

The implemented application provides administrator authentication for content management.

Current functionality includes:

- Administrator login.
- Password verification using bcrypt.
- Server-side session management.
- MongoDB-backed session storage.
- Protected administrative API routes.
- Administrator logout and session checks.

The current authentication system is intended for the website owner. It does not mean that public visitor accounts have been implemented.

### 7.2 Authentication Versus Authorization

Authentication determines who a user is. Authorization determines which actions and resources that user may access.

The backend must enforce authorization independently of the frontend interface. Hiding a button or protecting a page visually is not sufficient.

### 7.3 Intended Release 1.0 Live-Streaming Access Rules

The intended access rules are:

- Public visitors may watch public broadcasts without an account.
- Only the authorized creator may start or end a broadcast.
- Only the creator may publish video.
- Viewers cannot manage live sessions or access creator-only operations.
- Viewing credentials must be issued through an appropriate backend authorization flow.
- Streaming-provider secrets must never be exposed in frontend JavaScript.

The current LiveKit prototype supports separate publisher and viewer token roles. Full public-viewing integration and comprehensive authorization testing remain incomplete.

### 7.4 Future Access Modes

The backend should be designed to support these viewing modes:

| Access mode | Intended behavior |
|---|---|
| `public` | Anyone can watch the stream |
| `authenticated` | The viewer must sign in |
| `approved_users` | The viewer must sign in and have explicit permission |

The initial release is intended to enable public viewing. The other modes will remain future capabilities until authentication and the corresponding authorization rules are implemented and tested.

A `members_only` mode may be added later if membership functionality is developed.

### 7.5 Authorization Flow

For a public stream, the intended workflow is:

1. A visitor opens the viewing page.
2. The frontend requests viewing access from the backend.
3. The backend confirms that the session is available and publicly viewable.
4. The backend returns safe viewing information or provider-supported viewing credentials.
5. The visitor watches the stream.

The current prototype has demonstrated a viewer connection using a backend-issued viewer token. The complete public-facing access workflow still requires integration and validation.

For a restricted stream in a future release:

1. The visitor opens the viewing page.
2. The backend determines whether the stream requires authentication.
3. The visitor signs in if necessary.
4. The backend verifies the viewer's identity and permission to access that session.
5. The backend issues appropriately scoped, short-lived viewing credentials only if access is allowed.
6. Otherwise, the frontend displays a sign-in prompt or access-denied message.

The streaming provider must also enforce appropriate restrictions. A frontend login screen alone cannot protect a private stream.

### 7.6 Future Authentication Design

When public account functionality is introduced, the system will need:

- User registration and sign-in.
- Secure password handling if passwords are used.
- Server-side session management or another secure authentication mechanism.
- Appropriate cookie and session protections.
- Authorization checks on protected backend endpoints.
- A method for associating approved viewers with restricted sessions.
- Account and permission validation for moderation and other privileged operations.

These features will be implemented in a later milestone rather than being treated as complete in Release 1.0.

---

## 8. Live-Session Data Model

The application has used MongoDB to store live-session testing metadata. The full production session lifecycle and comment data model remain areas for further development.

### 8.1 Current Live-Session Testing

The LiveKit testing workflow uses:

- A dedicated test room.
- Separate publisher and viewer identities.
- Short-lived access tokens.
- Session-related metadata stored in MongoDB during testing.

The current test configuration uses the room name `beyondme-issue1-test`.

The token-generation endpoint currently issues credentials with a limited lifetime of approximately ten minutes.

This testing setup validates the basic provider connection workflow. It should not be confused with a completed production session-management system.

### 8.2 Planned Live-Session Fields

A complete live-session record may contain:

- `title`: the broadcast title.
- `status`: the broadcast state, such as `offline`, `live`, or `ended`.
- `accessMode`: the configured viewing policy.
- `creatorId`: the identity of the authorized creator.
- `providerRoomId`: the provider-specific room or session identifier.
- `createdAt`: the session creation timestamp.
- `startedAt`: the broadcast start timestamp, when applicable.
- `endedAt`: the broadcast end timestamp, when applicable.

### 8.3 Access-Mode Values

- `public`
- `authenticated`
- `approved_users`

The backend must validate access-mode values and enforce the selected policy. The stored field describes the intended policy; it does not replace server-side authorization.

Provider secrets, long-lived credentials, and publishing tokens must not be returned as ordinary public session data.

### 8.4 Planned Live Comments

Each comment should be associated with its live session and contain appropriate metadata, such as:

- Session identifier.
- Comment text.
- Creation timestamp.
- Author identifier or display name, according to the implemented identity model.

The planned public-comment design may support visitors without requiring accounts, subject to moderation and rate limiting.

Socket.IO comment delivery, persistent comment history, and creator moderation are not yet completed.

---

## 9. Security, Privacy, and Moderation

Security is part of the product's definition of done.

### 9.1 Current Security Foundation

The existing application includes:

- Environment-based configuration for sensitive settings.
- `.env` exclusion from source control.
- Password hashing for administrator authentication.
- Server-side administrator sessions.
- MongoDB-backed session storage.
- Protected administrator operations.
- File-upload size and file-type restrictions.
- Protected LiveKit token-generation endpoint.
- Short-lived publisher and viewer credentials.

These controls provide a foundation but do not, by themselves, establish that the application has completed a comprehensive production security review.

### 9.2 Creator Authorization

The intended security rules are:

- Only the authorized creator can start or end a broadcast.
- Only the creator can publish video to the channel.
- Public viewers cannot obtain creator publishing credentials.
- Content-management and administrative endpoints require appropriate authorization.

The LiveKit token endpoint currently requires administrator authentication. Further testing is needed to verify the complete creator and viewer authorization model.

### 9.3 Credential Management

- Store database credentials and provider secrets in environment variables or deployment secrets.
- Exclude `.env` files and private keys from source control.
- Never expose long-lived provider secrets in frontend JavaScript.
- Use short-lived, appropriately scoped credentials when supported by the provider.
- Avoid logging sensitive credentials.
- Review production environment configuration before release.

### 9.4 Comment Moderation

The planned moderation functionality includes:

- Validate comment content and impose reasonable length limits.
- Restrict moderation actions to authorized users.
- Allow the creator to remove inappropriate comments.
- Apply reasonable rate limits and basic spam prevention.
- Define clear community rules.
- Handle abusive behavior appropriately.

These features remain incomplete.

### 9.5 Privacy and Consent

- Request camera and microphone permissions through the browser.
- Clearly indicate when a broadcast is live and publicly accessible.
- Stop local camera and microphone tracks when the creator ends a broadcast.
- Clearly communicate whether recording is supported before implementing any recording feature.
- Avoid promising recording, replay, or privacy behavior that has not been implemented and tested.

The browser permission-denial workflow has been tested, and the application provides user feedback when camera or microphone access is denied.

### 9.6 Restricted Viewing Security

When account-based viewing is introduced:

- Enforce the configured access mode on the backend.
- Verify authentication and authorization before issuing viewing credentials.
- Use provider-supported controls to prevent unauthorized direct access.
- Do not rely on hidden pages or frontend-only checks.
- Test that unauthorized viewers cannot bypass access restrictions.

---

## 10. Definition of Done — KILO

Release 1.0 is complete when the required acceptance criteria have been satisfied.

The checkboxes below distinguish completed work from remaining requirements.

### 10.1 Website and Content

- [x] The personal-brand website and core navigation are implemented.
- [x] Visitors can explore the creator's identity and interests.
- [x] The journal page displays published content.
- [x] Journal content can be organized into categories.
- [x] The creator can create, edit, publish, unpublish, and delete journal posts through the admin dashboard.
- [x] Journal images can be uploaded and displayed.
- [x] Journal content persists in MongoDB Atlas.
- [x] The frontend and Express backend exchange JSON through working API endpoints.
- [x] Administrator login and session management are implemented.

### 10.2 Live Broadcasting

- [x] LiveKit Cloud has been selected and integrated as the live-video provider.
- [x] The backend can generate short-lived publisher and viewer tokens through a protected endpoint.
- [x] The creator can request camera and microphone permissions in the browser.
- [x] Browser-based broadcasting has been tested.
- [x] A separate viewer browser has successfully connected and received the broadcast during prototype testing.
- [x] The application provides feedback when camera or microphone permissions are denied.
- [ ] Complete production validation of broadcast start, stop, and session-ending behavior.
- [ ] Complete comprehensive testing that unauthorized visitors cannot publish.
- [ ] Complete validation of the public-viewing workflow without administrator authentication.
- [ ] Validate multiple public viewers under realistic conditions.
- [ ] Complete live, offline, and ended broadcast-state handling.
- [ ] Complete testing of unavailable streams and other connection failures.

### 10.3 Live Comments

- [ ] Viewers can submit comments during a broadcast.
- [ ] Comments appear for connected viewers without refreshing the page.
- [ ] Comments are associated with the correct live session.
- [ ] Recent comments can be retrieved from persistent storage.
- [ ] The creator can remove inappropriate comments.
- [ ] Basic input validation and rate limiting are implemented.

### 10.4 Backend and Security

- [x] Administrator-only content-management operations require authentication.
- [x] Environment variables are used for sensitive configuration.
- [x] `.env` and `node_modules` are excluded from source control.
- [x] The LiveKit token-generation endpoint requires administrator authentication.
- [x] The backend generates separate publisher and viewer credentials.
- [ ] Complete comprehensive creator-only live-broadcast authorization testing.
- [ ] Complete production validation that provider secrets are not exposed.
- [ ] Complete the full live-session access-policy implementation.
- [ ] Complete public live viewing without requiring an account.
- [x] Project documentation distinguishes implemented features from planned enhancements.

### 10.5 Quality and Deployment

- [x] The application is deployed to Render and accessible through its public URL.
- [x] Production environment variables and required service configurations have been configured.
- [x] Core website and content-management workflows have been tested.
- [x] LiveKit publisher and viewer prototype workflows have been tested locally and on Render.
- [ ] Complete testing of all Release 1.0 user flows.
- [ ] Complete desktop and mobile layout verification.
- [ ] Complete broader production security validation.
- [x] Project documentation and final demonstration evidence are available.
- [ ] Complete the final demonstration of the fully integrated public-viewing and comments experience.

Future account registration and restricted-viewing functionality will have separate acceptance criteria when that work is scheduled.

---

## 11. GitHub Milestones

The following milestones organize development into manageable stages:

1. [Personal Identity & Website Foundation](https://github.com/tuyetnguyenfl/mshotel/milestone/2)
2. [Blog & Content Management](https://github.com/tuyetnguyenfl/mshotel/milestone/3)
3. [Community & Live Streaming](https://github.com/tuyetnguyenfl/mshotel/milestone/4)
4. [User Testing & Security](https://github.com/tuyetnguyenfl/mshotel/milestone/5)
5. [Demo Ready & Release 1.0](https://github.com/tuyetnguyenfl/mshotel/milestone/6)

The first two milestones establish the website and content-management foundation. The remaining milestones focus on live community functionality, security, testing, and release preparation.

---

## 12. GitHub Issues and Implementation Order

The following issues organized the initial live-streaming implementation:

1. [Issue 1: Research and Select the Live Streaming Approach](https://github.com/tuyetnguyenfl/mshotel/issues/3)
2. [Issue 2: Implement Secure Live-Session Management](https://github.com/tuyetnguyenfl/mshotel/issues/4)
3. [Issue 3: Build Browser-Camera Broadcasting](https://github.com/tuyetnguyenfl/mshotel/issues/5)
4. [Issue 4: Build Public Live-Viewing Page](https://github.com/tuyetnguyenfl/mshotel/issues/6)

### Current Implementation Status

- The streaming provider has been selected: LiveKit Cloud.
- The initial LiveKit publisher and viewer integration has been implemented and tested.
- The browser-based camera and microphone broadcasting prototype has been tested.
- The viewer connection has been demonstrated using a separate browser.
- Full public-viewing integration, complete live-session lifecycle management, comments, moderation, and comprehensive security validation remain unfinished.

### Implementation Dependencies

Provider selection is complete. The remaining implementation work focuses on:

1. Complete live-session creation, status management, and authorization.
2. Complete the public live-viewing page and integrate the viewing experience.
3. Validate creator-only publishing and viewer permissions.
4. Implement Socket.IO comments and persistent comment history.
5. Implement moderation and additional security testing.

GitHub issues should only be closed when their acceptance criteria have been completed and verified. A working prototype is evidence of progress, but it does not automatically mean that every related issue is complete.

---

## 13. Project Risks and Open Questions

| Risk or question | Current status or planned response |
|---|---|
| Streaming-provider cost and usage limits | LiveKit Cloud selected; continue monitoring pricing and usage limits |
| Browser camera or microphone permissions | Browser permission workflow tested; continue testing error and recovery behavior |
| Multiple viewers and media delivery | Initial separate-viewer test successful; validate broader viewer scenarios |
| Unauthorized broadcasting | Protected token endpoint implemented; complete authorization testing |
| Future restricted viewing | Keep account-based access as a future capability and evaluate provider controls |
| Account security | Add secure visitor authentication and authorization when account features are scheduled |
| Comment spam and abuse | Implement validation, rate limiting, and creator moderation |
| Internet interruptions | Complete connection-state and recovery testing |
| Deployment configuration | Render deployment and service configuration completed; continue validating production settings |
| Uploaded image persistence | Cloudinary storage implemented for uploaded journal images |
| Project scope | Prioritize the minimum viable product and defer advanced features |

Remaining work focuses on production security validation, complete public-viewing integration, session lifecycle handling, comment functionality, moderation, and continued monitoring of operating costs.

---

## 14. Future Enhancements — Spring 99

After Release 1.0, possible enhancements include:

### Accounts and Access Control

- User registration and sign-in.
- Account-required live viewing.
- Private broadcasts for approved users.
- Members-only viewing if membership functionality is developed.
- Creator-managed viewer permissions.
- Additional account roles and moderation capabilities.

### Content and Community

- Scheduled live sessions and notifications.
- Optional recordings and replay, subject to provider support and appropriate consent.
- Richer visitor profiles.
- Additional content categories and improved search.
- Progressive Web App capabilities.
- Advanced moderation tools.
- Analytics for content engagement and live attendance.
- Accessibility and usability improvements.

These enhancements will be considered after the core experience is stable and the required security controls have been tested.

---

## 15. Project Management and Development Workflow

GitHub serves as the central location for source code, planning, issues, milestones, and documentation.

The development workflow includes:

1. Review the product proposal and acceptance criteria.
2. Create and prioritize GitHub issues.
3. Work on a dedicated branch for each meaningful feature or fix.
4. Commit changes using descriptive messages.
5. Test implementations before merging or pushing completed work.
6. Update documentation as architecture and features evolve.
7. Verify the deployed application against the definition of done.
8. Close issues only after their acceptance criteria have been met.

The existing `mshotel` repository has been reused for BeyondMe. Its frontend, Node.js, Express, MongoDB, and deployment setup have been extended to support the project.

The `capstone-planning` branch contains the capstone planning document and the current BeyondMe implementation work.

The planning document must describe proposed features accurately and must not claim that a feature is implemented until it has been completed and verified.

---

## 16. Project Success Criteria

The project will be considered successful when:

- Visitors can understand the creator's identity and explore personal content.
- The creator can manage journal posts and hobby content.
- The creator can broadcast from the website using the browser's camera and microphone.
- Public visitors can watch the live stream without creating an account.
- Visitors can participate in real-time comments.
- The creator can control the broadcast and moderate the conversation.
- Data persists appropriately in MongoDB Atlas.
- The backend protects creator-only operations and streaming credentials.
- The application is deployed and its core workflows are demonstrated successfully.
- The repository documents requirements, implementation, testing, and release status.
- The architecture supports future account-based and restricted viewing without requiring a complete redesign.

The website, journal-management system, Render deployment, and initial LiveKit broadcasting prototype establish a substantial foundation for BeyondMe. Remaining community features and production validation will determine completion of the full Release 1.0 scope.

**Final Objective:** Build a personal digital home that combines identity, publishing, and live community interaction in one secure, accessible, and extensible web application.
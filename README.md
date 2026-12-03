# Data Platform Project Setup

This project has been developed over time by students in the CIS 4339 course.

The current iteration is based on development done by:
* Jeremy Griffith and Edwin Charly in Spring of 2023
* Elliot Farmer Garcia, Agatha	Molski and Chris Blanco in Fall of 2022.

## Requirements

The local grading setup was tested with Node.js 24.22.3, npm, and MongoDB Community Server 7.0.16.
Start MongoDB before initializing the database. Both grading environment files are included in the repository.

| File | Variable | Purpose |
| --- | --- | --- |
| `backend/.env` | `MONGO_URL` | MongoDB connection URI and database name for the course project. |
| `backend/.env` | `ORG_ID` | MongoDB ObjectId for the organization used at initialization and default login. |
| `backend/.env` | `PORT` | Port on which the Express API listens (3000 for local grading). |
| `backend/.env` | `JWT_SECRET` | Course-only key used to sign and verify login tokens. |
| `backend/.env` | `CORS_ORIGIN` | Frontend origin allowed to call the API from a browser. |
| `backend/.env` | `SEED_EDITOR_USERNAME`, `SEED_EDITOR_PASSWORD` | Document the fixed editor demo credentials, `admin/admin`. |
| `backend/.env` | `SEED_VIEWER_USERNAME`, `SEED_VIEWER_PASSWORD` | Document the fixed viewer demo credentials, `user/user`. |
| `frontend/.env` | `VITE_ROOT_API` | API base URL embedded in the frontend at build time. |

The initializer sets the two required demo logins directly. Changing the documented seed credentials alone does not change them.

## Backend Node Application
```
cd backend
```
Follow instructions in backend README for setup and running as a local instance.

## Frontend Vue 3 Application
```
cd frontend
```
Follow instructions in frontend README for setup and running as a local instance.


## Production Frontend Build and Deployment (D2)

### Backend Setup

Make sure MongoDB is installed and running.
From the project root, open a terminal and run:

```bash
cd backend
npm install
npm run db:init
npm start
```

The backend runs at http://localhost:3000.

For local production testing, the backend .env file
should contain:

```env
CORS_ORIGIN=http://localhost:5173
```

### Frontend Configuration

The frontend .env file should contain:

```env
VITE_ROOT_API=http://localhost:3000
```

The Axios API client reads this environment variable
instead of using a hard-coded backend URL. Vite reads
this value at build time, so rebuild the frontend
whenever the API URL changes.

### Build and Serve the Frontend

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run build
npm run serve
```

The production build is generated in frontend/dist.

Open http://localhost:5173 in a browser.

The production preview port is configured to match
the backend CORS origin. The strict port setting
prevents Vite from automatically selecting another port.

Use npm run serve instead of npm run dev when
demonstrating the production build locally.

### Static Hosting

The frontend/dist directory can be deployed to a
static hosting provider such as Netlify.

For a Netlify deployment, use the following settings:

- Base directory: frontend
- Build command: npm run build
- Publish directory: dist

Set VITE_ROOT_API to the deployed backend URL before
building the frontend.

Configure CORS_ORIGIN on the backend to match the
deployed frontend origin.

The frontend/public/_redirects file contains:

```
/* /index.html 200
```

Vite copies this file into the dist directory.
This rule allows nested Vue Router pages to load
correctly when refreshed on Netlify.

The Vite path alias uses path.resolve for
cross-platform path compatibility. Import paths
must match the exact capitalization of filenames.

### Local Production Testing

The following tests were completed:

- Production build completed without import errors.
- Production preview started successfully.
- Frontend connected to the backend and MongoDB.
- Both required demo accounts (admin and user) logged in successfully.
- Editor creation options were visible.
- Viewer creation options were hidden.
- Database initialization and sample data retrieval worked.
- Dashboard retrieved database records.
- Client details page loaded after refreshing.
- No hard-coded localhost references were found in
  the searched frontend source files.
- The SPA fallback file was included in the build.

Cloud hosting and remote backend connectivity
have not yet been verified.

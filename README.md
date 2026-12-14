EventBook – Smart Event Booking & Management Platform
EventBook is a MERN-based web application for discovering events and managing event bookings. Users can browse available events, create an account, log in, book tickets, and view or cancel their bookings. The project is deployed on AWS using Docker, Nginx, and Jenkins-based CI/CD for the frontend.
Live Application
- Website: http://smarteventpallavi.duckdns.org
- Frontend repository: https://github.com/pallavibomewar/smart-event-booking-frontend
- Backend repository: https://github.com/pallavibomewar/EventManagement-Backend
The live website uses HTTP at present. Do not add passwords, JWT secrets, database credentials, private keys, or other sensitive values to this repository.

1. Project Overview
The application has three main user roles:
- User: Can explore events, view event details, book tickets, view personal bookings, and cancel eligible bookings.
- Organizer: Responsible for managing and publishing events.
- Admin: Has administrative access according to the application's role-based access rules.
The application is built as a frontend and backend that communicate through REST API endpoints. MongoDB stores application data.
2. Main Features
Authentication and access
- User registration and login.
- JWT-based authentication.
- Protected routes for authenticated users.
- Role-based access control for User, Organizer, and Admin roles.
Event management
- View the list of published events.
- View event details.
- Organizer/admin event management capabilities supported by the backend.
- Publish and unpublish event functionality.
Ticket booking
- Book tickets for an event.
- View the logged-in user's bookings.
- Cancel a booking where permitted.
- Booking and event availability are handled by the backend.
User interface
- React-based single-page application.
- Separate user area and navigation.
- Responsive web layout.
3. Technology Stack
Layer	Technologies
Frontend	React, JavaScript, Vite
Backend	Node.js, Express.js
Database	MongoDB
Authentication	JSON Web Token (JWT)
API communication	REST API, Axios
Web server / reverse proxy	Nginx
Containers	Docker
CI/CD	Jenkins
Cloud hosting	AWS EC2
Domain	DuckDNS
4. High-Level Architecture
                         Website visitors
                                |
                                v
                 http://smarteventpallavi.duckdns.org
                                |
                                v
                         AWS EC2 instance
                                |
                                v
                         Nginx (port 80)
                         /             \
                        /               \
             Frontend requests       /api requests
                    |                    |
                    v                    v
             React app in Docker    Node.js/Express API
               (Nginx container)    (Docker container)
                                         |
                                         v
                                      MongoDB
- Nginx serves the React frontend.
- Requests beginning with /api/ are reverse-proxied to the backend API on port 4000.
- The frontend calls the API using the relative base URL /api.
- The backend connects to MongoDB using a connection string supplied through environment variables.
5. Repositories and Project Structure
The project is maintained in two GitHub repositories.
Frontend
Repository: https://github.com/pallavibomewar/smart-event-booking-frontend

Important frontend areas:
src/
├── pages/          # Application pages
├── components/     # Reusable UI components
├── services/       # API configuration and requests
└── App.jsx         # Routes and protected-route configuration

Dockerfile
The frontend uses Axios for API calls. The API client uses /api as its base URL and attaches the stored JWT token to authenticated requests.
Backend
Repository: https://github.com/pallavibomewar/EventManagement-Backend

Important backend areas:
src/
├── controllers/    # Request handling
├── middleware/     # Authentication and authorization
├── models/         # MongoDB models
├── routes/         # API routes
├── services/       # Business logic
└── app.js          # Express application setup

Dockerfile
The backend provides REST APIs for authentication, events, and bookings. Exact files and names may vary as the project evolves.
6. How the Application Works
1. A visitor opens the live website.
2. Nginx serves the React application.
3. A user registers or logs in.
4. The backend validates the request and issues a JWT after successful authentication.
5. The frontend sends the token in the Authorization: Bearer <token> header for protected API requests.
6. The backend checks authentication and the user's role before allowing protected operations.
7. Event and booking data is read from or written to MongoDB.
8. The frontend displays the API response to the user.
7. Deployment on AWS EC2
The application is hosted on an AWS EC2 Ubuntu server.
Deployment summary
1. Launch and configure an EC2 instance.
2. Install and configure Docker.
3. Get the frontend and backend source code from GitHub.
4. Configure backend environment variables securely.
5. Build the backend Docker image and run the backend container.
6. Build the frontend for production and create the frontend Docker image.
7. Run the frontend container.
8. Configure Nginx to serve the frontend and proxy /api/ requests to the backend.
9. Configure the DuckDNS hostname to point to the EC2 public address.
10. Verify the website, API, login, event listing, and booking flow.
Nginx routing
The Nginx configuration serves the React single-page application and forwards API traffic to the backend:
server {
    listen 80;
    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://host.docker.internal:4000/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
The host.docker.internal hostname must be made resolvable from the frontend container in the deployment environment. The current deployment uses Docker's host-gateway mapping for this purpose.
For a production deployment, configure HTTPS with a valid TLS certificate and use a suitable server_name value for the domain.

8. Docker
Docker packages the frontend and backend into containers so that each application component can run in an isolated environment.

Typical commands used during deployment:
# Check running containers
docker ps

# View frontend logs
docker logs --tail 100 event-frontend

# View backend logs
docker logs --tail 100 event-backend

# List locally available images
docker images
Build and run commands depend on the Dockerfiles, environment configuration, and network settings in the deployment environment. Do not run replacement-container commands on the live server without checking the existing container configuration first.
9. Jenkins CI/CD
Jenkins is used to automate the frontend deployment workflow.
Frontend pipeline flow
Developer pushes code to GitHub
             |
             v
       Jenkins job starts
             |
             v
       Get latest source
             |
             v
       Build frontend
             |
             v
       Deploy updated frontend
             |
             v
       Verify application
The Jenkins job used for the frontend is named Smart-Event-Frontend.

The backend is containerized and deployed on EC2. Any backend deployment automation should be documented separately if a dedicated backend Jenkins pipeline is added.
10. Configuration and Environment Variables
The backend requires environment-specific configuration. Use a local .env file or the deployment platform's secret/environment-variable facility.

Example variable names (use your actual values privately):
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
- Never commit a real .env file.
- Keep database credentials and JWT secrets out of GitHub.
- Add .env to .gitignore.
- Use different credentials for development and production.
- Restrict database access and EC2 security-group rules to the required sources and ports.
The frontend API base URL in the deployed build is /api, allowing Nginx to route requests to the backend.
11. API Overview
The backend exposes REST API routes. The following are the booking routes implemented in the application:
Method	Endpoint	Purpose	Authentication
POST	/api/bookings/create	Create a ticket booking	Required
GET	/api/bookings/my-bookings	Get the logged-in user's bookings	Required
PATCH	/api/bookings/:bookingId/cancel	Cancel a booking	Required
Authentication and event routes are also provided by the backend. Check the current backend source code for the complete and latest endpoint list.

If Swagger is enabled in the running backend, the API documentation is available at the backend's /api-docs route.
12. Testing and Verification
After deployment, verify the following:
- [ ] The live website opens.
- [ ] Registration works.
- [ ] Login works.
- [ ] Protected pages require authentication.
- [ ] Events are displayed.
- [ ] Event details open correctly.
- [ ] A user can book an event.
- [ ] The booking appears in My Bookings.
- [ ] A user can cancel a permitted booking.
- [ ] Role-based access restrictions work.
- [ ] Frontend API requests reach the backend.
- [ ] Backend logs show no unexpected errors.
13. Challenges and Troubleshooting
Some deployment and integration issues that can occur in this type of setup include:
- Frontend route returns 404 after refresh: Configure Nginx's SPA fallback using try_files $uri $uri/ /index.html.
- Frontend cannot reach the backend: Check the /api/ reverse-proxy configuration, backend container status, and Docker host-gateway mapping.
- Protected API returns an authorization error: Confirm that the user is logged in and that the frontend sends a valid JWT in the Authorization header.
- Booking page does not load bookings: Check the booking route, authentication middleware, API response, and backend logs.
- Container does not start: Review docker logs <container-name> and verify the environment variables and image.
14. Future Improvements
- Enable HTTPS with a trusted TLS certificate.
- Add automated backend deployment through Jenkins.
- Add automated tests to the CI/CD pipeline.
- Improve monitoring, alerting, and centralized logging.
- Add pagination, search, and filters for events.
- Improve production security and backup procedures.
15. Project Outcome
EventBook has been deployed on AWS EC2 with a React frontend, Node.js/Express backend, MongoDB database, Docker containers, and Nginx reverse proxy. The frontend deployment workflow is integrated with Jenkins. The deployed application supports user authentication, event discovery, ticket booking, and viewing and cancelling bookings.
Author / Project Repositories
- Frontend: https://github.com/pallavibomewar/smart-event-booking-frontend
- Backend: https://github.com/pallavibomewar/EventManagement-Backend
- Live website: http://smarteventpallavi.duckdns.org

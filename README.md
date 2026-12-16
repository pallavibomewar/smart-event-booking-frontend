
# Smart Event Booking & Management Platform (EventBook)

## 1. Project Overview

EventBook is a MERN-based web application that allows users to register, log in, explore events, book tickets, and manage their bookings.

## 2. My Responsibility – Cloud & DevOps

My responsibility was to handle the Cloud and DevOps part of the project.

- Launched and configured an AWS EC2 Ubuntu server.
- Pulled frontend and backend code from GitHub.
- Containerized frontend and backend using Docker.
- Configured Nginx as a web server and reverse proxy.
- Configured frontend and backend API connectivity.
- Connected the DuckDNS domain to the EC2 server.
- Configured Jenkins for frontend deployment automation.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| AWS EC2 | Application hosting |
| Ubuntu | Operating system |
| Docker | Containerization |
| Nginx | Web server and reverse proxy |
| Jenkins | CI/CD |
| GitHub | Source code management |
| MongoDB | Database |
| DuckDNS | Domain mapping |

## 4. Application Architecture

```text
             User
               |
               v
         DuckDNS Domain
               |
               v
            AWS EC2
               |
               v
             Nginx
               |
          +----+----+
          |         |
          v         v
       Frontend   Backend
       Container  Container
                     |
                     v
                  MongoDB
```

## 5. Docker Configuration

Created separate Docker containers for frontend and backend.

- Frontend container: React application
- Backend container: Node.js application
- Frontend port: 8081
- Backend port: 4000

### Useful Docker Commands

```bash
docker ps
docker images
docker logs --tail 100 event-frontend
docker logs --tail 100 event-backend
```

## 6. Nginx Configuration

Configured Nginx to serve the frontend and forward API requests to the backend.

```nginx
location / {
    try_files $uri $uri/ /index.html;
}

location /api/ {
    proxy_pass http://host.docker.internal:4000/api/;
}
```

## 7. Jenkins CI/CD Pipeline

Configured Jenkins to automate frontend deployment.

### Deployment Flow

```text
GitHub Push
     |
     v
   Jenkins
     |
     v
 Get Latest Code
     |
     v
 Build Frontend
     |
     v
 Deploy to EC2
     |
     v
 Verify Application
```

**Jenkins Job:** `Smart-Event-Frontend`

## 8. Challenges Faced

1. **Backend Container Crash:** Faced an Express route configuration error. Checked container logs and corrected the route configuration.

2. **Backend Startup Issue:** Faced issues while loading backend routes and corrected the route setup.

3. **API Connectivity Issue:** Configured Nginx reverse proxy and Docker host-gateway mapping to connect frontend with backend.

4. **Frontend Page Refresh Issue:** Fixed the 404 error by configuring `try_files` in Nginx.

## 9. Project Outcome

Successfully deployed the EventBook application on AWS EC2 using Docker and Nginx.

Configured Jenkins for frontend deployment automation.

The application supports user authentication, event listing, ticket booking, and My Bookings functionality.

## 10. GitHub Repositories

- **Frontend:** https://github.com/pallavibomewar/smart-event-booking-frontend
- **Backend:** https://github.com/pallavibomewar/EventManagement-Backend

## 11. Live Application

http://smarteventpallavi.duckdns.org

# Smart Event Booking & Management Platform

A MERN Stack-based web application that allows users to explore events, book tickets, manage their bookings, and cancel eligible reservations.

## Project Overview

The Smart Event Booking & Management Platform provides a simple and user-friendly interface for event discovery and ticket booking.

The frontend is developed using React.js and communicates with the backend through REST APIs.

## Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- Node.js
- Express.js
- MongoDB

## Features

- User Registration and Login
- Browse Available Events
- View Event Details
- Book Event Tickets
- Select Ticket Quantity
- View Booking History
- Cancel Eligible Bookings
- Display Booking Status
- Responsive User Interface
- JWT-based Authentication

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Events.jsx
│   │   ├── EventDetails.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── MyBookings.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/gajendrapise90-source/smart-event-booking-frontend.git
```

### 2. Navigate to the Frontend Folder

```bash
cd smart-event-booking-frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

```text
http://localhost:5173
```

## Backend Integration

The frontend communicates with the backend REST API.

**Backend Repository:**

https://github.com/gajendrapise90-source/smart-event-booking-backend

Make sure the backend server and MongoDB are running before using the application.

The frontend API base URL is configured in:

`src/services/api.js`

```javascript
baseURL: "http://localhost:5000/api"
```

## Booking Rules

- Users can book available event tickets.
- Ticket quantity must be between 1 and 10.
- Bookings depend on available event capacity.
- Users can view their own booking history.
- Booking cancellation is restricted within 24 hours of the event.

## Project Repositories

- **Frontend:** https://github.com/gajendrapise90-source/smart-event-booking-frontend
- **Backend:** https://github.com/gajendrapise90-source/smart-event-booking-backend

## Project Type

MERN Stack Minor Project


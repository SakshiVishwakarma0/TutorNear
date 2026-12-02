TutorNear

A hyperlocal home tutor discovery platform designed for students and tutors in small towns and tier-2/3 cities in India.

About

TutorNear aims to make finding local home tutors easier and more accessible.
Many students and parents struggle to find tutors in their own locality, while freshers and less-experienced tutors may find it difficult to connect with students through existing platforms.
TutorNear addresses this gap by connecting students with tutors based on their location, subject requirements and other relevant criteria.
The platform focuses on local, offline tutoring connections. It helps students discover tutors and contact them directly; teaching takes place offline at a mutually agreed location.

Features

1. Student and Tutor Registration

- Separate registration flows for students and tutors.
- Role-specific information collected during registration.
- Passwords securely hashed using bcrypt.

2. Authentication and Protected Routes

- JWT-based authentication.
- JWT stored in an HTTP-only cookie.
- Login and logout functionality.
- Middleware-based authentication checks.
- Role-based access checks for student and tutor dashboards.

3. Role-Based Dashboards

- Students can view tutors matching their city and subject.
- Tutors can view students looking for their subject in their city.

4. Tutor Search and Filters

- Public tutor search without requiring login.
- Search by city and subject.
- Filter tutors by maximum hourly fee and teaching experience.

5. Tutor Profile Pages

- Individual profile pages for tutors.
- Display tutor information such as qualification, teaching experience, subjects, fee and contact details.
- Review and rating display.

6. Tutor Ratings and Reviews

- Students can submit ratings and comments on tutor profiles.
- Reviews are stored in MongoDB.
- Average tutor ratings are calculated and displayed.
- Existing review checks help prevent duplicate submissions.

7. Flash Messages

- User feedback for errors such as incorrect login credentials and registration failures.

Tech Stack

Category| Technologies
Backend| Node.js, Express.js
Frontend| HTML, CSS, JavaScript
Templating| EJS
Database| MongoDB
ODM| Mongoose
Authentication| JWT, HTTP-only cookies
Password Security| bcrypt
Middleware / Feedback| Express middleware, express-session, connect-flash

Project Structure

TutorNear/
├── middleware/
│   └── isLoggedIn.js
├── models/
│   ├── Student.js
│   ├── Tutor.js
│   └── Review.js
├── routes/
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   ├── tutorRoutes.js
│   └── reviewRoutes.js
├── public/
│   ├── css/
│   └── js/
├── views/
│   ├── partials/
│   └── ... EJS templates
├── app.js
├── package.json
└── README.md

Local Development Setup

Prerequisites

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas)
- Git

1. Clone the repository

git clone https://github.com/SakshiVishwakarma0/TutorNear.git
cd TutorNear

2. Install dependencies

npm install

3. Configure environment variables

Create a ".env" file in the project root:
MONGO_URL=mongodb://127.0.0.1:27017/tutor-platform
JWT_SECRET=your_jwt_secret
SESSION_SECRET=your_session_secret
Use your own secret values. Never commit your ".env" file or expose your credentials publicly.

4. Start the application

nodemon app.js
Open the application in your browser using the configured local port.
Make sure MongoDB is running and the environment variables are configured before starting the server.
Current Project Status
Core platform development: Implemented

The main application flows have been developed, including:

- Student and tutor registration.
- Login, logout and JWT-based authentication.
- Role-based dashboards.
- Tutor search and filtering.
- Individual tutor profiles.
- Tutor ratings and reviews.

Remaining Work

- Complete backend security, validation and integration review.
- Test all major application flows and edge cases.
- Complete UI refinements and responsive testing.
- Deploy the application using Render and MongoDB Atlas.
- Implement AI-assisted tutor matching using actual tutor records, with conventional search as a fallback.
- Improve project documentation and testing.

Future Enhancement: AI-Assisted Tutor Matching

A planned enhancement is to introduce AI-assisted tutor matching.
The idea is to combine conventional database filtering with AI-assisted interpretation of student requirements and ranking of relevant tutor profiles.
The matching system will use actual tutor records from the database, while retaining normal search as a fallback.

Project Purpose

TutorNear is a B.Tech Computer Science portfolio project developed to gain practical experience in full-stack web development, RESTful routing, authentication, database design, server-side rendering and application deployment.

Built with Node.js, Express.js, EJS and MongoDB.

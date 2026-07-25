TutorNear 

A hyperlocal home tutor finding platform built for small towns and tier-2/3 cities in India.

ABOUT :-

Existing platforms like UrbanPro focus on highly qualified tutors in big cities and charge heavy fees from tutors just to connect with students. TutorNear fills 
that gap — it welcomes fresher tutors (even 10th/12th pass students looking for part-time income) and focuses on affordable, local, offline connections between 
students and tutors in the same area.
The platform is not an online teaching tool — it simply connects students and tutors in the same locality. Actual teaching happens offline, at the student's 
home or nearby. The platform's job ends once a student finds a tutor's phone number and reaches out directly.

FEATURES :-
1. Student & Tutor Registration — separate signup flows with role-specific fields (subject, fee, qualification for tutors; class/grade, subject needed for students)
2. Secure Authentication — password hashing with bcrypt, session-based login/logout
3. Role-Based Dashboards — students see tutors matching their city + subject; tutors see students looking for their subject in their city
4. Public Tutor Search — search tutors by city and subject, no login required
5. Tutor Profile Pages — full tutor details including phone number, qualification, experience, and fee
6. Flash Messages — inline, styled error feedback (wrong password, duplicate email, etc.)
7. Protected Routes — dashboard access gated behind login-check middleware

TECH STACK :-
- Backend: Node.js, Express.js
- Templating: EJS (server-side rendering)
- Database: MongoDB with Mongoose ODM
- Auth: bcrypt (password hashing), express-session, connect-flash
- Frontend: HTML, CSS, vanilla JavaScript

PRIJECT STRUCTURE :-

tutor-platform/
├── models/          # Mongoose schemas (Tutor, Student)
├── routes/          # Express route handlers
├── middleware/      # Route protection (isLoggedIn)
├── views/           # EJS templates
├── public/          # Static CSS and JS
└── app.js           # App entry point

STATUS :-

Phase 1 — Complete
Core platform loop is fully functional: register → login → dashboard matching → search → tutor profile with phone reveal.

Planned (Phase 2):
- JWT authentication upgrade
- Tutor ratings and reviews
- Advanced search filters

Planned (Phase 3):
- AI-assisted tutor matching (Anthropic API)
- Deployment (Render + MongoDB Atlas)
- Mobile-responsive UI
  
SETUP(Local Development) :-
Bash -
git clone https://github.com/SakshiVishwakarma0/TutorNear.git
cd TutorNear
npm install

Create a .env file in the root with:

Code -
SESSION_SECRET=your_secret_here
MONGO_URL=mongodb://127.0.0.1:27017/tutor-platform

Run the server:

Bash - 
nodemon app.js

Built as a portfolio project to learn full-stack development with the Node/Express/EJS/MongoDB stack.

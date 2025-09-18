A Content Management System (CMS) is built with the MERN stack (MongoDB, Express.js, React, Node.js) for creating, managing, and displaying dynamic content types. The application features admin authentication, a responsive sidebar, dynamic forms for content creation.
##**Features**

Dynamic Content Management: Create and manage various content types (e.g., blogs, contacts, projects, products, events) with customizable fields.
Admin Authentication: Secure login system with JWT to restrict access to admin users.
Responsive Design: Includes a collapsible sidebar for navigation and a footer, styled with Tailwind CSS.
Dynamic Forms: Uses react-hook-form to generate forms based on content type schemas, supporting text, textarea, email, number, date, select, checkbox, radio, and file inputs.
MongoDB Backend: Stores content and user data in MongoDB Atlas with a flexible schema.
RESTful API: Backend API for CRUD operations on content, protected by JWT authentication.

**Technologies Used**

Frontend: React, React Router, Tailwind CSS, react-hook-form, lucide-react, Axios
Backend: Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs
Database: MongoDB Atlas
Tools: Vite (frontend build), Nodemon (backend development)



**Installation**
1. Clone the Repository
git clone https://github.com/anupagaire/content_management.git
cd mern-cms

2. Set Up Backend
Navigate to the backend directory:cd backend

Install dependencies:npm install


Create a .env file in mern-cms/backend with the following:PORT=8000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/mern_cms?retryWrites=true&w=majority
JWT_SECRET=<your_jwt_secret>


Replace <username>, <password>, and <cluster> with your MongoDB Atlas credentials.
Generate a secure JWT_SECRET (e.g., using openssl rand -base64 32).



3. Set Up Frontend

Navigate to the frontend directory:cd ../frontend

Install dependencies:npm install

Start the frontend development server:npm run dev

The app will be available at http://localhost:5173.

4. Register an Admin User
Use a tool like Postman or curl to create an admin user:
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"username":"admin","password":"admin123"}'

Note: In production, secure or disable the /api/auth/register route after creating the initial admin.
Usage

Access the App:
Open http://localhost:5173/login in your browser.
Log in with the admin credentials (e.g., username: admin, password: admin123).


Create Content:
Go to /content/create, select a content type (e.g., blog, project), and fill out the form.
Supported field types: text, textarea, email, number, date, select, checkbox, radio, file.

Environment Variables

Frontend: No .env file is currently used, but you can add one for API base URL if needed.

Authentication

Register: Create an admin user via /api/auth/register (POST) with username and password.
Login: Access /login to authenticate and receive a JWT stored in localStorage.
Protected Routes: /dashboard, /content, /content/create, and /content/edit/:id require admin login.
Logout: Use the sidebar’s Logout button to clear the JWT and redirect to /login.

Contributing

Fork the repository.
Create a feature branch (git checkout -b feature/your-feature).
Commit changes (git commit -m "Add your feature").
Push to the branch (git push origin feature/your-feature).
Open a pull request.

# Pawshop Web Application

A full-stack web application for an online pet shop system, developed with **Vue + Vite** for the frontend and **Node.js + Express + PostgreSQL** for the backend. The system supports product browsing, member and admin authentication, shopping cart management, and API documentation.

## Highlights
- Product listing, product detail, and search
- Member registration and login
- Admin registration and login
- Shopping cart management
- PostgreSQL database integration
- JWT-based authentication
- Swagger API documentation

## Tech Stack
**Frontend**
- Vue.js
- Vite
- Vue Router
- Axios

**Backend**
- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv
- cors
- body-parser

**Authentication / Utilities**
- bcrypt
- JSON Web Token (JWT)
- js-cookie
- multer
- Swagger UI

## Project Structure
```text
pawshop-project/
├─ frontend/
├─ backend/
├─ assets/
│  └─ screenshots/
├─ README.md
└─ .gitignore
````

## Frontend Overview

The frontend provides the user interface for the system, including pages and components for:

* Home page
* Login and registration
* Admin login and registration
* Product pages
* Member page
* Cart pages
* Main navigation menu

The frontend sends requests to the backend API and displays the returned data to users. From the uploaded frontend files, the project includes components such as `TheHome.vue`, `TheLogin.vue`, `TheRegister.vue`, `PageProduct.vue`, `PageMember.vue`, `CartList.vue`, `ProductShow.vue`, `AdminLogin.vue`, `AdminRegister.vue`, and `MainMenu.vue`.  

## Backend Overview

The backend is built with Express and organized into routes, controllers, and a database service. It provides API endpoints for:

* **Products**: list, detail, search, filter by brand, create, update, delete
* **Members**: register, login, logout, upload profile image
* **Carts**: check cart, create cart, add item, get cart summary, get cart details
* **Admin**: register, login, logout

It also connects to PostgreSQL and serves API documentation with Swagger.

## Workflow

1. Users interact with the frontend
2. The frontend sends requests to the backend API
3. The backend processes requests through routes and controllers
4. Data is read from or written to PostgreSQL
5. JSON responses are returned to the frontend
6. The frontend displays the results to users

## My Role

* Developed both frontend and backend parts of the application
* Built features for products, members, admin, and shopping cart
* Connected the system to PostgreSQL
* Implemented authentication with JWT and bcrypt
* Developed API routes and controllers with Express
* Built the user interface with Vue and Vite

## Screenshots

### Home Page

![Home Page](assets/screenshots/screen.png)

## How to Run

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

## Notes
* This project uses environment variables for database configuration and secret keys
* `.env` files should not be uploaded to GitHub
* Use `.env.example` instead for sharing project setup guidance

## Project Status
Academic Project
Computer Science
Kasetsart University Sriracha Campus
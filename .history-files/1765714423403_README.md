# Instagram Mini Clone (MERN Stack)

This project is a mini Instagram-style application built as part of an assignment task.  
The goal of the project is to demonstrate backend logic, database relationships, authentication, and frontend integration using the MERN stack.


## 🔧 Tech Stack Used

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt
- Multer (for image upload)

**Frontend**
- React.js
- React Router
- Axios
- Bootstrap 5


## ✨ Features Implemented

### 🔐 User Authentication
- User signup with password hashing
- User login with JWT token generation
- Protected routes using authentication middleware


### 👥 Follow / Unfollow System
- Users can follow other users
- Users cannot follow themselves
- Followers and following relationships are stored in User model
- Follow and unfollow actions update both users correctly



### 🖼️ Post Creation
- Authenticated users can create posts
- Each post contains:
  - Image (uploaded using multer)
  - Caption
  - Author reference
- Uploaded images are stored on the server and served as static files


### ❤️ Likes & 💬 Comments
- Users can like and unlike posts
- Duplicate likes are prevented
- Users can add comments to posts
- Each comment stores:
  - Comment text
  - User reference
  - Timestamp


### 📰 Feed System
- Logged-in users can view a feed
- Feed displays posts only from users they follow
- Posts are sorted by latest first
- Author details are populated for display


### 🧑 Profile Page
- User profile shows:
  - User posts
  - Followers count
  - Following count
- Follow / Unfollow button is shown dynamically



### 🌐 Frontend Integration
- JWT token stored securely in localStorage
- Axios interceptor attaches token automatically
- UI updates dynamically without page refresh
- Clean and responsive design using Bootstrap


## 📁 Project Structure
instagram-clone/
│
├── backend/
│ ├── controllers/
│ ├── routes/
│ ├── models/
│ ├── middleware/
│ ├── uploads/
│ ├── server.js
│ └── app.js
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ ├── utils/
│ │ └── App.js
│
├── postman/
│ └── InstagramClone.postman_collection.json
│
└── README.md


##  How to Run the Project

### Backend Setup
```bash
cd backend
npm install
node server.js

Create a .env file in backend:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Frontend Setup
cd frontend
npm install
npm start


📬 API Testing (Postman)
A Postman collection is included in the repository

Import the JSON file into Postman to test all APIs

Set the JWT token in Authorization headers for protected routes

🎯 Purpose of This Project
This project demonstrates:

REST API design
Authentication and authorization
Database relationships
Full-stack integration
Clean code structure and real-world logic


## 📝 Additional Details
- The project was developed incrementally, starting with backend APIs tested via Postman before integrating the frontend.
- Error handling and validation have been added at both backend and frontend levels to avoid invalid actions (such as duplicate likes or unauthorized access).
- JWT-based authentication is implemented using middleware to protect sensitive routes.
- The frontend communicates with the backend using a centralized Axios configuration with request interceptors.
- Image upload functionality is implemented using Multer and stored locally on the server for simplicity.
- The codebase follows a modular structure to keep controllers, routes, and models separated for better readability and maintainability.
- This project focuses on functionality and correct logic rather than heavy UI animations, keeping the implementation clean and understandable.


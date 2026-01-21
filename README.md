# 🦸 Superhero Database – JavaScript Engineer Test

## 📌 Project Description

This project is a full-stack web application for managing a **Superhero database**.  
It allows users to perform CRUD operations on superheroes, including uploading and managing multiple images.

---

## 🧩 Features

### Superhero Management
- Create a superhero
- Edit superhero data
- Delete a superhero
- Assign and remove images during create/edit

### Viewing
- List superheroes with:
  - nickname
  - one preview image
  - pagination (5 items per page)
- View full superhero details:
  - all fields
  - all images

---

## 🛠 Tech Stack

### Frontend
- React
- Redux Toolkit
- React Hook Form
- Axios
- React Router

### Backend
- Node.js
- NestJS
- PostgreSQL
- TypeORM
- Multer (file uploads)

### Testing
- Unit tests for main backend logic

---

## 📂 Project Structure

```bash
root
├── backend
│   ├── src
│   │   ├── superhero
│   │   ├── file
│   │   └── app.module.ts
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── store
│   │   ├── api
│   │   └── types
│
└── README.md
```
## ⚙️ Environment Variables
- Backend (.env)
    - DB_HOST
    - DB_PORT
    - DB_USERNAME
    - DB_PASSWORD
    - DB_DATABASE
    - PORT
- Frontend (.env)
    - REACT_APP_SUPERHERO_API_URL


## 🚀 How to Run the Project
- 1️⃣ Run Backend
    - cd backend
    - npm install
    - npm run start:dev
- 2️⃣ Run Frontend
    - cd frontend
    - npm install
    - npm start
- 🧪 Running Tests (Backend)
    - npm run test

## Swagger
/test

## 📌 Assumptions

✅ Images are stored on the server filesystem.

✅ Database stores only image paths and metadata.

✅ Basic validation is implemented on frontend and backend.

✅ Pagination size is fixed to 5 items per page.

👤 Author

Viktor Kucher
JavaScript / Full-Stack Developer
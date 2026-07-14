<div align="center">

# 🍔 Tastivo

### A Modern Full-Stack Food Delivery Application

<p>
A responsive MERN Stack food ordering platform with authentication, cart management, order tracking, and an admin dashboard.
</p>

<p>
<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white"/>
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white"/>
<img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white"/>
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white"/>
<img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white"/>
<img src="https://img.shields.io/badge/MERN-Full%20Stack-blue?style=for-the-badge"/>
</p>

</div>

---

# 📑 Table of Contents

- 📖 About
- ✨ Features
- 🛠 Tech Stack
- 📂 Folder Structure
- 🚀 Installation
- 🔑 Environment Variables
- 📸 Screenshots
- 🌟 Future Scope
- 👨‍💻 Author

---

# 📖 About

**Tastivo** is a full-stack **Food Delivery Web Application** built using the **MERN Stack**. It allows users to browse delicious food, manage their cart, place orders, and track previous orders. An integrated Admin Panel enables efficient management of food items and customer orders.

---

# ✨ Features

## 👤 User Features

| Feature | Status |
|---------|:------:|
| 🔐 User Authentication | ✅ |
| 🍕 Browse Food Items | ✅ |
| 🗂 Category Filtering | ✅ |
| 🔍 Search Food | ✅ |
| 🛒 Shopping Cart | ✅ |
| ➕ Add / Remove Items | ✅ |
| 💰 Dynamic Cart Total | ✅ |
| 📦 Place Orders | ✅ |
| 📜 Order History | ✅ |
| 📱 Responsive Design | ✅ |

---

## 👨‍💼 Admin Features

| Feature | Status |
|---------|:------:|
| 🔐 Admin Login | ✅ |
| ➕ Add Food | ✅ |
| 🖼 Upload Images | ✅ |
| 📋 View Food List | ✅ |
| ❌ Delete Food | ✅ |

---

# 🛠 Tech Stack

| Frontend | Backend | Database | Tools |
|-----------|----------|----------|--------|
| React.js | Node.js | MongoDB | Git |
| React Router | Express.js | Mongoose | GitHub |
| Context API | REST API | | VS Code |
| Axios | JWT Authentication | | Postman |
| React Toastify | Multer | | |

---

# 📂 Folder Structure

```text
Tastivo
│
├── frontend
│   ├── assets
│   ├── components
│   ├── context
│   ├── pages
│   ├── App.jsx
│   └── main.jsx
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   └── server.js
│
├── admin
│   ├── components
│   ├── pages
│   └── App.jsx
│
└── README.md
```

---

# 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/vrutigadhiya/Tastivo.git
```

```bash
cd Tastivo
```

### Install Dependencies

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

#### Backend

```bash
cd backend
npm install
npm start
```

#### Admin

```bash
cd admin
npm install
npm run dev
```

---

# 🔑 Environment Variables

Create a **.env** file inside the backend folder.

```env
PORT=4000

MONGODB_URI="mongodb://food:food01@ac-1pwn3xn-shard-00-00.x3j8mpy.mongodb.net:27017,ac-1pwn3xn-shard-00-01.x3j8mpy.mongodb.net:27017,ac-1pwn3xn-shard-00-02.x3j8mpy.mongodb.net:27017/?ssl=true&replicaSet=atlas-86eert-shard-0&authSource=admin&appName=Cluster0"

JWT_SECRET="random#secret"

FRONTEND_URL=http://localhost:5173
```

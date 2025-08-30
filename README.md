
# 🛍️ FullStack E-Commerce App


A modern, full-stack e-commerce platform built during my internship at **CodeAlpha**. This project simulates a real-world online store with user authentication, product management, cart functionality, and order processing.


<p align="center">
  <img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWVnczljaDIxM3NkdHY0ZzY4ODFoem5ibXduZ2V0Y283YnQ2YmpvNSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/0LXjMTt8xeouQAuVBw/giphy.gif" alt="App Demo" />
</p>
<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  <img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" />
</p>




## 🚀 Features

- User authentication (JWT, OTP email verification)
- Product browsing, cart, and checkout flow
- Admin dashboard for product/user management
- Redux-based global state management
- Responsive UI with Tailwind CSS
- Secure backend with Express & MongoDB
- Error handling, validation, and performance audits

## 🧱 Project Architecture

```txt
📦 root
├── backend/
│   ├── config/           # DB connection setup
│   ├── data/             # Static product data
│   ├── middleware/       # Auth middleware
│   ├── models/           # Mongoose schemas: User, Product, Order, etc.
│   ├── routes/           # RESTful API endpoints
│   ├── server.js         # Express app entry point
│   └── seeder.js         # DB seeding script
├── frontend/
│   ├── public/           # Static assets
│   ├── src/
│   │   ├── assets/       # Images and icons
│   │   ├── components/   # Modular UI components
│   │   ├── pages/        # Page-level views
│   │   ├── redux/        # Redux slices and store
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # Vite entry point
└── README.md             # Project documentation
```


## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/riabi1/CodeAlpha_EcommerceStore.git

# Backend setup
cd backend
npm install
npm run dev

# Frontend setup
cd frontend
npm install
npm run dev
```

## 🔍 Future Enhancements
### 👤 User Accounts
- Add password reset and email verification flows

### 🧪 Testing & Quality
- Implement unit tests with Jest
- Add end-to-end testing using Cypress

### 📈 Performance & SEO
- Optimize image loading and lazy loading

## 🌐 Live View
https://code-alpha-ecommerce-store-4e7m-git-main-riabi01s-projects.vercel.app/
### 🔐 Test Credentials

- **Email**: admin@example.com  
- **Password**: 123456


## 📬 Contact

Created with care by **Mohamed Ali Riabi**  
📧 [riabi.mar@gmail.com](mailto:riabi.mar@gmail.com)  
🔗 [LinkedIn](https://www.linkedin.com/in/mohamedaliriabi/) | [Portfolio](https://flowcv.me/mohamed-ali-riabi)


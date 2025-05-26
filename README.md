# 🛍️ Project Name: Garden-Talks

**Garden-Talks** is a modern, responsive, and dynamic web application built with **React** and styled using **Tailwind CSS**.  
It is designed to allow users to **share gardening tips and experiences, discover local gardeners in their area, and create or join gardening events to grow and learn together**. Whether you're a seasoned green thumb or just getting started, Garden-Talks connects you with a vibrant community of plant lovers.

---

## 🌐 Check it out here 👉 [Garden-Talks](https://gardening-community-d1389.web.app/)

## 🚀 Features

- **Events** – Join our community to explore events and learn gardening together.
- **Share Tips** – Share your experiences that may be valuable to others.
- **Explore Gardeners** – View local gardeners along with their contact information.
- **Most Liked Tips** – Discover the most appreciated gardening tips.
- **My Tips** – Users can view and manage their own shared tips (public or private).
- **Update/Delete Tips** – Easily update or delete your tips.
- **Sign Up** – Register using email and password with validation.
- **Login/Logout** – Secure authentication including Google sign-in.
- **Protected Routing** – Restrict access to private pages unless authenticated.
- **Light/Dark Mode** – Toggle between light and dark themes.

## 🧱 Packages Used

| Tech                        | Purpose                         |
| --------------------------- | ------------------------------- |
| **React**                   | UI library                      |
| **Tailwind CSS**            | Utility-first CSS framework     |
| **DaisyUI**                 | Tailwind-based UI components    |
| **sweetalert2**             | Alert and confirmation popups   |
| **React Router**            | Client-side routing             |
| **react-simple-typewriter** | Typewriter text effect          |
| **react-tooltip**           | display floating react element  |
| **react-slideshow-image**   | Image slideshow functionality   |
| **Fetch API**               | Handling HTTP requests          |
| **Vite**                    | Fast development server/bundler |
| **Firebase**                | Authentication & deployment     |

---

## 🗂️ Project Structure

```bash
src/
├── assets/               # Static files (images, icons, etc.)
├── components/           # Reusable UI components
│   ├── Banner/
│   ├── WelcomeSection/
│   ├── Footer/
│   ├── Error/
│   ├── Navbar/
│   ├── FeatureGardeners/
│   ├── LearningHub/
│   ├── Loading/
│   ├── TopTrendingTips/
├── layouts/              # Application layout components
│   └── RootLayout.jsx
├── firebase/             # Firebase configuration
│   └── firebase.config.js
├── pages/                # Page-level route components
│   ├── Home/
│   ├── Login/
│   ├── Register/
│   ├── ExploreGardeners/
│   ├── BrowseTips/
│   ├── TipDetails/
│   └── ShareGardenTips/
├── Provider/             # Context providers and route protection
│   ├── AuthContext.jsx
│   ├── ThemeContext.jsx
│   ├── AuthProvider.jsx
│   ├── ThemeProvider.jsx
│   └── ProtectedRoute.jsx
├── routes/               # Route configuration
│   └── router.jsx
├── index.css             # Global styles
└── main.jsx              # Application entry point
```

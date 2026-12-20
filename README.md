# 🌐 Afrin Irfana's Portfolio

Welcome to my personal developer portfolio — a responsive and modern web app built using **React** and **Tailwind CSS**, designed to showcase my latest projects, resume, and journey in AI and Data Science.

🔗 **Live Site**: [https://mainport-folio.netlify.app](https://mainport-folio.netlify.app)

---

## ✨ Features

- 🌗 Light/Dark Mode Toggle  
- 💼 Projects Showcase with links and tech stacks  
- 📄 Resume Download  
- 👩‍💻 About Section  
- 🔗 External Links to GitHub and LinkedIn  
- 📱 Fully Responsive Design

---

## 🛠️ Tech Stack

- **Frontend**: React.js (with Vite)
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Deployment**: Netlify

# ⚖️ Law Mate - Legal Assistant App
AI-powered legal assistant offering legal guidance, automated document generation, lawyer recommendations, and legal quizzes — all in one platform.

🔗 Live Site: https://mylawmate.netlify.app
💻 Source Code: GitHub
🛠️ Tech Stack: React, Vite, Tailwind CSS, Python

# 📚 Library Management System
Full-stack system for managing books with admin and user dashboards, issue/return features, analytics, and a responsive UI.

🔗 Live Site: https://library27.netlify.app
💻 Source Code: GitHub
🛠️ Tech Stack: React, TypeScript, Tailwind CSS

# 🎁 MERN E-Commerce Gift Store
Surprise gift shop with product catalog, login system, and payment integration built using the MERN stack.

🔗 Live Site: https://nosurprise.netlify.app
💻 Source Code: GitHub
🛠️ Tech Stack: React, Node.js, Express.js, MongoDB

# 💄 AI Makeup Recommender (Ongoing)
Virtual beauty advisor that recommends makeup using AI/ML and OpenCV. Includes virtual try-on, beauty tips, and tutorials.

🔗 Live Site: https://ajantha-makeup.netlify.app
💻 Source Code: GitHub
🛠️ Tech Stack: React, Python, OpenCV, Machine Learning

# 💼 React Portfolio Website
An interactive portfolio featuring dark/light mode, animated project cards, resume download, and responsive layout.

🔗 Live Site: https://basic-portfolio-01.netlify.app
💻 Source Code: GitHub
🛠️ Tech Stack: React, Tailwind CSS

# 🍽️ Delicious Food Blog
A visually appealing food blog with category filters, search, and recipe cards for easy browsing and cooking inspiration.

🔗 Live Site: https://bliss-unique.netlify.app
💻 Source Code: GitHub
🛠️ Tech Stack: React, Tailwind CSS, JavaScript

# 👩‍💻 About Me – Basic Portfolio
Minimal static website introducing myself, my background, and interests. A simple starting point for personal branding.

🔗 Live Site: https://afrinirfanaa.github.io/aboutd/
💻 Source Code: GitHub
🛠️ Tech Stack: HTML, CSS

## Getting started

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` in the repository root and fill in the EmailJS
   values described below.
3. Start the development server:

   ```sh
   npm run dev
   ```

Create a production build with `npm run build`.

## Contact form (EmailJS)

The contact form sends messages through [EmailJS](https://www.emailjs.com/).
Create an EmailJS email service and template, then set these values in the root
`.env` file:

| Variable | EmailJS dashboard value |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | Service ID from **Email Services** |
| `VITE_EMAILJS_TEMPLATE_ID` | Template ID from **Email Templates** |
| `VITE_EMAILJS_PUBLIC_KEY` | Public key from **Account** |

Use the Service ID from the same EmailJS account that owns the template. The
service must be configured and active. Restart the Vite server after changing
`.env` values.

Vite exposes `VITE_` variables in the browser bundle, so only use the
EmailJS public key here; never put private keys or other secrets in these
variables. For deployment, configure the same variables in your hosting
provider's environment settings. Do not commit `.env`.

# 🎬 CineStack

> Your personal movie library and tracking companion.

CineStack is a full-stack web application that lets users discover movies, build watchlists, and track what they've watched — all in one place.

---

## ✨ Features

- **User Authentication** — Secure signup and login with bcrypt password hashing
- **Session Management** — Persistent login sessions with express-session
- **Top Movies** — Curated list of top movies fetched from the OMDB API
- **Movie Search** — Search any movie by title in real time
- **Watched List** — Mark movies as watched and track your history
- **Watch Later** — Save movies to watch later
- **Admin Panel** — Admin dashboard to manage all users (create, edit, delete, search)
- **Midnight Blue UI** — Clean, modern dark theme inspired by GitHub's design

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js v5 |
| Templating | EJS |
| Database | MongoDB + Mongoose |
| Authentication | bcrypt + express-session |
| Movie Data | OMDB API |
| Styling | Bootstrap 5 + Custom CSS |

---

## 📁 Project Structure

```
CineStack/
├── app.js                          # Main entry point
├── .env                            # Environment variables
├── config/
│   └── mongodb.js                  # DB connection & User schema
├── controllers/
│   ├── authentication.js           # Login/signup middleware
│   ├── adminController.js          # Admin operations
│   ├── omdbMovies.js               # OMDB API integration
│   ├── userController.js           # User page rendering
│   └── userHomePageController.js   # Homepage rendering
├── model/
│   └── databaseFunction.js         # DB query functions
├── routes/
│   ├── userLogin.js                # /login routes
│   ├── userSignup.js               # /signup routes
│   ├── userHomepage.js             # /homepage routes
│   ├── adminLogin.js               # /admin routes
│   └── adminDashboard.js           # /admin/dashboard routes
├── views/
│   ├── user-login.ejs
│   ├── user-signup.ejs
│   ├── user-homepage.ejs
│   ├── admin-login.ejs
│   ├── admin-dashboard.ejs
│   └── layout/
│       ├── header.ejs
│       ├── footer.ejs
│       └── other/
│           ├── user-top.ejs
│           └── admin-top.ejs
└── public/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── assets/
```

---

## ⚙️ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally or a cloud URI
- [OMDB API Key](https://www.omdbapi.com/apikey.aspx) (free)

### 1. Clone the repository
```bash
git clone https://github.com/your-username/CineStack.git
cd CineStack
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB_URL=mongodb://localhost:27017/CineStack
OMDB_API_KEY=your_omdb_api_key_here
SESSION_SECRET=your_secret_key_here
```

### 4. Run the app
```bash
npm start
```

Visit **http://localhost:3000**

---

## 👤 Default Test Account

After running the app, you can create a test user by running:
```bash
node setup.js
```

This creates:
- **Username:** `testuser`
- **Password:** `password123`

---

## 🔐 Admin Access

To create an admin account, sign up normally then update the `admin` field to `true` in MongoDB, or use the admin panel if you already have admin access.

Admin panel is accessible at: **http://localhost:3000/admin**

---

## 🌐 API

Movie data is powered by the **[OMDB API](https://www.omdbapi.com/)**.

Get a free API key at: https://www.omdbapi.com/apikey.aspx

---

## 📝 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Port to run the server on (default: 3000) |
| `MONGODB_URL` | MongoDB connection string |
| `OMDB_API_KEY` | Your OMDB API key |
| `SESSION_SECRET` | Secret key for session encryption |

---

## 📄 License

ISC © 2026 CineStack

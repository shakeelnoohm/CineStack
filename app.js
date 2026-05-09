const express = require("express");
const path = require("path");
const session = require("express-session");
const { v4: uuidv4 } = require("uuid");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Routes
const userLogin = require("./routes/userLogin");
const userSignup = require("./routes/userSignup");
const userHomepage = require("./routes/userHomepage");
const adminLogin = require("./routes/adminLogin");
const adminDashboard = require("./routes/adminDashboard");

// View engine
app.set("view engine", "ejs");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session
app.use(
	session({
		secret: process.env.SESSION_SECRET || uuidv4(),
		resave: false,
		saveUninitialized: true,
		cookie: {
			maxAge: 1000 * 60 * 60, // 1 hour
			httpOnly: true,
			secure: false, // set to true in production with HTTPS
			sameSite: 'lax',
		},
	})
);

// Static files
app.use("/static", express.static(path.join(__dirname, "public")));

// Disable cache (prevents back button issues after logout)
app.use((req, res, next) => {
	res.set(
		"Cache-Control",
		"no-cache, no-store, must-revalidate, private"
	);
	next();
});

// Home route
app.get("/", (req, res) => {
	if (req.session.user) {
		return res.redirect("/homepage");
	}

	if (req.session.admin) {
		return res.redirect("/admin/dashboard");
	}

	res.redirect("/login");
});

// Routes
app.use("/login", userLogin);
app.use("/signup", userSignup);
app.use("/homepage", userHomepage);

app.use("/admin", adminLogin);
app.use("/admin/dashboard", adminDashboard);

// 404 handler
app.use((req, res) => {
	if (req.session.user) {
		return res.redirect("/homepage");
	}

	if (req.session.admin) {
		return res.redirect("/admin/dashboard");
	}

	res.redirect("/login");
});

// Start server
app.listen(PORT, () => {
	console.log(`Server started on port ${PORT}`);
});
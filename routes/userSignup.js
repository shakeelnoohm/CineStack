const express = require("express");
const router = express.Router();

const collection = require("../config/mongodb");
const authentication = require("../controllers/authentication");
const dbFunction = require("../model/databaseFunction");
const userController = require("../controllers/userController");

router.get("/", userController.renderSignupPage);

function validateSignupInput(req, res, next) {
	const { username, email, password, cPassword, age, gender } = req.body;

	// Check required fields
	if (!username || !email || !password || !cPassword) {
		return userController.renderSignupPage(
			req,
			res,
			"All fields are required"
		);
	}

	// Check username length
	if (username.length < 3) {
		return userController.renderSignupPage(
			req,
			res,
			"Username must be at least 3 characters"
		);
	}

	// Check email format
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(email)) {
		return userController.renderSignupPage(
			req,
			res,
			"Please enter a valid email address"
		);
	}

	// Check password length
	if (password.length < 6) {
		return userController.renderSignupPage(
			req,
			res,
			"Password must be at least 6 characters"
		);
	}

	// Check passwords match
	if (password !== cPassword) {
		return userController.renderSignupPage(
			req,
			res,
			"Passwords do not match"
		);
	}

	// Check age if provided
	if (age && (isNaN(age) || age < 13 || age > 120)) {
		return userController.renderSignupPage(
			req,
			res,
			"Please enter a valid age (13-120)"
		);
	}

	next();
}

router.post("/submit", validateSignupInput, async (req, res) => {
	try {
		const user = await dbFunction.getUserDetails(req.body.username);

		if (user) {
			return userController.renderSignupPage(
				req,
				res,
				"User already exists"
			);
		}

		const hashedPass = await authentication.hashPass(
			req.body.password
		);

		const userData = {
			name: req.body.username,
			password: hashedPass,
			email: req.body.email,
			age: req.body.age,
			gender: req.body.gender,
			profilePic:
				"https://med.gov.bz/wp-content/uploads/2020/08/dummy-profile-pic.jpg",
			admin: false,
			moviesWatched: [],
			moviesLater: [],
		};

		await collection.create(userData);

		req.session.user = {
			username: req.body.username,
		};

		req.session.save((err) => {
			if (err) {
				console.log("Session save error:", err);
				return userController.renderSignupPage(req, res, "Signup failed. Please try again.");
			}
			return res.redirect("/homepage");
		});
	} catch (error) {
		return userController.renderSignupPage(
			req,
			res,
			"Something went wrong"
		);
	}
});

module.exports = router;
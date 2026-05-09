const express = require("express");
const router = express.Router();

const authentication = require("../controllers/authentication");
const userController = require("../controllers/userController");

router.get("/", (req, res) => {
	if (req.session.user) {
		return res.redirect("/homepage");
	}
	return userController.renderHomePage(req, res);
});

router.post("/submit", authentication.checkDetails, async (req, res) => {
	try {
		req.session.user = {
			username: req.body.username,
		};
		req.session.save((err) => {
			if (err) {
				console.log("Session save error:", err);
				return userController.renderHomePage(req, res, "Login failed. Please try again.");
			}
			return res.redirect("/homepage");
		});
	} catch (error) {
		console.log(error);
		return userController.renderHomePage(
			req,
			res,
			"Login failed. Please try again."
		);
	}
});

module.exports = router;
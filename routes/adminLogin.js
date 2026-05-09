const express = require("express");
const router = express.Router();

const authentication = require("../controllers/authentication");
const { displayAdminLogin } = require("../controllers/adminController");

router.get("/", (req, res) => {
	if (req.session.admin) {
		return res.redirect("/admin/dashboard");
	}

	return displayAdminLogin(req, res);
});

router.post(
	"/submit",
	authentication.checkIfAdmin,
	(req, res) => {
		req.session.admin = {
			adminName: req.body.adminName,
		};

		return res.redirect("/admin/dashboard");
	}
);

module.exports = router;
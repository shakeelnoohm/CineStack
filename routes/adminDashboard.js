const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const { checkIfAdmin } = require("../controllers/authentication");

// Check if admin is logged in (just redirect if no session)
function checkAdminSession(req, res, next) {
	if (!req.session.admin) {
		return res.redirect("/admin");
	}
	next();
}

router.use(checkAdminSession);

router.get("/", adminController.displayUsers);

router.get("/delete", adminController.deleteUser);

router.get("/edit", adminController.editUser);

router.post("/edit/submit", adminController.editUserSubmit);

router.get("/create", (req, res) => {
	return res.render("admin-user-create", {
		message: "",
	});
});

router.post("/create/submit", adminController.createUserSubmit);

router.post("/search", adminController.searchAndDisplay);

router.get("/logout", (req, res) => {
	req.session.destroy(() => {
		return res.redirect("/admin");
	});
});

module.exports = router;
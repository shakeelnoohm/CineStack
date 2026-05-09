const User = require("../config/mongodb");
const bcrypt = require("bcrypt");
const userController = require("../controllers/userController");

// Check normal user login
async function checkDetails(req, res, next) {
	try {
		const userName = req.body.username;
		const password = req.body.password;

		console.log("LOGIN ATTEMPT - username:", JSON.stringify(userName), "password provided:", !!password);

		// Check if values exist
		if (!userName || !password) {
			throw new Error("Missing credentials");
		}

		// Find user
		const loginData = await User.findOne({
			name: userName,
		});

		console.log("DB lookup result:", loginData ? "found" : "not found");

		// User not found
		if (!loginData) {
			throw new Error("User not found");
		}

		// Compare password
		const isPassCorrect = await bcrypt.compare(
			password,
			loginData.password
		);

		console.log("Password match:", isPassCorrect);

		if (!isPassCorrect) {
			throw new Error("Invalid password");
		}

		next();
	} catch (error) {
		console.log("LOGIN ERROR:", error.message);

		return userController.renderHomePage(
			req,
			res,
			"Invalid Username or Password"
		);
	}
}

// Hash password
async function hashPass(password) {
	try {
		return await bcrypt.hash(password, 10);
	} catch (error) {
		console.log(error);
		return null;
	}
}

// Check admin login
async function checkIfAdmin(req, res, next) {
	try {
		const userName = req.body.adminName;
		const password = req.body.adminPassword;

		// Check missing values
		if (!userName || !password) {
			throw new Error("Missing credentials");
		}

		// Find admin
		const loginData = await User.findOne({
			name: userName,
		});

		// User not found
		if (!loginData) {
			throw new Error("Admin not found");
		}

		// Compare password
		const isPassCorrect = await bcrypt.compare(
			password,
			loginData.password
		);

		if (!isPassCorrect) {
			throw new Error("Wrong password");
		}

		// Check admin access
		if (!loginData.admin) {
			throw new Error("Not admin");
		}

		next();
	} catch (error) {
		console.log(error);

		return res.render("admin-login", {
			message: "Not an admin or Invalid Password",
		});
	}
}

module.exports = {
	checkDetails,
	hashPass,
	checkIfAdmin,
};
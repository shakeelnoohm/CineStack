const User = require("../config/mongodb");
const authentication = require("../controllers/authentication");
const dbFunction = require("../model/databaseFunction");

// Show admin login page
function displayAdminLogin(req, res, message = "") {
	res.render("admin-login", { message });
}

// Display all users
async function displayUsers(req, res) {
	try {
		const allUsers = await dbFunction.getAllUserDetails();

		res.render("admin-dashboard", { allUsers });
	} catch (error) {
		console.log(error);
		res.redirect("/admin");
	}
}

// Delete user
async function deleteUser(req, res) {
	try {
		await User.findByIdAndDelete(req.query.id);

		res.redirect("/admin/dashboard");
	} catch (error) {
		console.log(error);
		res.redirect("/admin/dashboard");
	}
}

// Open edit page
async function editUser(req, res) {
	try {
		const userToEdit = await User.findById(req.query.id);

		if (!userToEdit) {
			return res.redirect("/admin/dashboard");
		}

		res.render("admin-user-edit", { userToEdit });
	} catch (error) {
		console.log(error);
		res.redirect("/admin/dashboard");
	}
}

// Submit edited user
async function editUserSubmit(req, res) {
	try {
		await User.findByIdAndUpdate(
			req.query.id,
			{
				name: req.body.username,
				email: req.body.email,
				age: req.body.age,
				gender: req.body.gender,
				admin: req.body.admin === "true",
				profilePic: req.body.profilePic,
			},
			{
				new: true,
				runValidators: true,
			}
		);

		res.redirect("/admin/dashboard");
	} catch (error) {
		console.log(error);
		res.redirect("/admin/dashboard");
	}
}

// Create new user
async function createUserSubmit(req, res) {
	try {
		const existingUser = await dbFunction.getUserDetails(
			req.body.username
		);

		if (existingUser) {
			return res.render("admin-user-create", {
				message: "User already exists",
			});
		}

		const hashedPassword = await authentication.hashPass(
			req.body.password
		);

		const userData = {
			name: req.body.username,
			password: hashedPassword,
			email: req.body.email,
			age: req.body.age,
			gender: req.body.gender,
			profilePic:
				req.body.profilePic ||
				"https://med.gov.bz/wp-content/uploads/2020/08/dummy-profile-pic.jpg",
			admin: req.body.admin === "true",
		};

		await User.create(userData);

		res.redirect("/admin/dashboard");
	} catch (error) {
		console.log(error);

		res.render("admin-user-create", {
			message: "Failed to create user",
		});
	}
}

// Search users
async function searchAndDisplay(req, res) {
	try {
		const allUsers = await dbFunction.getSpecificUsersDetails(
			req.body.search
		);

		res.render("admin-dashboard", { allUsers });
	} catch (error) {
		console.log(error);
		res.redirect("/admin/dashboard");
	}
}

module.exports = {
	displayUsers,
	deleteUser,
	editUser,
	editUserSubmit,
	createUserSubmit,
	searchAndDisplay,
	displayAdminLogin,
};
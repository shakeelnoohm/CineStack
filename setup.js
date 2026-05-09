const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("./config/mongodb");

async function createTestUser() {
	try {
		await mongoose.connect(process.env.MONGODB_URL);
		console.log("Connected to MongoDB");

		// Check if user already exists
		const existingUser = await User.findOne({ name: "testuser" });
		if (existingUser) {
			console.log("Test user already exists");
			await mongoose.disconnect();
			return;
		}

		// Hash password
		const hashedPassword = await bcrypt.hash("password123", 10);

		// Create test user
		const testUser = new User({
			name: "testuser",
			email: "test@example.com",
			password: hashedPassword,
			age: 25,
			gender: "Male",
			admin: false,
			profilePic: "https://med.gov.bz/wp-content/uploads/2020/08/dummy-profile-pic.jpg",
			moviesWatched: [],
			moviesLater: [],
		});

		await testUser.save();
		console.log("Test user created successfully!");
		console.log("Username: testuser");
		console.log("Password: password123");

		await mongoose.disconnect();
	} catch (error) {
		console.error("Error creating test user:", error);
		process.exit(1);
	}
}

createTestUser();

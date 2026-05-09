const mongoose = require("mongoose");

const URL = process.env.MONGODB_URL;

// Connect MongoDB
mongoose
	.connect(URL)
	.then(() => {
		console.log("MongoDB Connected");
	})
	.catch((error) => {
		console.log("MongoDB Connection Failed");
		console.log(error);
	});

// User Schema
const loginSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},

		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},

		password: {
			type: String,
			required: true,
		},

		age: {
			type: Number,
			default: null,
		},

		gender: {
			type: String,
			default: "Rather not say",
		},

		admin: {
			type: Boolean,
			default: false,
		},

		profilePic: {
			type: String,
			default:
				"https://med.gov.bz/wp-content/uploads/2020/08/dummy-profile-pic.jpg",
		},

		moviesWatched: {
			type: [String],
			default: [],
		},

		moviesLater: {
			type: [String],
			default: [],
		},
	},
	{
		timestamps: true,
	}
);

// Model
const User = mongoose.model("users", loginSchema);

module.exports = User;
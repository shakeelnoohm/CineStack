const User = require("../config/mongodb");

// Get single user by name
async function getUserDetails(nameToFind) {
	try {
		const userData = await User.findOne({ name: nameToFind });
		return userData;
	} catch (error) {
		console.log(error);
		return null;
	}
}

// Get all users
async function getAllUserDetails() {
	try {
		const users = await User.find({});
		return users;
	} catch (error) {
		console.log(error);
		return [];
	}
}

// Search users by name or email
async function getSpecificUsersDetails(filter) {
	try {
		const users = await User.find({
			$or: [
				{ name: { $regex: filter, $options: "i" } },
				{ email: { $regex: filter, $options: "i" } },
			],
		});

		return users;
	} catch (error) {
		console.log(error);
		return [];
	}
}

// Add movie to watched list
async function addMovieToWatched(userId, movieId) {
	try {
		return await User.findByIdAndUpdate(
			userId,
			{
				$addToSet: {
					moviesWatched: movieId,
				},
			},
			{ new: true }
		);
	} catch (error) {
		console.log(error);
		return null;
	}
}

// Remove movie from watched list
async function removeMovieFromWatched(userId, movieId) {
	try {
		return await User.findByIdAndUpdate(
			userId,
			{
				$pull: {
					moviesWatched: movieId,
				},
			},
			{ new: true }
		);
	} catch (error) {
		console.log(error);
		return null;
	}
}

// Add movie to watch later list
async function addMovieToLater(userId, movieId) {
	try {
		return await User.findByIdAndUpdate(
			userId,
			{
				$addToSet: {
					moviesLater: movieId,
				},
			},
			{ new: true }
		);
	} catch (error) {
		console.log(error);
		return null;
	}
}

// Remove movie from watch later list
async function removeMovieFromLater(userId, movieId) {
	try {
		return await User.findByIdAndUpdate(
			userId,
			{
				$pull: {
					moviesLater: movieId,
				},
			},
			{ new: true }
		);
	} catch (error) {
		console.log(error);
		return null;
	}
}

module.exports = {
	getUserDetails,
	getAllUserDetails,
	getSpecificUsersDetails,
	addMovieToWatched,
	removeMovieFromWatched,
	addMovieToLater,
	removeMovieFromLater,
};
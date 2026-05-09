const omdb = require("../controllers/omdbMovies");

// Render normal homepage
async function renderUserHomePage(req, res, userData, message = "") {
	try {
		// Default top movies
		const moviesId = [
			"tt3896198",
			"tt4154796",
			"tt1517268",
			"tt15398776",
			"tt9362722",
			"tt0816692",
		];

		// Fetch movie details
		const moviesDetails = await omdb.getAllMovies(moviesId);

		// Fetch watched movies
		const userWatchMovies = await omdb.getAllMovies(
			userData.moviesWatched || []
		);

		// Fetch watch later movies
		const userWantToWatchMovies = await omdb.getAllMovies(
			userData.moviesLater || []
		);

		// Render homepage
		return res.render("user-homepage", {
			moviesDetails,
			userData,
			userWatchMovies,
			userWantToWatchMovies,
			message,
		});
	} catch (error) {
		console.log("Error rendering homepage:", error);

		return res.render("user-homepage", {
			moviesDetails: [],
			userData,
			userWatchMovies: [],
			userWantToWatchMovies: [],
			message: "Failed to load homepage",
		});
	}
}

// Render search result page
async function renderUserSearch(req, res, userData, movieId) {
	try {
		// Convert single movie ID into array
		const moviesId = [movieId];

		// Fetch searched movie
		const moviesDetails = await omdb.getAllMovies(moviesId);

		// Render page
		return res.render("user-homepage", {
			moviesDetails,
			userData,
			userWatchMovies: [],
			userWantToWatchMovies: [],
			message: "",
		});
	} catch (error) {
		console.log("Error rendering search:", error);

		return res.redirect("/homepage");
	}
}

module.exports = {
	renderUserHomePage,
	renderUserSearch,
};